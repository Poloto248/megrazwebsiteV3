// build.js — Pre-compile all JSX files to plain JS (classic React runtime).
// Patches HTML files: removes Babel standalone, replaces script references.
// Run this whenever you edit .jsx source files: node build.js

'use strict';

const { transformSync } = require('@babel/core');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const BABEL_OPTS = {
  presets: [['@babel/preset-react', { runtime: 'classic' }]],
  sourceMaps: false
};

// ── 1. Compile .jsx → .js ────────────────────────────────────────────────────
const jsxFiles = fs.readdirSync(ROOT).filter(f => f.endsWith('.jsx'));
console.log(`Compiling ${jsxFiles.length} JSX files…`);
let errors = 0;

for (const file of jsxFiles) {
  const srcPath = path.join(ROOT, file);
  const outPath = path.join(ROOT, file.slice(0, -4) + '.js');
  const source = fs.readFileSync(srcPath, 'utf8');
  try {
    const { code } = transformSync(source, { ...BABEL_OPTS, filename: file });
    fs.writeFileSync(outPath, code, 'utf8');
    console.log(`  ✓  ${file}`);
  } catch (err) {
    console.error(`  ✗  ${file}: ${err.message}`);
    errors++;
  }
}

// ── 2. Correct inline scripts in HTML files ──────────────────────────────────
// Map: html filename → { component, errorLabel, skeleton }
const PAGE_MAP = {
  'about.html':         { comp: 'AboutPage',        err: 'صفحه درباره ما',     skeleton: 'AboutSkeleton' },
  'contact.html':       { comp: 'ContactPage',      err: 'صفحه تماس با ما',    skeleton: 'ContactSkeleton' },
  'support.html':       { comp: 'SupportPage',      err: 'صفحه پشتیبانی',      skeleton: 'SupportSkeleton' },
  'changelog.html':     { comp: 'ChangelogPage',    err: 'صفحه تغییرات',       skeleton: 'ChangelogSkeleton' },
  'printer-guide.html': { comp: 'PrinterGuidePage', err: 'راهنمای پرینتر' },
  'prereq-guide.html':  { comp: 'PrereqGuidePage',  err: 'راهنمای پیش‌نیاز' },
  'blog.html':           { comp: 'BlogListPage',     err: 'صفحه بلاگ',          skeleton: 'BlogSkeleton' },
  'article.html':        { comp: 'ArticlePage',      err: 'صفحه مقاله' },
  'help-article.html':  { comp: 'HelpArticlePage',  err: 'صفحه راهنما' },
};

// Inline script for simple pages — pure JS, no JSX needed
function simpleBootstrap(comp, err, skeleton) {
  const skLine = skeleton
    ? `if (window.${skeleton}) { root.render(React.createElement(window.${skeleton}, null)); }`
    : '';
  return `<script>
try {
  var root = ReactDOM.createRoot(document.getElementById('root'));
  ${skLine}
  fetch('/api/data').then(function(r){return r.json();}).then(function(data){
    window.SEED = data;
    root.render(React.createElement(${comp}, null));
  }).catch(function(e){
    console.error('Failed to load ${err}:', e);
    root.render(React.createElement(${comp}, null));
  });
} catch(e) {
  document.getElementById('root').innerHTML = '<div style="padding:48px;font-family:system-ui;color:#b00;direction:rtl;text-align:center">خطا در بارگذاری: ' + (e&&e.message?e.message:e) + '</div>';
  console.error(e);
}
</script>`;
}

// Mount-only script for complex pages (App defined in separate compiled file)
function appBootstrap(bg, spinColor, label, keyframe) {
  return `<script>
try {
  ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
} catch(e) {
  document.getElementById('root').innerHTML = '<div style="padding:48px;font-family:system-ui;color:#b00;direction:rtl;text-align:center">خطا در بارگذاری: ' + (e&&e.message?e.message:e) + '</div>';
  console.error(e);
}
</script>`;
}

// Regex that matches any <script> block that was a bad Babel compile
const BAD_SCRIPT_RE = /<script>\s*import\s*\{[\s\S]*?<\/script>/g;
// Regex that matches the already-compiled simple bootstrap script (fetch + ReactDOM.createRoot)
const OLD_BOOT_RE = /<script>\s*try \{[\s\S]*?fetch\('\/api\/data'\)[\s\S]*?<\/script>/g;
// Regex for <script type="text/babel"> still remaining
const BABEL_INLINE_RE = /<script\b[^>]*type="text\/babel"[^>]*>([\s\S]*?)<\/script>/gi;
// Regex for Babel CDN tag
const BABEL_CDN_RE = /<script\b[^>]*unpkg\.com\/@babel\/standalone[^>]*><\/script>[ \t]*\r?\n?/gi;
// Regex for <script type="text/babel" src="...">
const BABEL_JSX_SRC_RE = /<script\s+type="text\/babel"\s+src="([^"]+)\.jsx"[^>]*>/gi;

console.log('\nPatching HTML files…');

// ── Simple pages ─────────────────────────────────────────────────────────────
for (const [file, cfg] of Object.entries(PAGE_MAP)) {
  const filePath = path.join(ROOT, file);
  if (!fs.existsSync(filePath)) { console.warn(`  !  ${file} not found`); continue; }

  let html = fs.readFileSync(filePath, 'utf8');

  // Remove Babel CDN tag
  html = html.replace(BABEL_CDN_RE, '');
  // Change <script type="text/babel" src="foo.jsx"> → <script src="foo.js">
  html = html.replace(BABEL_JSX_SRC_RE, '<script src="$1.js">');
  // Replace bad compiled inline scripts with correct plain JS
  html = html.replace(BAD_SCRIPT_RE, simpleBootstrap(cfg.comp, cfg.err, cfg.skeleton));
  // Also replace already-compiled bootstrap scripts (skeleton/fetch pattern)
  html = html.replace(OLD_BOOT_RE, simpleBootstrap(cfg.comp, cfg.err, cfg.skeleton));
  // Compile any remaining inline babel scripts (shouldn't be any after above)
  html = html.replace(BABEL_INLINE_RE, (_, jsxCode) => {
    try {
      const { code } = transformSync(jsxCode, BABEL_OPTS);
      return `<script>\n${code}\n</script>`;
    } catch (err) {
      console.error(`  ✗  inline in ${file}: ${err.message}`);
      return `<script>\n${jsxCode}\n</script>`;
    }
  });

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`  ✓  ${file}`);
}

// ── Homepage ─────────────────────────────────────────────────────────────────
{
  const file = 'megraz-final-design.html';
  const filePath = path.join(ROOT, file);
  let html = fs.readFileSync(filePath, 'utf8');

  html = html.replace(BABEL_CDN_RE, '');
  html = html.replace(BABEL_JSX_SRC_RE, '<script src="$1.js">');

  // Replace bad compiled inline script with compiled App loader
  html = html.replace(BAD_SCRIPT_RE, appBootstrap());

  // Inject app-homepage.js before the mount script
  if (!html.includes('app-homepage.js')) {
    html = html.replace(
      '<script src="mobile.js"></script>',
      '<script src="mobile.js"></script>\n<script src="app-homepage.js"></script>'
    );
  }

  // Compile any remaining babel inline blocks
  html = html.replace(BABEL_INLINE_RE, (_, jsxCode) => {
    try { const { code } = transformSync(jsxCode, BABEL_OPTS); return `<script>\n${code}\n</script>`; }
    catch(e) { return `<script>\n${jsxCode}\n</script>`; }
  });

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`  ✓  ${file}`);
}

// ── Admin panel ───────────────────────────────────────────────────────────────
{
  const file = 'admin-panel.html';
  const filePath = path.join(ROOT, file);
  let html = fs.readFileSync(filePath, 'utf8');

  html = html.replace(BABEL_CDN_RE, '');
  html = html.replace(BABEL_JSX_SRC_RE, '<script src="$1.js">');

  // Replace bad compiled inline script with mount call
  html = html.replace(BAD_SCRIPT_RE, appBootstrap());

  // Inject app-admin.js before the mount script if not already there
  if (!html.includes('app-admin.js')) {
    html = html.replace(
      '<script src="admin-customers.js"></script>',
      '<script src="admin-customers.js"></script>\n<script src="app-admin.js"></script>'
    );
  }

  // Compile any remaining babel inline blocks
  html = html.replace(BABEL_INLINE_RE, (_, jsxCode) => {
    try { const { code } = transformSync(jsxCode, BABEL_OPTS); return `<script>\n${code}\n</script>`; }
    catch(e) { return `<script>\n${jsxCode}\n</script>`; }
  });

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`  ✓  ${file}`);
}

if (errors) {
  console.error(`\n${errors} compilation error(s). Check output above.`);
  process.exitCode = 1;
} else {
  console.log('\nBuild done ✓');
}
