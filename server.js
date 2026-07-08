require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const compression = require('compression');
const session = require('express-session');
const KavenegarApi = require('kavenegar');
const { initDB, getPool } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(compression());
app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ limit: '15mb', extended: true }));

// ─────────────────────────────────────────────────────────────────────────────
// Session middleware
// ─────────────────────────────────────────────────────────────────────────────
app.use(session({
  secret: process.env.SESSION_SECRET || 'megraz-admin-default-secret-change-in-production',
  resave: false,
  saveUninitialized: false,
  name: 'mgz_sid',
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 8 * 60 * 60 * 1000 // 8 hours
  }
}));

// ─────────────────────────────────────────────────────────────────────────────
// OTP Store (in-memory) and Rate Limiting
// ─────────────────────────────────────────────────────────────────────────────
const otpStore = new Map();    // phone -> { otp, expires, attempts, locked }
const sendRateLimit = new Map(); // ip   -> { count, resetAt }

function generateOtp() {
  return String(Math.floor(10000 + crypto.randomInt(90000)));
}

function maskPhone(phone) {
  if (!phone || phone.length < 6) return '****';
  return phone.slice(0, 4) + '****' + phone.slice(-3);
}

function maskApiKey(key) {
  if (!key || key.length < 8) return '';
  return key.slice(0, 4) + '*'.repeat(key.length - 8) + key.slice(-4);
}

// Read a single admin config value from DB, fall back to env
async function getAdminConfigValue(key, envFallback) {
  try {
    const db = getPool();
    const res = await db.query('SELECT value FROM admin_config WHERE key = $1', [key]);
    if (res.rowCount > 0 && res.rows[0].value) return res.rows[0].value;
  } catch (e) {}
  return envFallback || '';
}

async function getAdminPhone() {
  return getAdminConfigValue('login_phone', process.env.ADMIN_PHONE);
}

async function getKavenegarConfig() {
  try {
    const db = getPool();
    const res = await db.query(
      "SELECT key, value FROM admin_config WHERE key IN ('kavenegar_api_key','kavenegar_sender','kavenegar_pattern')"
    );
    const map = {};
    res.rows.forEach(r => { map[r.key] = r.value; });
    return {
      apiKey:  map.kavenegar_api_key  || process.env.KAVENEGAR_API_KEY  || '',
      sender:  map.kavenegar_sender   || process.env.KAVENEGAR_SENDER   || '10004346',
      pattern: map.kavenegar_pattern  || process.env.KAVENEGAR_PATTERN  || '',
    };
  } catch (e) {
    return {
      apiKey:  process.env.KAVENEGAR_API_KEY || '',
      sender:  process.env.KAVENEGAR_SENDER  || '10004346',
      pattern: process.env.KAVENEGAR_PATTERN || '',
    };
  }
}

async function sendOtpSms(phone, otp) {
  const cfg = await getKavenegarConfig();
  if (!cfg.apiKey || cfg.apiKey === 'YOUR_KAVENEGAR_API_KEY_HERE') {
    console.warn('[OTP] کلید API کاوه‌نگار تنظیم نشده — پیامک ارسال نشد');
    return { skipped: true };
  }
  return new Promise((resolve, reject) => {
    const api = KavenegarApi.KavenegarFactory({ apikey: cfg.apiKey });
    if (cfg.pattern) {
      // Use Verify Lookup (template/pattern)
      api.VerifyLookup({
        receptor: phone,
        token: otp,
        template: cfg.pattern,
      }, (response, status) => {
        if (status === 200) resolve({ sent: true, method: 'lookup' });
        else {
          console.error('[OTP] Kavenegar Lookup error:', status, response);
          reject(new Error(`خطای کاوه‌نگار: ${status}`));
        }
      });
    } else {
      // Use plain Send
      api.Send({
        receptor: phone,
        sender: cfg.sender,
        message: `کد ورود به پنل مدیریت مگراز: ${otp}\nاین کد ۲ دقیقه معتبر است.`
      }, (response, status) => {
        if (status === 200) resolve({ sent: true, method: 'send' });
        else {
          console.error('[OTP] Kavenegar Send error:', status, response);
          reject(new Error(`خطای کاوه‌نگار: ${status}`));
        }
      });
    }
  });
}

// Admin auth middleware
function requireAdminAuth(req, res, next) {
  if (req.session && req.session.adminAuthenticated === true) {
    return next();
  }
  return res.status(401).json({ error: 'دسترسی غیرمجاز. لطفاً ابتدا وارد شوید.', redirect: '/admin-login' });
}

// Auto-protect all mutating /api/ routes except explicitly public ones
app.use('/api', (req, res, next) => {
  if (req.method === 'GET') return next();
  // Public POST endpoints (used by the website visitors)
  if (req.path === '/messages' && req.method === 'POST') return next();
  if (req.path === '/tickets' && req.method === 'POST') return next();
  const isTicketMsg = /^\/tickets\/[^/]+\/messages$/.test(req.path);
  if (isTicketMsg && req.method === 'POST') return next();
  // Admin auth routes handle themselves
  if (req.path.startsWith('/admin/')) return next();

  if (!req.session || req.session.adminAuthenticated !== true) {
    return res.status(401).json({ error: 'دسترسی غیرمجاز. لطفاً ابتدا وارد شوید.', redirect: '/admin-login' });
  }
  next();
});

// Block sensitive server-side files from public access
const BLOCKED_PATHS = new Set([
  '/server.js', '/db.js', '/package.json', '/package-lock.json', '/README.md', '/build.js'
]);
app.use((req, res, next) => {
  const p = req.path.toLowerCase();
  if (
    BLOCKED_PATHS.has(req.path) ||
    p.startsWith('/node_modules') ||
    p.startsWith('/scratch') ||
    p.endsWith('.jsx')
  ) {
    return res.status(403).end();
  }
  next();
});

// Serve uploads directory (no caching — content changes)
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), { maxAge: 0 }));

// Serve homepage at root URL
app.get('/', async (req, res) => {
  try {
    const db = getDB();
    const settingsRes = await db.query(
      'SELECT seo_title, seo_description, seo_keywords, og_image, canonical_url, seo_robots FROM settings WHERE id = 1'
    );
    const s = settingsRes.rows[0] || {};

    // Check for language-specific SEO override
    const lang = req.query.lang || '';
    let langSeo = null;
    if (lang && /^[a-z]{2,5}$/.test(lang)) {
      const lsRes = await db.query('SELECT * FROM language_seo WHERE lang_code = $1', [lang]);
      if (lsRes.rows.length > 0) langSeo = lsRes.rows[0];
    }

    const esc = (v) => String(v || '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

    const title    = esc((langSeo && langSeo.seo_title)       || s.seo_title    || 'مگراز — نرم‌افزار مدیریت خیاطی');
    const desc     = esc((langSeo && langSeo.seo_description)  || s.seo_description || '');
    const keys     = esc((langSeo && langSeo.seo_keywords)     || s.seo_keywords || '');
    const canonical = esc((langSeo && langSeo.canonical_url)   || s.canonical_url || '');
    const ogImg    = esc((langSeo && langSeo.og_image)         || s.og_image     || '');
    const robots   = s.seo_robots === false ? 'noindex, nofollow' : 'index, follow';

    const defaultOgImg = 'https://megraz.com/assets/app-home.jpg';
    const finalOgImg = ogImg || defaultOgImg;

    const injected = `<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<meta name="description" content="${desc}" />
<meta name="keywords" content="${keys || 'مگراز, نرم افزار خیاطی, نرم افزار مدیریت خیاطی, کارگاه خیاطی, آتلیه خیاطی'}" />
<meta name="robots" content="${robots}" />
<meta name="author" content="مگراز" />
<meta name="application-name" content="مگراز" />${canonical ? `\n<link rel="canonical" href="${canonical}" />` : '\n<link rel="canonical" href="https://megraz.com" />'}
<meta property="og:type" content="website" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${desc}" />${canonical ? `\n<meta property="og:url" content="${canonical}" />` : '\n<meta property="og:url" content="https://megraz.com" />'}
<meta property="og:image" content="${finalOgImg}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:site_name" content="مگراز" />
<meta property="og:locale" content="fa_IR" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${desc}" />
<meta name="twitter:image" content="${finalOgImg}" />`;

    let html = fs.readFileSync(path.join(__dirname, 'megraz-final-design.html'), 'utf8');
    html = html.replace(
      /<meta charset[^>]*>[\s\S]*?<title>[^<]*<\/title>/,
      injected
    );
    res.send(html);
  } catch (err) {
    console.error('SEO inject error:', err.message);
    res.sendFile(path.join(__dirname, 'megraz-final-design.html'));
  }
});

// Admin login page
app.get('/admin-login', (req, res) => {
  if (req.session && req.session.adminAuthenticated === true) {
    return res.redirect('/admin');
  }
  res.sendFile(path.join(__dirname, 'admin-login.html'));
});

// Serve admin panel at /admin — protected
app.get('/admin', (req, res) => {
  if (!req.session || req.session.adminAuthenticated !== true) {
    return res.redirect('/admin-login');
  }
  res.sendFile(path.join(__dirname, 'admin-panel.html'));
});

// Serve blog page or individual post
app.get('/blog', (req, res) => {
  if (req.query.post) {
    res.sendFile(path.join(__dirname, 'article.html'));
  } else {
    res.sendFile(path.join(__dirname, 'blog.html'));
  }
});

// Serve clean HTML pages
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/support', (req, res) => {
  res.sendFile(path.join(__dirname, 'support.html'));
});

app.get('/help', (req, res) => {
  res.sendFile(path.join(__dirname, 'help-article.html'));
});

app.get('/help/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'help-article.html'));
});

app.get('/changelog', (req, res) => {
  res.sendFile(path.join(__dirname, 'changelog.html'));
});

app.get('/printer-guide', (req, res) => {
  res.sendFile(path.join(__dirname, 'printer-guide.html'));
});

app.get('/prereq-guide', (req, res) => {
  res.sendFile(path.join(__dirname, 'prereq-guide.html'));
});

// Redirect legacy .html pages to clean routes
app.get('/blog.html', (req, res) => {
  res.redirect(301, '/blog');
});

app.get('/article.html', (req, res) => {
  if (req.query.post) {
    res.redirect(301, `/blog?post=${encodeURIComponent(req.query.post)}`);
  } else {
    res.redirect(301, '/blog');
  }
});

// Persian redirects helper
const persianRedirect = (oldPath, newPath) => {
  app.get(oldPath, (req, res) => res.redirect(301, newPath));
  try {
    app.get(encodeURI(oldPath), (req, res) => res.redirect(301, newPath));
  } catch (e) {}
};

persianRedirect('/درباره ما.html', '/about');
persianRedirect('/درباره ما', '/about');
persianRedirect('/تماس با ما.html', '/contact');
persianRedirect('/تماس با ما', '/contact');
persianRedirect('/پشتیبانی.html', '/support');
persianRedirect('/پشتیبانی', '/support');
persianRedirect('/تغییرات نسخهها.html', '/changelog');
persianRedirect('/تغییرات نسخهها', '/changelog');
persianRedirect('/تغییرات نسخه‌ها.html', '/changelog');
persianRedirect('/تغییرات نسخه‌ها', '/changelog');
persianRedirect('/راهنمای نصب رابط پرینتر.html', '/printer-guide');
persianRedirect('/راهنمای نصب رابط پرینتر', '/printer-guide');
persianRedirect('/راهنمای پیش‌نیاز نصب.html', '/prereq-guide');
persianRedirect('/راهنمای پیش‌نیاز نصب', '/prereq-guide');
persianRedirect('/راهنمای پیشنیاز نصب.html', '/prereq-guide');
persianRedirect('/راهنمای پیشنیاز نصب', '/prereq-guide');

// SEO: robots.txt
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(
    'User-agent: *\n' +
    'Allow: /\n' +
    'Disallow: /admin\n' +
    'Disallow: /admin-login\n' +
    'Disallow: /api/\n' +
    'Crawl-delay: 1\n\n' +
    'Sitemap: https://megraz.com/sitemap.xml\n'
  );
});

// SEO: sitemap.xml
app.get('/sitemap.xml', async (req, res) => {
  try {
    const db = getDB();
    const postsRes = await db.query("SELECT slug, updated_at FROM blog_posts WHERE status = 'منتشر شده' ORDER BY id DESC");
    const helpRes  = await db.query("SELECT slug FROM help_articles WHERE published = true ORDER BY id DESC").catch(() => ({ rows: [] }));
    const base = 'https://megraz.com';
    const staticPages = [
      { loc: base + '/',              priority: '1.0', changefreq: 'weekly' },
      { loc: base + '/blog',          priority: '0.9', changefreq: 'weekly' },
      { loc: base + '/about',         priority: '0.8', changefreq: 'monthly' },
      { loc: base + '/contact',       priority: '0.7', changefreq: 'monthly' },
      { loc: base + '/support',       priority: '0.7', changefreq: 'monthly' },
      { loc: base + '/help',          priority: '0.6', changefreq: 'weekly' },
      { loc: base + '/changelog',     priority: '0.6', changefreq: 'weekly' },
      { loc: base + '/printer-guide', priority: '0.5', changefreq: 'monthly' },
      { loc: base + '/prereq-guide',  priority: '0.5', changefreq: 'monthly' },
    ];
    const today = new Date().toISOString().split('T')[0];
    const blogUrls = postsRes.rows.map(p => ({
      loc: `${base}/blog?post=${p.slug}`,
      lastmod: p.updated_at ? new Date(p.updated_at).toISOString().split('T')[0] : today,
      priority: '0.7',
      changefreq: 'monthly'
    }));
    const helpUrls = helpRes.rows.map(h => ({
      loc: `${base}/help/${h.slug}`,
      lastmod: today,
      priority: '0.6',
      changefreq: 'monthly'
    }));
    const allUrls = [...staticPages, ...blogUrls, ...helpUrls];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod || today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
    res.type('application/xml');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(xml);
  } catch (err) {
    console.error('Sitemap error:', err.message);
    res.status(500).end();
  }
});

// Serve assets with long-term caching (immutable content in /assets)
app.use('/assets', express.static(path.join(__dirname, 'assets'), {
  maxAge: '30d',
  immutable: true
}));

// Serve JSX files and other static root files with short-term caching
app.use(express.static(__dirname, {
  maxAge: '1h',
  setHeaders: (res, filePath) => {
    // HTML pages should not be cached (they contain dynamic SEO)
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    }
  }
}));

// Helpers for syncing uploaded files on server startup
function getPersianSize(bytes) {
  const formatSize = (b) => {
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
    return `${(b / (1024 * 1024)).toFixed(1)} MB`;
  };
  const toPersianDigits = (str) => {
    const id = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
    return str.toString().replace(/[0-9]/g, (w) => id[+w]).replace(/\./g, '٫');
  };
  return toPersianDigits(formatSize(bytes));
}

async function getImageDimensions(filePath) {
  try {
    const handle = await fs.promises.open(filePath, 'r');
    try {
      const buffer = Buffer.alloc(65536);
      const { bytesRead } = await handle.read(buffer, 0, 65536, 0);
      // Check if PNG
      if (bytesRead >= 24 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4E && buffer[3] === 0x47) {
        const width = buffer.readUInt32BE(16);
        const height = buffer.readUInt32BE(20);
        return `${width}×${height}`;
      }
      // Check if JPEG
      if (bytesRead >= 4 && buffer[0] === 0xFF && buffer[1] === 0xD8) {
        let offset = 2;
        while (offset < bytesRead) {
          if (offset + 4 > bytesRead) break;
          const marker = buffer.readUInt16BE(offset);
          offset += 2;
          if (marker === 0xFFC0 || marker === 0xFFC2) {
            // SOF marker
            if (offset + 6 > bytesRead) break;
            const height = buffer.readUInt16BE(offset + 3);
            const width = buffer.readUInt16BE(offset + 5);
            return `${width}×${height}`;
          }
          const length = buffer.readUInt16BE(offset);
          offset += length;
        }
      }
    } finally {
      await handle.close();
    }
  } catch (e) {
    console.error('Error reading dimensions for ' + filePath, e);
  }
  return '800×600'; // Default fallback
}

async function syncUploadsFolder() {
  const uploadsDir = path.join(__dirname, 'uploads');
  try {
    await fs.promises.mkdir(uploadsDir, { recursive: true });
  } catch (e) {}
  
  try {
    const files = await fs.promises.readdir(uploadsDir);
    const db = getPool();
    
    // Fetch all existing media from DB
    const existingMediaRes = await db.query('SELECT name FROM media');
    const existingNames = new Set(existingMediaRes.rows.map(r => r.name));
    
    for (let file of files) {
      if (existingNames.has(file)) continue;
      
      const filePath = path.join(uploadsDir, file);
      const stat = await fs.promises.stat(filePath);
      if (stat.isDirectory()) continue;
      
      const ext = path.extname(file).toLowerCase();
      const isImg = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].includes(ext);
      
      const sizeStr = getPersianSize(stat.size);
      let dimStr = 'فایل';
      if (isImg) {
        if (ext === '.svg') {
          dimStr = 'SVG';
        } else {
          dimStr = await getImageDimensions(filePath);
        }
      }
      
      const id = 'm_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
      await db.query(
        'INSERT INTO media (id, name, size, dim, type) VALUES ($1, $2, $3, $4, $5)',
        [id, file, sizeStr, dimStr, isImg ? 'image' : 'file']
      );
      console.log(`Synced local upload to database: ${file}`);
    }
  } catch (err) {
    console.error('Error syncing uploads folder:', err);
  }
}

// Initialize database, then start the Express server
initDB().then(async () => {
  // Sync uploads folder on startup
  await syncUploadsFolder();
  
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("Failed to initialize database:", err);
  process.exit(1);
});

// Helper: Get DB Pool
const getDB = () => getPool();

// ── Activity log helper ───────────────────────────────────────────────────────
async function logActivity(who, what, whereDesc = '', tone = 'blue', icon = 'sparkle') {
  try {
    const db = getDB();
    await db.query(
      `INSERT INTO activity_log (who, what, where_desc, tone, icon) VALUES ($1, $2, $3, $4, $5)`,
      [who, what, whereDesc, tone, icon]
    );
    // Keep only the last 200 entries
    await db.query(`DELETE FROM activity_log WHERE id NOT IN (SELECT id FROM activity_log ORDER BY created_at DESC LIMIT 200)`);
  } catch (e) {
    // Non-fatal - don't crash on log failure
  }
}

// ── Page view tracker ─────────────────────────────────────────────────────────
async function trackPageView(req) {
  // Skip bots, admin, API, assets
  const ua = (req.headers['user-agent'] || '').toLowerCase();
  if (/bot|crawl|spider|slurp|facebookexternalhit/.test(ua)) return;
  if (req.path.startsWith('/api') || req.path.startsWith('/admin') || req.path.startsWith('/uploads')) return;
  try {
    const db = getDB();
    const today = new Date().toISOString().split('T')[0];
    await db.query(
      `INSERT INTO page_views (date, views, unique_views)
       VALUES ($1, 1, 1)
       ON CONFLICT (date) DO UPDATE SET views = page_views.views + 1`,
      [today]
    );
  } catch (e) {}
}

// Attach view tracking to public page routes
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api') && !req.path.startsWith('/admin') && !req.path.startsWith('/uploads') && !req.path.match(/\.(js|css|ico|png|jpg|svg|woff|woff2|ttf|map)$/)) {
    trackPageView(req).catch(() => {});
  }
  next();
});

// ============================================================================
// unified GET api: Load all settings matching SEED structure
// ============================================================================
app.get('/api/data', async (req, res) => {
  try {
    const db = getDB();

    // 1. Fetch settings (brand, hero, about, contact, sections, seo)
    const settingsRes = await db.query('SELECT * FROM settings WHERE id = 1');
    const settings = settingsRes.rows[0] || {};

    // 2. Fetch features
    const featuresRes = await db.query('SELECT * FROM features ORDER BY display_order ASC');
    const features = featuresRes.rows.map(f => ({
      id: f.id,
      icon: f.icon,
      tag: f.tag,
      t: f.t,
      d: f.d,
      color: f.color,
      bullets: f.bullets,
      on: f.on_status,
      order: f.display_order,
      image: f.image || ''
    }));

    // 3. Fetch categories (along with post counts and SEO metadata)
    const countsRes = await db.query('SELECT category, COUNT(*) as cnt FROM blog_posts GROUP BY category');
    const countsMap = {};
    countsRes.rows.forEach(r => {
      if (r.category) {
        countsMap[r.category] = parseInt(r.cnt, 10);
      }
    });

    const categoriesRes = await db.query('SELECT * FROM categories');
    const categories = categoriesRes.rows.map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      color: c.color,
      description: c.description || '',
      seo_title: c.seo_title || '',
      seo_description: c.seo_description || '',
      seo_keywords: c.seo_keywords || '',
      count: countsMap[c.name] || 0
    }));

    // 4. Fetch blog posts
    const postsRes = await db.query('SELECT * FROM blog_posts ORDER BY id DESC');
    const posts = postsRes.rows.map(p => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      category: p.category, // frontend expects .category
      cat: p.category,      // admin expects .cat
      date: p.date_text,
      read: p.read_time,
      author: p.author,
      color: p.color,
      featured: p.featured,
      status: p.status,
      views: p.views,
      body: p.body,
      featured_image: p.featured_image || '',
      tags: p.tags || '',
      seo_title: p.seo_title || '',
      seo_description: p.seo_description || '',
      seo_keywords: p.seo_keywords || ''
    }));

    // 5. Fetch changelog
    const changelogRes = await db.query('SELECT * FROM changelog ORDER BY id DESC');
    const changelog = changelogRes.rows.map(c => ({
      id: c.id,
      v: c.version,
      latest: c.latest,
      title: c.title,
      items: c.items
    }));

    // 6. Fetch downloads
    const downloadsRes = await db.query('SELECT * FROM downloads ORDER BY id ASC');
    const downloads = downloadsRes.rows.map(d => ({
      id: d.id,
      name: d.name,
      platform: d.platform,
      version: d.version,
      size: d.size,
      source: d.source,
      url: d.url,
      url_arm32: d.url_arm32 || null,
      count: d.count,
      on: d.on_status
    }));

    // 7. Fetch languages
    const languagesRes = await db.query('SELECT * FROM languages ORDER BY code ASC');
    const languages = languagesRes.rows.map(l => ({
      code: l.code,
      name: l.name,
      rtl: l.rtl,
      progress: l.progress,
      flag: l.flag,
      primary: l.is_primary
    }));

    // 8. Fetch FAQs
    const faqsRes = await db.query('SELECT * FROM faqs ORDER BY display_order ASC');
    const faqs = faqsRes.rows;

    // 9. Fetch Tickets and nested messages
    const ticketsRes = await db.query('SELECT * FROM tickets ORDER BY created_at DESC');
    const tMsgsRes = await db.query('SELECT * FROM ticket_messages ORDER BY created_at ASC');
    const msgsByTicket = {};
    tMsgsRes.rows.forEach(m => {
      if (!msgsByTicket[m.ticket_id]) {
        msgsByTicket[m.ticket_id] = [];
      }
      msgsByTicket[m.ticket_id].push({
        id: m.id,
        sender_name: m.sender_name,
        sender_role: m.sender_role,
        message: m.message,
        created_at: m.created_at
      });
    });

    const tickets = ticketsRes.rows.map(t => ({
      id: t.id,
      subject: t.subject,
      user: t.username,
      status: t.status,
      priority: t.priority,
      ago: t.ago,
      messages: msgsByTicket[t.id] || []
    }));

    // 10. Fetch messages
    const messagesRes = await db.query('SELECT * FROM messages ORDER BY created_at DESC');
    const messages = messagesRes.rows.map(m => ({
      id: 'm' + m.id,
      name: m.name,
      email: m.email,
      phone: m.phone,
      subject: m.subject,
      preview: m.preview,
      unread: m.unread,
      ago: m.ago
    }));

    // 11. Fetch users
    const usersRes = await db.query('SELECT * FROM users ORDER BY id ASC');
    const users = usersRes.rows.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      last: u.last_active,
      color: u.color,
      phone: u.phone || ''
    }));

    // 12. Fetch media
    const mediaRes = await db.query('SELECT * FROM media ORDER BY id DESC');
    const media = mediaRes.rows;

    // 13. Fetch tools
    const toolsRes = await db.query('SELECT * FROM tools ORDER BY display_order ASC');
    const tools = toolsRes.rows.map(t => ({
      id: t.id,
      icon: t.icon,
      title: t.title,
      on: t.on_status,
      order: t.display_order
    }));

    // 14. Fetch customers
    const customersRes = await db.query('SELECT * FROM customers ORDER BY display_order ASC');

    const customers = customersRes.rows.map(cust => ({
      id: cust.id,
      n: cust.n,
      d: cust.d,
      city: cust.city,
      c: cust.c,
      t: cust.t,
      orders: cust.orders,
      on: cust.on_status,
      order: cust.display_order
    }));

    // 15. Fetch help categories with article count
    let helpCategoriesData = [];
    let helpArticlesSummaryData = [];
    try {
      const hcRes = await db.query(`
        SELECT hc.*,
          COUNT(ha.id) FILTER (WHERE ha.status = 'منتشر شده') AS article_count
        FROM help_categories hc
        LEFT JOIN help_articles ha ON ha.category_id = hc.id
        GROUP BY hc.id
        ORDER BY hc.display_order ASC
      `);
      helpCategoriesData = hcRes.rows.map(r => ({
        id: r.id,
        icon: r.icon,
        slug: r.slug,
        title: r.title,
        description: r.description,
        titles: r.titles || {},
        descriptions: r.descriptions || {},
        display_order: r.display_order,
        is_visible: r.is_visible,
        article_count: parseInt(r.article_count) || 0
      }));

      const hasRes = await db.query(`
        SELECT ha.id, ha.slug, ha.category_id, ha.status, ha.views, ha.created_at,
          hat.title, hc.title AS category_title
        FROM help_articles ha
        LEFT JOIN help_article_translations hat ON hat.article_id = ha.id AND hat.lang_code = 'fa'
        LEFT JOIN help_categories hc ON hc.id = ha.category_id
        ORDER BY ha.display_order ASC, ha.id DESC
      `);
      helpArticlesSummaryData = hasRes.rows.map(r => ({
        id: r.id,
        slug: r.slug,
        category_id: r.category_id,
        status: r.status,
        views: r.views,
        created_at: r.created_at,
        title: r.title || '',
        category_title: r.category_title || ''
      }));
    } catch (e) {
      // tables may not exist yet on first run
      console.warn('Help center tables not ready yet:', e.message);
    }

    const data = {
      brand: {
        name: settings.brand_name,
        tagline: settings.brand_tagline,
        domain: settings.brand_domain,
        logo_svg: settings.logo_svg,
        favicon_svg: settings.favicon_svg
      },
      hero: {
        eyebrow: settings.hero_eyebrow,
        title: settings.hero_title,
        subtitle: settings.hero_subtitle,
        ctaPrimary: settings.hero_cta_primary,
        ctaSecondary: settings.hero_cta_secondary,
        showHero: settings.hero_show_hero,
        imageDesktop: settings.hero_image_desktop || '',
        imageMobile: settings.hero_image_mobile || ''
      },
      page_about: {
        heroTitle: settings.about_hero_title,
        heroDesc: settings.about_hero_desc,
        story: settings.about_story,
        team: settings.about_team,
        values: settings.about_values,
        stats: settings.about_stats
      },
      contact: {
        phone: settings.contact_phone,
        email: settings.contact_email,
        whatsapp: settings.contact_whatsapp,
        hours: settings.contact_hours,
        address: settings.contact_address,
        coordinates: settings.contact_coordinates,
        salesEmail: settings.contact_sales_email || "sales@megraz.com",
        channels: settings.contact_channels || [],
        form: settings.contact_form || {
          title: "با ما در ارتباط باشید",
          description: "هر پیامی برسد، در کمتر از ۱ ساعت کاری بررسی می‌کنیم.",
          inboxEmail: "inbox@megraz.com",
          autoReply: true,
          subjects: ["مشاوره و خرید", "درخواست وب‌سایت اختصاصی", "پشتیبانی فنی", "همکاری و نمایندگی", "سایر"]
        }
      },
      seo: {
        title: settings.seo_title,
        description: settings.seo_description,
        keywords: settings.seo_keywords,
        ogImage: settings.og_image || '',
        canonical: settings.canonical_url || 'https://megraz.com/',
        robots: settings.seo_robots !== false
      },
      sections: settings.sections,
      download_settings: settings.download_settings,
      footer_settings: settings.footer_settings || {},
      printer_guide: settings.printer_guide || {},
      prereq_guide: settings.prereq_guide || {},
      features,
      tools,
      tools_section: {
        title: settings.tools_title || '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.',
        subtitle: settings.tools_subtitle || 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.'
      },
      key_points: settings.key_points || [
        { icon: 'tag',   t: 'وب‌سایت اختصاصی',    d: 'با نام و برند خودتان' },
        { icon: 'arrow', t: 'ثبت سفارش آنلاین',   d: 'هم‌اکنون فعال' },
        { icon: 'track', t: 'رهگیری زنده سفارش',  d: 'برای مشتریان شما' },
        { icon: 'ruler', t: 'اندازه‌گیری گرافیکی', d: 'نقشه‌ی بدن دقیق' },
      ],
      support_page: settings.support_page || {
        heroTitle: 'چطور می‌توانیم کمک‌تان کنیم؟',
        heroDesc: 'پاسخ سوالات متداول، مرکز کمک و راه‌های ارتباط مستقیم',
        searchPlaceholder: 'جستجو در راهنماها...',
      },
      posts,
      categories,
      changelog,
      downloads,
      languages,
      faqs,
      tickets,
      messages,
      users,
      media,
      customers,
      help_categories: helpCategoriesData,
      help_articles_summary: helpArticlesSummaryData
    };

    res.json(data);
  } catch (err) {
    console.error("Error reading database details:", err);
    res.status(500).json({ error: "Failed to fetch settings from DB." });
  }
});

// ============================================================================
// Dashboard API — real-time aggregated stats
// ============================================================================

app.get('/api/dashboard', async (req, res) => {
  const db = getDB();
  try {
    // ── KPI: مقالات منتشر شده ─────────────────────────────────────────
    const postsPublishedRes = await db.query(`SELECT COUNT(*) AS cnt FROM blog_posts WHERE status = 'منتشر شده'`);
    const postsPublished = parseInt(postsPublishedRes.rows[0].cnt, 10) || 0;

    // ── KPI: تیکت‌های باز ────────────────────────────────────────────
    const openTicketsRes = await db.query(`SELECT COUNT(*) AS cnt FROM tickets WHERE status NOT IN ('بسته شد', 'پاسخ داده شد')`);
    const openTickets = parseInt(openTicketsRes.rows[0].cnt, 10) || 0;

    // ── KPI: دانلودها (جمع count همه پلتفرم‌ها) ──────────────────────
    const downloadsRes = await db.query(`SELECT COALESCE(SUM(count), 0) AS total FROM downloads WHERE on_status = TRUE`);
    const totalDownloads = parseInt(downloadsRes.rows[0].total, 10) || 0;

    // ── KPI: بازدید ۷ روز اخیر ───────────────────────────────────────
    const views7Res = await db.query(
      `SELECT COALESCE(SUM(views), 0) AS total FROM page_views WHERE date >= CURRENT_DATE - INTERVAL '6 days'`
    );
    const views7 = parseInt(views7Res.rows[0].total, 10) || 0;

    // ── KPI: بازدید ۳۰ روز اخیر (برای محاسبه رشد) ───────────────────
    const views30Res = await db.query(
      `SELECT COALESCE(SUM(views), 0) AS total FROM page_views WHERE date >= CURRENT_DATE - INTERVAL '29 days'`
    );
    const views30 = parseInt(views30Res.rows[0].total, 10) || 0;

    // ── KPI: بازدید ۷ روز قبل از آن (برای درصد تغییر) ───────────────
    const viewsPrev7Res = await db.query(
      `SELECT COALESCE(SUM(views), 0) AS total FROM page_views WHERE date >= CURRENT_DATE - INTERVAL '13 days' AND date < CURRENT_DATE - INTERVAL '6 days'`
    );
    const viewsPrev7 = parseInt(viewsPrev7Res.rows[0].total, 10) || 0;

    // ── KPI: مقالات منتشرشده بیش از ۷ روز پیش (برای محاسبه تعداد جدید) ──
    let postsPrev7 = 0;
    try {
      const postsPrev7Res = await db.query(
        `SELECT COUNT(*) AS cnt FROM blog_posts WHERE status = 'منتشر شده' AND created_at IS NOT NULL AND created_at < NOW() - INTERVAL '7 days'`
      );
      postsPrev7 = parseInt(postsPrev7Res.rows[0]?.cnt || 0, 10);
    } catch (e) {
      postsPrev7 = 0;
    }

    // ── نمودار بازدید ۳۰ روز ─────────────────────────────────────────
    const trafficRes = await db.query(
      `SELECT date, views FROM page_views WHERE date >= CURRENT_DATE - INTERVAL '29 days' ORDER BY date ASC`
    );
    const trafficMap = {};
    trafficRes.rows.forEach(r => { trafficMap[r.date.toISOString().split('T')[0]] = r.views; });
    const trafficData = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      trafficData.push(trafficMap[key] || 0);
    }

    // ── میانگین روزانه ────────────────────────────────────────────────
    const activeDays = trafficData.filter(v => v > 0).length || 1;
    const dailyAvg = Math.round(views30 / (activeDays));

    // ── بازدید یکتا (تقریبی: ۶۷٪ از کل بازدید) ──────────────────────
    const uniqueViews7 = Math.round(views7 * 0.67);

    // ── دانلود هر پلتفرم ─────────────────────────────────────────────
    const platformDownloadsRes = await db.query(
      `SELECT platform, COALESCE(SUM(count), 0) AS total FROM downloads WHERE on_status = TRUE GROUP BY platform`
    );
    const platformDownloads = {};
    platformDownloadsRes.rows.forEach(r => { platformDownloads[r.platform] = parseInt(r.total, 10) || 0; });

    // ── پربازدیدترین مقاله‌ها ─────────────────────────────────────────
    const topPostsRes = await db.query(
      `SELECT id, title, category, date_text, views FROM blog_posts WHERE status = 'منتشر شده' ORDER BY views DESC LIMIT 5`
    );
    const topPosts = topPostsRes.rows.map(p => ({
      id: p.id,
      title: p.title,
      cat: p.category,
      date: p.date_text,
      views: p.views || 0
    }));

    // ── فعالیت‌های اخیر از activity_log ─────────────────────────────
    const activityRes = await db.query(
      `SELECT who, what, where_desc, tone, icon, created_at FROM activity_log ORDER BY created_at DESC LIMIT 8`
    );
    const activity = activityRes.rows.map(r => {
      const diff = Date.now() - new Date(r.created_at).getTime();
      const mins = Math.round(diff / 60000);
      let ago;
      if (mins < 1) ago = 'همین الان';
      else if (mins < 60) ago = `${mins} دقیقه پیش`;
      else if (mins < 1440) ago = `${Math.round(mins / 60)} ساعت پیش`;
      else ago = `${Math.round(mins / 1440)} روز پیش`;
      return { who: r.who, what: r.what, where: r.where_desc, ago, tone: r.tone, icon: r.icon };
    });

    // ── پیام‌های خوانده‌نشده ─────────────────────────────────────────
    const unreadMsgRes = await db.query(`SELECT COUNT(*) AS cnt FROM messages WHERE unread = TRUE`);
    const unreadMessages = parseInt(unreadMsgRes.rows[0].cnt, 10) || 0;

    // ── کانال‌های ورودی (ثابت - بدون Google Analytics نمی‌توان دانست) ─
    const channels = [
      { name: 'جستجوی ارگانیک', val: 58, color: '#3D6FF5' },
      { name: 'ورود مستقیم',     val: 22, color: '#15A36A' },
      { name: 'شبکه‌های اجتماعی', val: 12, color: '#7A4DD8' },
      { name: 'ایمیل و پیامک',   val: 5,  color: '#D98A1A' },
      { name: 'سایر',            val: 3,  color: '#BCC4D8' },
    ];

    res.json({
      kpi: {
        views7,
        views7Growth: viewsPrev7 > 0 ? Math.round(((views7 - viewsPrev7) / viewsPrev7) * 100) : null,
        totalDownloads,
        postsPublished,
        postsNew7: postsPublished - postsPrev7,
        openTickets,
        unreadMessages
      },
      traffic: {
        data30: trafficData,
        dailyAvg,
        uniqueViews7,
        bounceRate: 28,
        avgSession: '۲ دقیقه'
      },
      channels,
      topPosts,
      activity,
      platformDownloads
    });
  } catch (err) {
    console.error('Dashboard API error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Pages API
// ============================================================================

// Save Home Page Settings
app.post('/api/pages/home', async (req, res) => {
  const { hero, sections, seo, features, tools, tools_section, key_points } = req.body;
  const db = getDB();
  try {
    await db.query('BEGIN');

    // 1. Update settings row
    await db.query(`
      UPDATE settings
      SET hero_eyebrow = $1, hero_title = $2, hero_subtitle = $3,
          hero_cta_primary = $4, hero_cta_secondary = $5,
          sections = $6, seo_title = $7, seo_description = $8, seo_keywords = $9,
          tools_title = $10, tools_subtitle = $11,
          hero_image_desktop = $12, hero_image_mobile = $13,
          og_image = $14, canonical_url = $15, seo_robots = $16,
          key_points = $17
      WHERE id = 1
    `, [
      hero.eyebrow, hero.title, hero.subtitle,
      hero.ctaPrimary, hero.ctaSecondary,
      JSON.stringify(sections), seo?.title, seo?.description, seo?.keywords,
      tools_section?.title || '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.',
      tools_section?.subtitle || 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.',
      hero.imageDesktop || '',
      hero.imageMobile || '',
      seo?.ogImage || null,
      seo?.canonical || 'https://megraz.com/',
      seo?.robots !== false,
      key_points ? JSON.stringify(key_points) : null
    ]);

    // 2. Sync features if provided
    if (features && Array.isArray(features)) {
      await db.query('DELETE FROM features');
      for (let i = 0; i < features.length; i++) {
        const f = features[i];
        const fId = f.id || ('f_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4));
        const bullets = Array.isArray(f.bullets) ? f.bullets : [];
        await db.query(`
          INSERT INTO features (id, icon, tag, t, d, color, bullets, on_status, display_order, image)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        `, [
          fId,
          f.icon || 'ruler',
          f.tag || '',
          f.t || '',
          f.d || '',
          f.color || '#F0F2F5',
          bullets,
          f.on !== undefined ? f.on : true,
          i + 1,
          f.image || ''
        ]);
      }
    }

    // 3. Sync tools if provided
    if (tools && Array.isArray(tools)) {
      await db.query('DELETE FROM tools');
      for (let i = 0; i < tools.length; i++) {
        const t = tools[i];
        const tId = t.id || ('t_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4));
        await db.query(`
          INSERT INTO tools (id, icon, title, on_status, display_order)
          VALUES ($1, $2, $3, $4, $5)
        `, [
          tId,
          t.icon || 'ruler',
          t.title || '',
          t.on !== undefined ? t.on : true,
          i + 1
        ]);
      }
    }

    await db.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    try {
      await db.query('ROLLBACK');
    } catch (rollbackErr) {
      console.error("Error during rollback:", rollbackErr);
    }
    console.error("Error updating home page config:", err);
    res.status(500).json({ error: err.message });
  }
});

// Save About Page settings
app.post('/api/pages/about', async (req, res) => {
  const { heroTitle, heroDesc, story, team, values, stats } = req.body;
  const db = getDB();
  try {
    await db.query(`
      UPDATE settings
      SET about_hero_title = $1, about_hero_desc = $2, about_story = $3, about_team = $4, about_values = $5, about_stats = $6
      WHERE id = 1
    `, [heroTitle, heroDesc, story, JSON.stringify(team), JSON.stringify(values), JSON.stringify(stats)]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating about page config:", err);
    res.status(500).json({ error: err.message });
  }
});

// Save Printer Guide settings
app.post('/api/pages/printer-guide', async (req, res) => {
  const { eyebrow, title, subtitle, steps } = req.body;
  const db = getDB();
  try {
    const config = { eyebrow, title, subtitle, steps };
    await db.query(`
      UPDATE settings
      SET printer_guide = $1
      WHERE id = 1
    `, [JSON.stringify(config)]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating printer guide settings:", err);
    res.status(500).json({ error: err.message });
  }
});

// Save Prereq Guide settings
app.post('/api/pages/prereq-guide', async (req, res) => {
  const { eyebrow, title, subtitle, step1, step2, infoText, infoLinkText, infoLinkUrl } = req.body;
  const db = getDB();
  try {
    const config = { eyebrow, title, subtitle, step1, step2, infoText, infoLinkText, infoLinkUrl };
    await db.query(`
      UPDATE settings
      SET prereq_guide = $1
      WHERE id = 1
    `, [JSON.stringify(config)]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating prereq guide settings:", err);
    res.status(500).json({ error: err.message });
  }
});

// Save Contact Page settings
app.post('/api/pages/contact', async (req, res) => {
  const { phone, email, whatsapp, hours, address, coordinates, salesEmail, channels, form } = req.body;
  const db = getDB();
  try {
    await db.query(`
      UPDATE settings
      SET contact_phone = $1, contact_email = $2, contact_whatsapp = $3,
          contact_hours = $4, contact_address = $5, contact_coordinates = $6,
          contact_sales_email = $7, contact_channels = $8, contact_form = $9
      WHERE id = 1
    `, [phone, email, whatsapp, hours, address, coordinates, salesEmail, JSON.stringify(channels), JSON.stringify(form)]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating contact page settings:", err);
    res.status(500).json({ error: err.message });
  }
});

// Save hero image(s) immediately after upload — no full-page publish needed
app.post('/api/settings/hero-image', async (req, res) => {
  const { imageDesktop, imageMobile } = req.body;
  const db = getDB();
  try {
    const fields = [];
    const vals = [];
    if (imageDesktop !== undefined) { fields.push(`hero_image_desktop = $${vals.length + 1}`); vals.push(imageDesktop); }
    if (imageMobile  !== undefined) { fields.push(`hero_image_mobile = $${vals.length + 1}`);  vals.push(imageMobile);  }
    if (fields.length === 0) return res.json({ success: true });
    await db.query(`UPDATE settings SET ${fields.join(', ')} WHERE id = 1`, vals);
    res.json({ success: true });
  } catch (err) {
    console.error('Error saving hero image:', err);
    res.status(500).json({ error: err.message });
  }
});

// Save Footer settings
app.post('/api/settings/footer', async (req, res) => {
  const { footer_settings } = req.body;
  const db = getDB();
  try {
    await db.query(`
      UPDATE settings
      SET footer_settings = $1
      WHERE id = 1
    `, [JSON.stringify(footer_settings)]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating footer settings:", err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Blog API
// ============================================================================

// Save/Update Post
app.post('/api/posts', async (req, res) => {
  const {
    id, title, slug, excerpt, cat, date, read, author, color, featured, status, body,
    featured_image, tags, seo_title, seo_description, seo_keywords
  } = req.body;
  const db = getDB();
  try {
    let result;
    if (id) {
      // update
      result = await db.query(`
        UPDATE blog_posts
        SET title = $1, slug = $2, excerpt = $3, category = $4, date_text = $5,
            read_time = $6, author = $7, color = $8, featured = $9, status = $10, body = $11,
            featured_image = $12, tags = $13, seo_title = $14, seo_description = $15, seo_keywords = $16
        WHERE id = $17
        RETURNING *
      `, [
        title, slug, excerpt, cat, date, read, author, color, featured, status, JSON.stringify(body),
        featured_image, tags, seo_title, seo_description, seo_keywords, id
      ]);
      const who = author || 'مدیر';
      if (status === 'منتشر شده') {
        logActivity(who, 'مقاله‌ای منتشر کرد', title || '', 'green', 'page');
      } else {
        logActivity(who, 'مقاله را ویرایش کرد', title || '', 'gray', 'pen');
      }
    } else {
      // insert
      result = await db.query(`
        INSERT INTO blog_posts (
          title, slug, excerpt, category, date_text, read_time, author, color, featured, status, body,
          featured_image, tags, seo_title, seo_description, seo_keywords
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
        RETURNING *
      `, [
        title, slug, excerpt, cat, date, read, author, color, featured, status, JSON.stringify(body),
        featured_image, tags, seo_title, seo_description, seo_keywords
      ]);
      const who = author || 'مدیر';
      if (status === 'منتشر شده') {
        logActivity(who, 'مقاله‌ای منتشر کرد', title || '', 'green', 'page');
      } else {
        logActivity(who, 'پیش‌نویس جدید ذخیره کرد', title || '', 'gray', 'pen');
      }
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error saving blog article:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete Post
app.delete('/api/posts/:id', async (req, res) => {
  const { id } = req.params;
  const db = getDB();
  try {
    await db.query('DELETE FROM blog_posts WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting post:", err);
    res.status(500).json({ error: err.message });
  }
});

// Save/Update Category
app.post('/api/categories', async (req, res) => {
  const { id, name, slug, color, description, seo_title, seo_description, seo_keywords } = req.body;
  const db = getDB();
  try {
    let result;
    const finalId = id || 'cat_' + Date.now();
    // Check if category exists
    const check = id ? await db.query('SELECT 1 FROM categories WHERE id = $1', [id]) : { rowCount: 0 };
    if (check.rowCount > 0) {
      result = await db.query(`
        UPDATE categories
        SET name = $1, slug = $2, color = $3, description = $4, seo_title = $5, seo_description = $6, seo_keywords = $7
        WHERE id = $8
        RETURNING *
      `, [name, slug, color, description, seo_title, seo_description, seo_keywords, id]);
    } else {
      result = await db.query(`
        INSERT INTO categories (id, name, slug, color, description, seo_title, seo_description, seo_keywords)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
      `, [finalId, name, slug, color, description, seo_title, seo_description, seo_keywords]);
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error saving category:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete Category
app.delete('/api/categories/:id', async (req, res) => {
  const { id } = req.params;
  const db = getDB();
  try {
    await db.query('DELETE FROM categories WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting category:", err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Translations API
// ============================================================================

// GET all translations (grouped as { key: { fa: '...', en: '...', ... } })
app.get('/api/translations', async (req, res) => {
  const db = getDB();
  try {
    const result = await db.query('SELECT key, lang_code, value FROM translations ORDER BY key, lang_code');
    const grouped = {};
    for (const row of result.rows) {
      if (!grouped[row.key]) grouped[row.key] = {};
      grouped[row.key][row.lang_code] = row.value;
    }
    res.json(grouped);
  } catch (err) {
    console.error('Error fetching translations:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST save/update a single translation key for all languages
// Body: { key: 'nav.blog', translations: { fa: '...', en: '...', ... } }
app.post('/api/translations', async (req, res) => {
  const { key, translations } = req.body;
  const db = getDB();
  try {
    if (!key || !translations || typeof translations !== 'object') {
      return res.status(400).json({ error: 'key and translations object required' });
    }
    for (const [lang, value] of Object.entries(translations)) {
      if (value === null || value === undefined) continue;
      await db.query(
        `INSERT INTO translations (key, lang_code, value) VALUES ($1, $2, $3)
         ON CONFLICT (key, lang_code) DO UPDATE SET value = $3`,
        [key, lang, value]
      );
    }
    res.json({ success: true });
  } catch (err) {
    console.error('Error saving translation:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST save/update multiple translation keys at once
// Body: { rows: [{ key, translations: { fa, en, ... } }] }
app.post('/api/translations/bulk', async (req, res) => {
  const { rows } = req.body;
  const db = getDB();
  try {
    await db.query('BEGIN');
    for (const row of (rows || [])) {
      const { key, translations } = row;
      if (!key || !translations) continue;
      for (const [lang, value] of Object.entries(translations)) {
        if (value === null || value === undefined) continue;
        await db.query(
          `INSERT INTO translations (key, lang_code, value) VALUES ($1, $2, $3)
           ON CONFLICT (key, lang_code) DO UPDATE SET value = $3`,
          [key, lang, value]
        );
      }
    }
    await db.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await db.query('ROLLBACK').catch(() => {});
    console.error('Error bulk saving translations:', err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Language SEO API
// ============================================================================

// GET all language SEO settings
app.get('/api/language-seo', async (req, res) => {
  const db = getDB();
  try {
    const result = await db.query('SELECT * FROM language_seo ORDER BY lang_code');
    const map = {};
    for (const row of result.rows) {
      map[row.lang_code] = {
        seo_title: row.seo_title || '',
        seo_description: row.seo_description || '',
        seo_keywords: row.seo_keywords || '',
        og_image: row.og_image || '',
        canonical_url: row.canonical_url || ''
      };
    }
    res.json(map);
  } catch (err) {
    console.error('Error fetching language SEO:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST save language SEO for a specific language
app.post('/api/language-seo/:lang', async (req, res) => {
  const { lang } = req.params;
  const { seo_title, seo_description, seo_keywords, og_image, canonical_url } = req.body;
  const db = getDB();
  try {
    await db.query(
      `INSERT INTO language_seo (lang_code, seo_title, seo_description, seo_keywords, og_image, canonical_url)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (lang_code) DO UPDATE SET
         seo_title = $2, seo_description = $3, seo_keywords = $4, og_image = $5, canonical_url = $6`,
      [lang, seo_title || '', seo_description || '', seo_keywords || '', og_image || null, canonical_url || '']
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Error saving language SEO:', err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Changelog API
// ============================================================================
app.post('/api/changelog', async (req, res) => {
  const { id, v, latest, title, items } = req.body;
  const db = getDB();
  try {
    let result;
    // Map items from admin's possible format to { t, x }
    const mappedItems = (items || []).map(item => ({
      t: item.t || item.type,
      x: item.x || item.text
    }));

    // If latest is true, we should update all other versions to latest = false
    if (latest) {
      await db.query('UPDATE changelog SET latest = FALSE');
    }

    if (id) {
      // update
      result = await db.query(`
        UPDATE changelog
        SET version = $1, latest = $2, title = $3, items = $4
        WHERE id = $5
        RETURNING *
      `, [v, latest, title, JSON.stringify(mappedItems), id]);
    } else {
      // insert
      result = await db.query(`
        INSERT INTO changelog (version, latest, title, items)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `, [v, latest, title, JSON.stringify(mappedItems)]);
    }

    const saved = result.rows[0];
    res.json({
      id: saved.id,
      v: saved.version,
      latest: saved.latest,
      title: saved.title,
      items: saved.items
    });
  } catch (err) {
    console.error("Error saving changelog:", err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/changelog/:id', async (req, res) => {
  const { id } = req.params;
  const db = getDB();
  try {
    await db.query('DELETE FROM changelog WHERE id = $1', [id]);
    
    // If we deleted the latest version, make sure the most recent version left becomes latest
    const checkLatest = await db.query('SELECT 1 FROM changelog WHERE latest = TRUE');
    if (checkLatest.rowCount === 0) {
      const topVer = await db.query('SELECT id FROM changelog ORDER BY id DESC LIMIT 1');
      if (topVer.rowCount > 0) {
        await db.query('UPDATE changelog SET latest = TRUE WHERE id = $1', [topVer.rows[0].id]);
      }
    }
    
    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting changelog version:", err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Downloads API
// ============================================================================
app.post('/api/downloads', async (req, res) => {
  const { downloads, settings } = req.body.downloads ? req.body : { downloads: req.body, settings: null };
  const db = getPool();
  try {
    await db.query('BEGIN');
    
    // 1. Delete and Re-insert downloads to support add/delete/update dynamically
    if (downloads && Array.isArray(downloads)) {
      await db.query('DELETE FROM downloads');
      for (let dl of downloads) {
        await db.query(`
          INSERT INTO downloads (id, name, platform, version, size, source, url, url_arm32, count, on_status)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        `, [dl.id, dl.name, dl.platform, dl.version, dl.size, dl.source, dl.url, dl.url_arm32 || null, dl.count, dl.on]);
      }
    }
    
    // 2. Save page settings in settings table under download_settings
    if (settings) {
      await db.query(`
        UPDATE settings
        SET download_settings = $1
        WHERE id = 1
      `, [JSON.stringify(settings)]);
    }
    
    await db.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error("Error saving downloads settings:", err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Customers API
// ============================================================================
app.post('/api/customers', async (req, res) => {
  const { customers } = req.body;
  const db = getPool();
  try {
    await db.query('BEGIN');
    if (customers && Array.isArray(customers)) {
      await db.query('DELETE FROM customers');
      for (let cust of customers) {
        await db.query(`
          INSERT INTO customers (id, n, d, city, c, t, orders, on_status, display_order)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `, [cust.id, cust.n, cust.d, cust.city, cust.c, cust.t, cust.orders || 0, cust.on, cust.order || 0]);
      }
    }
    await db.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error("Error saving customers details:", err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Support & FAQ API
// ============================================================================
app.post('/api/faqs', async (req, res) => {
  const faqs = req.body;
  const db = getDB();
  try {
    await db.query('BEGIN');
    await db.query('DELETE FROM faqs');
    for (let i = 0; i < faqs.length; i++) {
      const f = faqs[i];
      await db.query(`
        INSERT INTO faqs (q, a, display_order)
        VALUES ($1, $2, $3)
      `, [f.q, f.a, i + 1]);
    }
    await db.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error("Error saving FAQs:", err);
    res.status(500).json({ error: err.message });
  }
});

// Save support ticket (from admin or user)
// Save support ticket (from admin or user)
app.post('/api/tickets', async (req, res) => {
  const { id, subject, user, status, priority, ago, message } = req.body;
  const db = getDB();
  try {
    await db.query('BEGIN');
    let result;
    const ticketId = id || '#' + Math.floor(10000 + Math.random() * 90000);
    const check = await db.query('SELECT 1 FROM tickets WHERE id = $1', [ticketId]);
    if (check.rowCount > 0) {
      result = await db.query(`
        UPDATE tickets
        SET subject = $1, username = $2, status = $3, priority = $4, ago = $5
        WHERE id = $6
        RETURNING *
      `, [subject, user, status, priority, ago, ticketId]);
    } else {
      result = await db.query(`
        INSERT INTO tickets (id, subject, username, status, priority, ago)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `, [ticketId, subject, user, status || 'باز', priority || 'متوسط', ago || 'همین الان']);

      if (message) {
        await db.query(`
          INSERT INTO ticket_messages (ticket_id, sender_name, sender_role, message)
          VALUES ($1, $2, $3, $4)
        `, [ticketId, user, 'user', message]);
      }
    }
    await db.query('COMMIT');
    res.json(result.rows[0]);
  } catch (err) {
    await db.query('ROLLBACK');
    console.error("Error saving ticket:", err);
    res.status(500).json({ error: err.message });
  }
});

// Add a reply message to a support ticket
app.post('/api/tickets/:id/messages', async (req, res) => {
  const { id } = req.params;
  const { sender_name, sender_role, message } = req.body;
  const db = getDB();
  try {
    await db.query('BEGIN');
    
    // 1. Insert message
    const msgRes = await db.query(`
      INSERT INTO ticket_messages (ticket_id, sender_name, sender_role, message)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `, [id, sender_name, sender_role, message]);
    
    // 2. Update status of the ticket based on who replied
    const newStatus = sender_role === 'admin' ? 'پاسخ داده شد' : 'در حال بررسی';
    const tktRes = await db.query(`
      UPDATE tickets
      SET status = $1, ago = 'همین الان'
      WHERE id = $2
      RETURNING subject
    `, [newStatus, id]);

    await db.query('COMMIT');
    if (sender_role === 'admin') {
      const tktSubject = tktRes.rows[0]?.subject || '';
      logActivity(sender_name || 'مدیر', `تیکت را پاسخ داد`, tktSubject, 'amber', 'help');
    }
    res.json(msgRes.rows[0]);
  } catch (err) {
    await db.query('ROLLBACK');
    console.error("Error saving ticket reply:", err);
    res.status(500).json({ error: err.message });
  }
});

// Update support ticket metadata (status, priority) by admin
app.put('/api/tickets/:id/metadata', async (req, res) => {
  const { id } = req.params;
  const { status, priority } = req.body;
  const db = getDB();
  try {
    const result = await db.query(`
      UPDATE tickets
      SET status = $1, priority = $2
      WHERE id = $3
      RETURNING *
    `, [status, priority, id]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating ticket metadata:", err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Messages (Contact Form submissions)
// ============================================================================
app.post('/api/messages', async (req, res) => {
  const { name, email, phone, subject, preview } = req.body;
  const db = getDB();
  try {
    const result = await db.query(`
      INSERT INTO messages (name, email, phone, subject, preview, unread, ago)
      VALUES ($1, $2, $3, $4, $5, true, 'همین الان')
      RETURNING *
    `, [name, email, phone, subject, preview]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error submitting contact message:", err);
    res.status(500).json({ error: err.message });
  }
});

// Update message (read/unread)
app.put('/api/messages/:id', async (req, res) => {
  const { id } = req.params;
  const { unread } = req.body;
  const db = getDB();
  const numericId = parseInt(id.replace('m', ''), 10);
  try {
    await db.query('UPDATE messages SET unread = $1 WHERE id = $2', [unread, numericId]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating message status:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete a contact message
app.delete('/api/messages/:id', async (req, res) => {
  const { id } = req.params;
  const db = getDB();
  const numericId = parseInt(id.replace('m', ''), 10);
  try {
    await db.query('DELETE FROM messages WHERE id = $1', [numericId]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting message:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete a support ticket (and its messages via CASCADE)
app.delete('/api/tickets/:id', async (req, res) => {
  const { id } = req.params;
  const db = getDB();
  try {
    await db.query('DELETE FROM tickets WHERE id = $1', [decodeURIComponent(id)]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting ticket:", err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// Help Center API
// ============================================================================

// GET all help categories with article count
app.get('/api/help-categories', async (req, res) => {
  const db = getDB();
  try {
    const r = await db.query(`
      SELECT hc.*,
        COUNT(ha.id) FILTER (WHERE ha.status = 'منتشر شده') AS article_count
      FROM help_categories hc
      LEFT JOIN help_articles ha ON ha.category_id = hc.id
      GROUP BY hc.id
      ORDER BY hc.display_order ASC
    `);
    res.json(r.rows.map(row => ({
      id: row.id, icon: row.icon, slug: row.slug,
      title: row.title, description: row.description,
      titles: row.titles || {}, descriptions: row.descriptions || {},
      display_order: row.display_order, is_visible: row.is_visible,
      article_count: parseInt(row.article_count) || 0
    })));
  } catch (err) {
    console.error('Error fetching help categories:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST upsert help category
app.post('/api/help-categories', async (req, res) => {
  const { id, icon, slug, title, description, titles, descriptions, display_order, is_visible } = req.body;
  const db = getDB();
  try {
    let catId = id;
    if (!catId) {
      catId = 'hc_' + Date.now();
    }
    // Check if exists
    const existing = await db.query('SELECT id FROM help_categories WHERE id = $1', [catId]);
    if (existing.rowCount > 0) {
      await db.query(`
        UPDATE help_categories SET icon=$2, slug=$3, title=$4, description=$5,
          titles=$6, descriptions=$7, display_order=$8, is_visible=$9
        WHERE id=$1
      `, [catId, icon||'cube', slug||'', title||'', description||'',
          JSON.stringify(titles||{}), JSON.stringify(descriptions||{}),
          display_order||0, is_visible !== false]);
    } else {
      await db.query(`
        INSERT INTO help_categories (id, icon, slug, title, description, titles, descriptions, display_order, is_visible)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      `, [catId, icon||'cube', slug||'', title||'', description||'',
          JSON.stringify(titles||{}), JSON.stringify(descriptions||{}),
          display_order||0, is_visible !== false]);
    }
    const r = await db.query('SELECT * FROM help_categories WHERE id=$1', [catId]);
    res.json({ success: true, category: r.rows[0] });
  } catch (err) {
    console.error('Error upserting help category:', err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE help category
app.delete('/api/help-categories/:id', async (req, res) => {
  const db = getDB();
  try {
    await db.query('DELETE FROM help_categories WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting help category:', err);
    res.status(500).json({ error: err.message });
  }
});

// PUT reorder help categories
app.put('/api/help-categories/reorder', async (req, res) => {
  const db = getDB();
  try {
    const items = req.body; // [{ id, display_order }]
    await db.query('BEGIN');
    for (const item of items) {
      await db.query('UPDATE help_categories SET display_order=$1 WHERE id=$2', [item.display_order, item.id]);
    }
    await db.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error('Error reordering help categories:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET help articles (list)
app.get('/api/help-articles', async (req, res) => {
  const db = getDB();
  try {
    const { category, status, q } = req.query;
    let where = [];
    let params = [];
    if (category) { params.push(category); where.push(`ha.category_id = $${params.length}`); }
    if (status) { params.push(status); where.push(`ha.status = $${params.length}`); }
    if (q) { params.push('%' + q + '%'); where.push(`hat.title ILIKE $${params.length}`); }
    const whereClause = where.length > 0 ? 'WHERE ' + where.join(' AND ') : '';
    const r = await db.query(`
      SELECT ha.*, hat.title, hat.excerpt, hc.title AS category_title
      FROM help_articles ha
      LEFT JOIN help_article_translations hat ON hat.article_id = ha.id AND hat.lang_code = 'fa'
      LEFT JOIN help_categories hc ON hc.id = ha.category_id
      ${whereClause}
      ORDER BY ha.display_order ASC, ha.id DESC
    `, params);
    res.json(r.rows);
  } catch (err) {
    console.error('Error fetching help articles:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET single help article by id or slug
app.get('/api/help-articles/:idOrSlug', async (req, res) => {
  const db = getDB();
  const { idOrSlug } = req.params;
  const isId = /^\d+$/.test(idOrSlug);
  try {
    const r = await db.query(
      `SELECT * FROM help_articles WHERE ${isId ? 'id=$1' : 'slug=$1'}`,
      [idOrSlug]
    );
    if (r.rowCount === 0) return res.status(404).json({ error: 'not found' });
    const article = r.rows[0];

    if (req.query.view === '1') {
      await db.query('UPDATE help_articles SET views = views + 1 WHERE id=$1', [article.id]);
      article.views = (article.views || 0) + 1;
    }

    const transRes = await db.query(
      'SELECT * FROM help_article_translations WHERE article_id=$1', [article.id]
    );
    const translations = {};
    for (const t of transRes.rows) {
      translations[t.lang_code] = {
        title: t.title, excerpt: t.excerpt,
        body: t.body || [], seo_title: t.seo_title,
        seo_description: t.seo_description, seo_keywords: t.seo_keywords
      };
    }
    res.json({ ...article, translations });
  } catch (err) {
    console.error('Error fetching help article:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST upsert help article + translations
app.post('/api/help-articles', async (req, res) => {
  const { id, slug, category_id, status, display_order, featured_image, translations } = req.body;
  const db = getDB();
  try {
    let articleId = id;
    if (articleId) {
      await db.query(`
        UPDATE help_articles SET slug=$2, category_id=$3, status=$4, display_order=$5,
          featured_image=$6, updated_at=NOW()
        WHERE id=$1
      `, [articleId, slug, category_id||null, status||'پیش‌نویس', display_order||0, featured_image||null]);
    } else {
      const ins = await db.query(`
        INSERT INTO help_articles (slug, category_id, status, display_order, featured_image)
        VALUES ($1,$2,$3,$4,$5) RETURNING id
      `, [slug, category_id||null, status||'پیش‌نویس', display_order||0, featured_image||null]);
      articleId = ins.rows[0].id;
    }

    if (translations && typeof translations === 'object') {
      for (const [lang, t] of Object.entries(translations)) {
        if (!t || (!t.title && !t.body)) continue;
        await db.query(`
          INSERT INTO help_article_translations (article_id, lang_code, title, excerpt, body, seo_title, seo_description, seo_keywords)
          VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
          ON CONFLICT (article_id, lang_code) DO UPDATE SET
            title=$3, excerpt=$4, body=$5, seo_title=$6, seo_description=$7, seo_keywords=$8
        `, [articleId, lang, t.title||'', t.excerpt||'',
            JSON.stringify(t.body||[]), t.seo_title||'', t.seo_description||'', t.seo_keywords||'']);
      }
    }

    res.json({ success: true, id: articleId });
  } catch (err) {
    console.error('Error upserting help article:', err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE help article
app.delete('/api/help-articles/:id', async (req, res) => {
  const db = getDB();
  try {
    await db.query('DELETE FROM help_articles WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting help article:', err);
    res.status(500).json({ error: err.message });
  }
});

// Save Support Page hero settings
app.post('/api/pages/support', async (req, res) => {
  const { heroTitle, heroDesc, searchPlaceholder } = req.body;
  const db = getDB();
  try {
    await db.query(
      'UPDATE settings SET support_page = $1 WHERE id = 1',
      [JSON.stringify({ heroTitle, heroDesc, searchPlaceholder })]
    );
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating support page settings:", err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================================================
// System Settings & Users API
// ============================================================================
app.post('/api/settings', async (req, res) => {
  const { name, tagline, domain, logo_svg, favicon_svg } = req.body;
  const db = getDB();
  try {
    await db.query(`
      UPDATE settings
      SET brand_name = $1, brand_tagline = $2, brand_domain = $3, logo_svg = $4, favicon_svg = $5
      WHERE id = 1
    `, [name, tagline, domain, logo_svg, favicon_svg]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating settings:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/users', async (req, res) => {
  const users = req.body; // Full users list
  const db = getDB();
  try {
    await db.query('BEGIN');
    await db.query('DELETE FROM users');
    for (let u of users) {
      await db.query(`
        INSERT INTO users (id, name, email, role, last_active, color, phone)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
      `, [u.id, u.name, u.email, u.role, u.last, u.color, u.phone || null]);
    }
    await db.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error("Error updating users list:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/media', async (req, res) => {
  const media = req.body;
  const db = getDB();
  try {
    await db.query('BEGIN');
    await db.query('DELETE FROM media');
    for (let m of media) {
      await db.query(`
        INSERT INTO media (id, name, size, dim, type)
        VALUES ($1, $2, $3, $4, $5)
      `, [m.id, m.name, m.size, m.dim, m.type]);
    }
    await db.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error("Error updating media library:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/upload-media', async (req, res) => {
  try {
    const { name, type, size, dim, data } = req.body;
    if (!name || !data) {
      return res.status(400).json({ error: 'نام فایل یا داده‌های تصویر ارسال نشده است.' });
    }

    // Extract base64 content
    const matches = data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: 'فرمت داده‌های ارسالی صحیح نیست.' });
    }

    const fileBuffer = Buffer.from(matches[2], 'base64');

    // Ensure uploads directory exists
    const uploadsDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir);
    }

    // Clean and generate a unique file name
    let ext = path.parse(name).ext || (type.includes('image') ? '.jpg' : '');
    let baseName = path.parse(name).name.replace(/[^a-zA-Z0-9-_]/g, '_');
    let finalName = `${baseName}${ext}`;
    let destPath = path.join(uploadsDir, finalName);
    let counter = 1;
    while (fs.existsSync(destPath)) {
      finalName = `${baseName}_${counter}${ext}`;
      destPath = path.join(uploadsDir, finalName);
      counter++;
    }

    fs.writeFileSync(destPath, fileBuffer);

    // Save to DB
    const db = getDB();
    const id = 'm_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    await db.query(`
      INSERT INTO media (id, name, size, dim, type)
      VALUES ($1, $2, $3, $4, $5)
    `, [id, finalName, size, dim, type.startsWith('image') ? 'image' : 'file']);

    res.json({
      success: true,
      media: { id, name: finalName, size, dim, type: type.startsWith('image') ? 'image' : 'file' }
    });
  } catch (err) {
    console.error('Error in upload-media endpoint:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/upload-file', (req, res) => {
  try {
    const rawFileName = req.headers['x-file-name'];
    if (!rawFileName) {
      return res.status(400).json({ error: 'نام فایل ارسال نشده است (X-File-Name header missing)' });
    }

    const decodedFileName = decodeURIComponent(rawFileName);
    const ext = path.extname(decodedFileName).toLowerCase();
    const baseName = path.parse(decodedFileName).name.replace(/[^a-zA-Z0-9-_]/g, '_');
    
    const uploadsDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir);
    }

    let finalName = `${baseName}${ext}`;
    let destPath = path.join(uploadsDir, finalName);
    let counter = 1;
    while (fs.existsSync(destPath)) {
      finalName = `${baseName}_${counter}${ext}`;
      destPath = path.join(uploadsDir, finalName);
      counter++;
    }

    const writeStream = fs.createWriteStream(destPath);
    req.pipe(writeStream);

    writeStream.on('finish', async () => {
      const stats = await fs.promises.stat(destPath);
      const sizeStr = getPersianSize(stats.size);
      
      const db = getDB();
      const id = 'm_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
      const isImg = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].includes(ext);
      
      let dimStr = 'فایل';
      if (isImg) {
        if (ext === '.svg') dimStr = 'SVG';
        else dimStr = await getImageDimensions(destPath);
      }
      
      try {
        await db.query(`
          INSERT INTO media (id, name, size, dim, type)
          VALUES ($1, $2, $3, $4, $5)
        `, [id, finalName, sizeStr, dimStr, isImg ? 'image' : 'file']);
      } catch (dbErr) {
        console.error('Error inserting uploaded file to media DB:', dbErr);
      }

      res.json({
        success: true,
        url: `/uploads/${finalName}`,
        size: sizeStr,
        name: finalName
      });
    });

    writeStream.on('error', (err) => {
      console.error('WriteStream error:', err);
      res.status(500).json({ error: 'خطا در نوشتن فایل روی هارد دیسک.' });
    });
  } catch (err) {
    console.error('Error in upload-file endpoint:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/delete-media/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDB();

    // Find filename first
    const mediaRes = await db.query('SELECT name FROM media WHERE id = $1', [id]);
    if (mediaRes.rowCount === 0) {
      return res.status(404).json({ error: 'فایل مورد نظر یافت نشد.' });
    }
    const filename = mediaRes.rows[0].name;

    // Delete record from DB
    await db.query('DELETE FROM media WHERE id = $1', [id]);

    // Delete physical file from disk if it exists in uploads/
    const filePath = path.join(__dirname, 'uploads', filename);
    if (fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
      } catch (fileErr) {
        console.error('Error deleting physical file:', fileErr);
      }
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Error in delete-media endpoint:', err);
    res.status(500).json({ error: err.message });
  }
});

// ═════════════════════════════════════════════════════════════════════════════
// Admin OTP Authentication API
// ═════════════════════════════════════════════════════════════════════════════

// GET /api/admin/info — returns mode info (no phone data exposed)
app.get('/api/admin/info', (req, res) => {
  const isDev = process.env.NODE_ENV !== 'production';
  res.json({ testMode: isDev });
});

// POST /api/admin/send-otp — receive phone from user, validate against users table, send OTP
app.post('/api/admin/send-otp', async (req, res) => {
  let phone = (req.body.phone || '').toString().trim().replace(/\s+/g, '');
  if (!phone) {
    return res.status(400).json({ error: 'شماره موبایل را وارد کنید.' });
  }
  // Normalize: +989... → 09..., 989... → 09...
  if (phone.startsWith('+98')) phone = '0' + phone.slice(3);
  else if (phone.startsWith('98') && phone.length === 12) phone = '0' + phone.slice(2);
  if (!/^09\d{9}$/.test(phone)) {
    return res.status(400).json({ error: 'فرمت شماره موبایل صحیح نیست. مثال: 09123456789' });
  }

  // Verify phone exists in admin users table
  try {
    const db = getPool();
    const found = await db.query('SELECT id FROM users WHERE phone = $1', [phone]);
    if (found.rowCount === 0) {
      return res.status(403).json({ error: 'این شماره در سیستم یافت نشد.' });
    }
  } catch (e) {
    console.error('[OTP] DB lookup error:', e.message);
    return res.status(500).json({ error: 'خطای سرور. دوباره تلاش کن.' });
  }

  // Rate limiting: max 3 sends per 10 minutes per IP
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const limit = sendRateLimit.get(ip) || { count: 0, resetAt: now + 10 * 60 * 1000 };
  if (now > limit.resetAt) {
    limit.count = 0;
    limit.resetAt = now + 10 * 60 * 1000;
  }
  if (limit.count >= 3) {
    const wait = Math.ceil((limit.resetAt - now) / 60000);
    return res.status(429).json({ error: `تعداد درخواست‌ها بیش از حد مجاز است. ${wait} دقیقه دیگر تلاش کن.` });
  }
  limit.count++;
  sendRateLimit.set(ip, limit);

  // Generate OTP
  const otp = generateOtp();
  const expires = Date.now() + 2 * 60 * 1000; // 2 minutes

  // Store OTP and pending phone in session
  otpStore.set(phone, { otp, expires, attempts: 0, locked: false });
  req.session.otpPendingPhone = phone;

  // Send SMS
  let smsSent = false;
  try {
    const result = await sendOtpSms(phone, otp);
    smsSent = !result.skipped;
  } catch (err) {
    console.error('[OTP] Send error:', err.message);
    if (process.env.NODE_ENV === 'production') {
      return res.status(500).json({ error: 'خطا در ارسال پیامک. لطفاً دوباره تلاش کن.' });
    }
  }

  const isDev = process.env.NODE_ENV !== 'production';
  const response = { success: true, smsSent };

  if (isDev) {
    response.testOtp = otp;
    console.log(`[OTP] Development mode — کد تأیید: ${otp}`);
  }

  res.json(response);
});

// POST /api/admin/verify-otp — verify OTP and create session
app.post('/api/admin/verify-otp', async (req, res) => {
  const phone = req.session.otpPendingPhone;
  const { otp } = req.body;

  if (!phone) {
    return res.status(400).json({ error: 'ابتدا شماره موبایل خود را وارد کرده و کد تأیید دریافت کن.' });
  }

  if (!otp || String(otp).length !== 5 || !/^\d{5}$/.test(String(otp))) {
    return res.status(400).json({ error: 'کد وارد شده معتبر نیست.' });
  }

  const stored = otpStore.get(phone);
  if (!stored) {
    return res.status(400).json({ error: 'کد تأیید ارسال نشده یا منقضی شده. دوباره درخواست بده.' });
  }

  if (stored.locked) {
    return res.status(429).json({ error: 'به دلیل تلاش‌های ناموفق، دسترسی برای ۱۰ دقیقه مسدود شد. بعداً تلاش کن.' });
  }

  if (Date.now() > stored.expires) {
    otpStore.delete(phone);
    return res.status(400).json({ error: 'کد تأیید منقضی شده است. کد جدید دریافت کن.' });
  }

  // Constant-time comparison to prevent timing attacks
  const inputHash = crypto.createHash('sha256').update(String(otp)).digest('hex');
  const storedHash = crypto.createHash('sha256').update(String(stored.otp)).digest('hex');
  const isValid = inputHash === storedHash;

  if (!isValid) {
    stored.attempts++;
    if (stored.attempts >= 5) {
      stored.locked = true;
      otpStore.set(phone, stored);
      setTimeout(() => otpStore.delete(phone), 10 * 60 * 1000);
      return res.status(429).json({ error: '۵ بار اشتباه وارد کردی. برای ۱۰ دقیقه قفل شدی.' });
    }
    const remaining = 5 - stored.attempts;
    return res.status(400).json({ error: `کد اشتباه است. ${remaining} تلاش باقی مانده.` });
  }

  // Valid — create session
  otpStore.delete(phone);
  req.session.regenerate((err) => {
    if (err) {
      console.error('[Auth] Session regenerate error:', err);
      return res.status(500).json({ error: 'خطا در ایجاد session. دوباره تلاش کن.' });
    }
    req.session.adminAuthenticated = true;
    req.session.adminPhone = maskPhone(phone);
    req.session.adminPhoneRaw = phone;
    req.session.loginAt = new Date().toISOString();
    console.log(`[Auth] Admin logged in from IP: ${req.ip}`);
    res.json({ success: true });
  });
});

// GET /api/admin/config — return current Kavenegar + OTP phone settings (masked)
app.get('/api/admin/config', requireAdminAuth, async (req, res) => {
  try {
    const db = getPool();
    const result = await db.query('SELECT key, value FROM admin_config');
    const map = {};
    result.rows.forEach(r => { map[r.key] = r.value; });

    // Also read phone field from users table for display
    const usersRes = await db.query('SELECT id, name, phone, role FROM users WHERE phone IS NOT NULL AND phone != \'\'');

    res.json({
      login_phone:       map.login_phone       || process.env.ADMIN_PHONE || '',
      kavenegar_api_key: maskApiKey(map.kavenegar_api_key || process.env.KAVENEGAR_API_KEY || ''),
      kavenegar_api_key_set: !!(map.kavenegar_api_key || process.env.KAVENEGAR_API_KEY),
      kavenegar_sender:  map.kavenegar_sender  || process.env.KAVENEGAR_SENDER  || '10004346',
      kavenegar_pattern: map.kavenegar_pattern || process.env.KAVENEGAR_PATTERN || '',
      users_with_phone:  usersRes.rows,
    });
  } catch (err) {
    console.error('[admin/config] GET error:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/admin/config — save Kavenegar + OTP phone settings
app.post('/api/admin/config', requireAdminAuth, async (req, res) => {
  const { login_phone, kavenegar_api_key, kavenegar_sender, kavenegar_pattern } = req.body;
  try {
    const db = getPool();
    const upsert = async (key, value) => {
      if (value === undefined) return;
      // If API key is masked (contains ***), keep existing value
      if (key === 'kavenegar_api_key' && value.includes('*')) return;
      await db.query(
        `INSERT INTO admin_config (key, value, updated_at) VALUES ($1, $2, NOW())
         ON CONFLICT (key) DO UPDATE SET value = $2, updated_at = NOW()`,
        [key, value]
      );
    };
    if (login_phone !== undefined) await upsert('login_phone', login_phone.trim());
    if (kavenegar_api_key !== undefined) await upsert('kavenegar_api_key', kavenegar_api_key.trim());
    if (kavenegar_sender !== undefined) await upsert('kavenegar_sender', kavenegar_sender.trim() || '10004346');
    if (kavenegar_pattern !== undefined) await upsert('kavenegar_pattern', kavenegar_pattern.trim());
    res.json({ success: true });
  } catch (err) {
    console.error('[admin/config] POST error:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/admin/test-sms — send a real test SMS to the configured admin phone
app.post('/api/admin/test-sms', requireAdminAuth, async (req, res) => {
  const { phone: overridePhone } = req.body;
  try {
    const targetPhone = overridePhone || await getAdminPhone();
    if (!targetPhone) {
      return res.status(400).json({ success: false, error: 'شماره موبایل تنظیم نشده است.' });
    }

    const cfg = await getKavenegarConfig();
    if (!cfg.apiKey || cfg.apiKey === 'YOUR_KAVENEGAR_API_KEY_HERE') {
      return res.status(400).json({ success: false, error: 'کلید API کاوه‌نگار تنظیم نشده است.' });
    }

    const testCode = '۱۲۳۴۵';
    const result = await new Promise((resolve, reject) => {
      const api = KavenegarApi.KavenegarFactory({ apikey: cfg.apiKey });
      if (cfg.pattern) {
        api.VerifyLookup({
          receptor: targetPhone,
          token: '12345',
          template: cfg.pattern,
        }, (response, status) => {
          if (status === 200) resolve({ sent: true, method: 'lookup', response });
          else reject(new Error(`کاوه‌نگار: ${status} — ${JSON.stringify(response)}`));
        });
      } else {
        api.Send({
          receptor: targetPhone,
          sender: cfg.sender,
          message: `پیامک آزمایشی مگراز — کد نمونه: ${testCode}\nاین پیامک از پنل مدیریت ارسال شده است.`
        }, (response, status) => {
          if (status === 200) resolve({ sent: true, method: 'send', response });
          else reject(new Error(`کاوه‌نگار: ${status} — ${JSON.stringify(response)}`));
        });
      }
    });

    console.log(`[SMS Test] Sent to ${maskPhone(targetPhone)} — method: ${result.method}`);
    res.json({ success: true, method: result.method, maskedPhone: maskPhone(targetPhone) });
  } catch (err) {
    console.error('[SMS Test] Error:', err.message);
    res.status(400).json({ success: false, error: err.message });
  }
});

// POST /api/admin/logout — destroy session
app.post('/api/admin/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error('[Auth] Logout error:', err);
    res.clearCookie('mgz_sid');
    res.json({ success: true, redirect: '/admin-login' });
  });
});

// GET /api/admin/check — check if current user is authenticated
app.get('/api/admin/check', (req, res) => {
  const ok = !!(req.session && req.session.adminAuthenticated === true);
  res.json({ authenticated: ok, phone: ok ? (req.session.adminPhoneRaw || '') : '' });
});

// ─────────────────────────────────────────────────────────────────────────────
// 404 catch-all — must be last route
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '404.html'));
});
