const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { initDB, getPool } = require('./db');

// Self-migration code: move files from html/ to root directory on startup
const htmlDir = path.join(__dirname, 'html');
if (fs.existsSync(htmlDir)) {
  console.log('--- Migration: Moving files from html/ to project root ---');
  try {
    const files = fs.readdirSync(htmlDir);
    files.forEach(file => {
      const srcPath = path.join(htmlDir, file);
      const destPath = path.join(__dirname, file);
      if (fs.existsSync(destPath)) {
        const stats = fs.statSync(destPath);
        if (stats.isDirectory()) {
          console.log(`Directory ${file} already exists in root, skipping direct rename.`);
        } else {
          try { fs.unlinkSync(destPath); } catch (e) {}
          fs.renameSync(srcPath, destPath);
          console.log(`Moved & overwrote file: ${file}`);
        }
      } else {
        fs.renameSync(srcPath, destPath);
        console.log(`Moved: ${file}`);
      }
    });
    try {
      fs.rmdirSync(htmlDir);
      console.log('Successfully removed html/ folder.');
    } catch (e) {
      console.log('html/ folder is not empty yet, keeping it:', e.message);
    }
  } catch (err) {
    console.error('Migration failed:', err.message);
  }
}

// Clean up legacy Persian HTML files on startup
const legacyFiles = [
  'درباره ما.html',
  'تماس با ما.html',
  'پشتیبانی.html',
  'تغییرات نسخهها.html',
  'راهنمای نصب رابط پرینتر.html',
  'راهنمای پیشنیاز نصب.html'
];
legacyFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
      console.log(`Cleaned up legacy file: ${file}`);
    } catch (e) {
      console.error(`Failed to clean up legacy file ${file}:`, e.message);
    }
  }
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ limit: '15mb', extended: true }));

// Serve uploads directory explicitly
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve homepage at root URL
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'طرح نهایی مگراز.html'));
});

// Serve admin panel at /admin
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'پنل مدیریت.html'));
});

// Serve blog page or individual post
app.get('/blog', (req, res) => {
  if (req.query.post) {
    res.sendFile(path.join(__dirname, 'مقاله.html'));
  } else {
    res.sendFile(path.join(__dirname, 'بلاگ.html'));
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
app.get('/بلاگ.html', (req, res) => {
  res.redirect(301, '/blog');
});

app.get('/مقاله.html', (req, res) => {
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

// Serve static files from the project root directory
app.use(express.static(__dirname));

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
      color: u.color
    }));

    // 12. Fetch media
    const mediaRes = await db.query('SELECT * FROM media ORDER BY id ASC');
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
        values: settings.about_values
      },
      contact: {
        phone: settings.contact_phone,
        email: settings.contact_email,
        whatsapp: settings.contact_whatsapp,
        hours: settings.contact_hours,
        address: settings.contact_address,
        coordinates: settings.contact_coordinates,
        salesEmail: settings.contact_sales_email || "sales@megraz.com",
        channels: settings.contact_channels || []
      },
      seo: {
        title: settings.seo_title,
        description: settings.seo_description,
        keywords: settings.seo_keywords
      },
      sections: settings.sections,
      download_settings: settings.download_settings,
      footer_settings: settings.footer_settings || {},
      printer_guide: settings.printer_guide || {},
      features,
      tools,
      tools_section: {
        title: settings.tools_title || '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.',
        subtitle: settings.tools_subtitle || 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.'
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
      customers
    };

    res.json(data);
  } catch (err) {
    console.error("Error reading database details:", err);
    res.status(500).json({ error: "Failed to fetch settings from DB." });
  }
});

// ============================================================================
// Pages API
// ============================================================================

// Save Home Page Settings
app.post('/api/pages/home', async (req, res) => {
  const { hero, sections, seo, features, tools, tools_section } = req.body;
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
          hero_image_desktop = $12, hero_image_mobile = $13
      WHERE id = 1
    `, [
      hero.eyebrow, hero.title, hero.subtitle,
      hero.ctaPrimary, hero.ctaSecondary,
      JSON.stringify(sections), seo?.title, seo?.description, seo?.keywords,
      tools_section?.title || '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.',
      tools_section?.subtitle || 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.',
      hero.imageDesktop || '',
      hero.imageMobile || ''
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
  const { heroTitle, heroDesc, story, team, values } = req.body;
  const db = getDB();
  try {
    await db.query(`
      UPDATE settings
      SET about_hero_title = $1, about_hero_desc = $2, about_story = $3, about_team = $4, about_values = $5
      WHERE id = 1
    `, [heroTitle, heroDesc, story, JSON.stringify(team), JSON.stringify(values)]);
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

// Save Contact Page settings
app.post('/api/pages/contact', async (req, res) => {
  const { phone, email, whatsapp, hours, address, coordinates, salesEmail, channels } = req.body;
  const db = getDB();
  try {
    await db.query(`
      UPDATE settings
      SET contact_phone = $1, contact_email = $2, contact_whatsapp = $3,
          contact_hours = $4, contact_address = $5, contact_coordinates = $6,
          contact_sales_email = $7, contact_channels = $8
      WHERE id = 1
    `, [phone, email, whatsapp, hours, address, coordinates, salesEmail, JSON.stringify(channels)]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error updating contact page settings:", err);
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
          INSERT INTO downloads (id, name, platform, version, size, source, url, count, on_status)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `, [dl.id, dl.name, dl.platform, dl.version, dl.size, dl.source, dl.url, dl.count, dl.on]);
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
    await db.query(`
      UPDATE tickets
      SET status = $1, ago = 'همین الان'
      WHERE id = $2
    `, [newStatus, id]);
    
    await db.query('COMMIT');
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
        INSERT INTO users (id, name, email, role, last_active, color)
        VALUES ($1, $2, $3, $4, $5, $6)
      `, [u.id, u.name, u.email, u.role, u.last, u.color]);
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
