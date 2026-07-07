const { Client, Pool } = require('pg');

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '1',
  port: process.env.DB_PORT || 5432
};

let pool;

async function initDB() {
  // Step 1: Connect to default 'postgres' database to check/create 'megraz' database
  const initClient = new Client({
    ...dbConfig,
    database: 'postgres'
  });

  try {
    await initClient.connect();
    const res = await initClient.query("SELECT 1 FROM pg_database WHERE datname = 'megraz'");
    if (res.rowCount === 0) {
      console.log("Database 'megraz' does not exist. Creating it now...");
      // CREATE DATABASE cannot run inside a transaction block, so we run it directly
      await initClient.query('CREATE DATABASE megraz');
      console.log("Database 'megraz' created successfully.");
    }
  } catch (err) {
    console.error("Error checking/creating 'megraz' database:", err.message);
  } finally {
    await initClient.end();
  }

  // Step 2: Establish Pool connection to 'megraz' database
  pool = new Pool({
    ...dbConfig,
    database: 'megraz'
  });

  // Step 3: Create Tables if they do not exist
  try {
    // Enable uuid-ossp extension
    await pool.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');

    // Clean up tables with schema differences from previous sessions (Disabled to ensure persistence)
    // await pool.query("DROP TABLE IF EXISTS public.settings, public.features, public.categories, public.blog_posts, public.changelog, public.downloads, public.languages, public.faqs, public.tickets, public.messages, public.users, public.media CASCADE");

    // Create settings table (single row)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS settings (
        id INT PRIMARY KEY DEFAULT 1,
        brand_name VARCHAR(100) DEFAULT 'مگراز',
        brand_tagline VARCHAR(255) DEFAULT 'نرم‌افزار مدیریت کارگاه خیاطی',
        brand_domain VARCHAR(100) DEFAULT 'megraz.com',
        logo_svg TEXT,
        favicon_svg TEXT,
        hero_eyebrow VARCHAR(100) DEFAULT 'مگراز ۴٫۲',
        hero_title TEXT DEFAULT 'خیاطی‌ت رو با مگراز مدیریت کن.',
        hero_subtitle TEXT DEFAULT 'نرم‌افزار کامل خیاطی روی ویندوز، اندروید و وب iOS — اندازه‌گیری، سفارش‌گیری و حسابداری.',
        hero_cta_primary VARCHAR(100) DEFAULT 'دانلود رایگان',
        hero_cta_secondary VARCHAR(100) DEFAULT 'مشاهده ویدیو',
        hero_show_hero BOOLEAN DEFAULT TRUE,
        about_hero_title VARCHAR(255) DEFAULT 'ساخته‌شده برای خیاط‌ها، در کنار خیاط‌ها',
        about_hero_desc TEXT DEFAULT 'مگراز با یک هدف ساده شروع شد: کاری کنیم که مدیریت یک کارگاه خیاطی به‌اندازه‌ی دوختن یک لباس، لذت‌بخش و دقیق باشد.',
        about_story TEXT,
        about_team JSONB,
        about_values JSONB,
        contact_phone VARCHAR(100) DEFAULT '۰۲۱-۹۱۰۰۸۱۲۳',
        contact_email VARCHAR(100) DEFAULT 'hello@megraz.com',
        contact_whatsapp VARCHAR(100) DEFAULT '۰۹۱۲۰۰۰۰۰۰۰',
        contact_hours VARCHAR(100) DEFAULT 'شنبه تا پنجشنبه، ۹ تا ۱۸',
        contact_address TEXT DEFAULT 'تهران، خیابان ولیعصر، نرسیده به پارک‌وی، برج نگار، طبقه ۸',
        contact_coordinates VARCHAR(100) DEFAULT '35.7575, 51.4097',
        seo_title VARCHAR(255) DEFAULT 'مگراز — نرم‌افزار مدیریت خیاطی',
        seo_description TEXT DEFAULT 'مگراز همه‌چیز کارگاه خیاطی شما را در یک‌جا جمع می‌کند: مشتری‌ها، سفارش‌ها، حسابداری و وب‌سایت اختصاصی.',
        seo_keywords VARCHAR(255) DEFAULT 'خیاطی, مدیریت خیاطی, دفتر اندازه, پارچه',
        sections JSONB DEFAULT '{"hero": true, "features": true, "toolsGrid": true, "screenshots": true, "testimonials": true, "pricing": true, "downloads": true, "blogTeaser": true, "footer": true}',
        download_settings JSONB DEFAULT '{"android_source": "direct", "show_guide": true, "top_message": "مگراز روی اندروید، ویندوز و iOS (نسخهٔ وب) قابل استفاده است."}',
        tools_title VARCHAR(255) DEFAULT '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.',
        tools_subtitle TEXT DEFAULT 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.',
        CONSTRAINT settings_single_row CHECK (id = 1)
    `);

    // Ensure hero image columns exist on settings table
    await pool.query('ALTER TABLE settings ADD COLUMN IF NOT EXISTS hero_image_desktop TEXT');
    await pool.query('ALTER TABLE settings ADD COLUMN IF NOT EXISTS hero_image_mobile TEXT');


    // Create features table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS features (
        id VARCHAR(50) PRIMARY KEY,
        icon VARCHAR(50),
        tag VARCHAR(100),
        t VARCHAR(255),
        d TEXT,
        color VARCHAR(50),
        bullets TEXT[],
        on_status BOOLEAN DEFAULT TRUE,
        display_order INT
      )
    `);

    // Create categories table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(100) UNIQUE,
        slug VARCHAR(100) UNIQUE,
        color VARCHAR(50)
      )
    `);

    // Create blog posts table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(255) UNIQUE,
        title VARCHAR(255),
        excerpt TEXT,
        category VARCHAR(100),
        date_text VARCHAR(100),
        read_time VARCHAR(50),
        author VARCHAR(100),
        color VARCHAR(50),
        featured BOOLEAN DEFAULT FALSE,
        status VARCHAR(50) DEFAULT 'پیش‌نویس',
        views INT DEFAULT 0,
        body JSONB
      )
    `);

    // Create changelog table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS changelog (
        id SERIAL PRIMARY KEY,
        version VARCHAR(50) UNIQUE,
        latest BOOLEAN DEFAULT FALSE,
        title VARCHAR(255),
        items JSONB
      )
    `);

    // Create downloads table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS downloads (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255),
        platform VARCHAR(50),
        version VARCHAR(50),
        size VARCHAR(50),
        source VARCHAR(100),
        url TEXT,
        count INT DEFAULT 0,
        on_status BOOLEAN DEFAULT TRUE
      )
    `);

    // Create languages table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS languages (
        code VARCHAR(10) PRIMARY KEY,
        name VARCHAR(100),
        rtl BOOLEAN,
        progress INT,
        flag VARCHAR(50),
        is_primary BOOLEAN DEFAULT FALSE
      )
    `);

    // Create FAQs table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS faqs (
        id SERIAL PRIMARY KEY,
        q TEXT,
        a TEXT,
        display_order INT DEFAULT 0
      )
    `);

    // Create tickets table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tickets (
        id VARCHAR(50) PRIMARY KEY,
        subject VARCHAR(255),
        username VARCHAR(100),
        status VARCHAR(50),
        priority VARCHAR(50),
        ago VARCHAR(100),
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    // Create ticket_messages table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS ticket_messages (
        id SERIAL PRIMARY KEY,
        ticket_id VARCHAR(50) REFERENCES tickets(id) ON DELETE CASCADE,
        sender_name VARCHAR(100),
        sender_role VARCHAR(50), -- 'user' or 'admin'
        message TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    await pool.query("CREATE INDEX IF NOT EXISTS idx_ticket_messages_ticket_id ON ticket_messages(ticket_id)");

    // Create messages table (contact messages)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100),
        phone VARCHAR(50),
        subject VARCHAR(255),
        preview TEXT,
        unread BOOLEAN DEFAULT TRUE,
        ago VARCHAR(100) DEFAULT 'همین الان',
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    // Create users table (admin managers)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        role VARCHAR(100),
        last_active VARCHAR(100),
        color VARCHAR(50)
      )
    `);

    // Create media table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS media (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255),
        size VARCHAR(50),
        dim VARCHAR(50),
        type VARCHAR(50)
      )
    `);

    // Create tools table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tools (
        id VARCHAR(50) PRIMARY KEY,
        icon VARCHAR(50),
        title VARCHAR(255),
        on_status BOOLEAN DEFAULT TRUE,
        display_order INT DEFAULT 0
      )
    `);

    // Create customers table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS customers (
        id VARCHAR(50) PRIMARY KEY,
        n VARCHAR(255) NOT NULL,
        d VARCHAR(255),
        city VARCHAR(100),
        c VARCHAR(50),
        t VARCHAR(255),
        orders INT DEFAULT 0,
        on_status BOOLEAN DEFAULT TRUE,
        display_order INT DEFAULT 0
      )
    `);

    // Ensure all tables have updated schema columns
    await pool.query("ALTER TABLE categories ADD COLUMN IF NOT EXISTS description TEXT");
    await pool.query("ALTER TABLE categories ADD COLUMN IF NOT EXISTS seo_title VARCHAR(255)");
    await pool.query("ALTER TABLE categories ADD COLUMN IF NOT EXISTS seo_description TEXT");
    await pool.query("ALTER TABLE categories ADD COLUMN IF NOT EXISTS seo_keywords VARCHAR(255)");
    await pool.query("ALTER TABLE features ADD COLUMN IF NOT EXISTS display_order INTEGER DEFAULT 0");
    await pool.query("ALTER TABLE features ADD COLUMN IF NOT EXISTS tag VARCHAR(100)");
    await pool.query("ALTER TABLE features ADD COLUMN IF NOT EXISTS image TEXT");
    await pool.query("ALTER TABLE messages ADD COLUMN IF NOT EXISTS preview TEXT");
    await pool.query("ALTER TABLE messages ADD COLUMN IF NOT EXISTS unread BOOLEAN DEFAULT TRUE");
    await pool.query("ALTER TABLE messages ADD COLUMN IF NOT EXISTS ago VARCHAR(100) DEFAULT 'همین الان'");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS logo_svg TEXT");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS favicon_svg TEXT");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS about_hero_title VARCHAR(255) DEFAULT 'ساخته‌شده برای خیاط‌ها، در کنار خیاط‌ها'");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS about_hero_desc TEXT DEFAULT 'مگراز با یک هدف ساده شروع شد: کاری کنیم که مدیریت یک کارگاه خیاطی به‌اندازه‌ی دوختن یک لباس، لذت‌بخش و دقیق باشد.'");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS tools_title VARCHAR(255) DEFAULT '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.'");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS tools_subtitle TEXT DEFAULT 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.'");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS contact_channels JSONB");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS footer_settings JSONB");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS contact_sales_email VARCHAR(255) DEFAULT 'sales@megraz.com'");
    await pool.query("ALTER TABLE settings ADD COLUMN IF NOT EXISTS printer_guide JSONB");

    // Ensure toolsGrid is present in settings JSONB sections
    try {
      await pool.query(`
        UPDATE settings 
        SET sections = sections || '{"toolsGrid": true}'::jsonb 
        WHERE sections ? 'toolsGrid' = false
      `);
    } catch (e) {
      console.error('Error updating sections settings JSONB:', e.message);
    }

    // Ensure printer_guide is initialized in settings
    try {
      const pgCheck = await pool.query("SELECT printer_guide FROM settings WHERE id = 1");
      if (pgCheck.rows[0] && !pgCheck.rows[0].printer_guide) {
        console.log("Initializing default printer guide settings...");
        const defaultPrinterGuide = {
          eyebrow: "راهنمای نصب",
          title: "نصب و اجرای رابط پرینتر حرارتی",
          subtitle: "رابط پرینتر برای اتصال به پرینترهای حرارتی فیش، به یک پیش‌نیاز و اجرای همیشگی با دسترسی مدیر نیاز دارد. این ۴ مرحله را یک‌بار انجام دهید.",
          steps: [
            {
              title: "نصب پیش‌نیاز",
              description: "",
              alertText: "رابط پرینتر و نسخه‌ی ویندوز مگراز روی «Microsoft .NET Desktop Runtime ۶» اجرا می‌شوند. اگر هنگام باز کردن برنامه با خطا مواجه شدید، این راهنما را ببینید.",
              alertLinkText: "این راهنما",
              alertLinkUrl: "/prereq-guide",
              btnText: "دانلود پیش‌نیاز (.NET Desktop Runtime ۶)",
              btnLink: "#"
            },
            {
              title: "دانلود رابط پرینتر",
              description: "پس از نصب پیش‌نیاز، فایل رابط پرینتر را دانلود و اجرا کنید.",
              btnText: "دانلود رابط پرینتر — نسخه ۱٫۸٫۳",
              btnLink: "#"
            },
            {
              title: "اجرا با دسترسی مدیر",
              description: "رابط پرینتر برای دسترسی به درگاه پرینتر حرارتی حتماً باید با «دسترسی مدیر» (Run as administrator) اجرا شود؛ در غیر این‌صورت چاپ فیش انجام نمی‌شود.",
              list: [
                "روی فایل اجرایی رابط پرینتر راست‌کلیک کنید.",
                "گزینه‌ی «Run as administrator» را انتخاب کنید."
              ]
            },
            {
              title: "تنظیم اجرای همیشگی با دسترسی مدیر",
              description: "برای این‌که مجبور نباشید هر بار این کار را تکرار کنید، می‌توانید اجرای همیشگی با دسترسی مدیر را یک‌بار برای همیشه تنظیم کنید:",
              list: [
                "روی فایل اجرایی رابط پرینتر راست‌کلیک کرده و «Properties» را باز کنید.",
                "به تب «Compatibility» بروید.",
                "گزینه‌ی «Run this program as administrator» را فعال کنید.",
                "روی «Apply» و سپس «OK» بزنید."
              ],
              noteText: "پس از این تنظیم، رابط پرینتر همیشه به‌صورت خودکار با دسترسی مدیر اجرا می‌شود و دیگر نیازی به راست‌کلیک در هر بار اجرا نیست."
            }
          ]
        };
        await pool.query("UPDATE settings SET printer_guide = $1 WHERE id = 1", [JSON.stringify(defaultPrinterGuide)]);
      }
    } catch (e) {
      console.error('Error initializing printer_guide JSONB:', e.message);
    }

    await pool.query("ALTER TABLE media ADD COLUMN IF NOT EXISTS dim VARCHAR(50)");
    await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS color VARCHAR(50)");
    await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS last_active VARCHAR(100)");
    await pool.query("ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS featured_image TEXT");
    await pool.query("ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS tags TEXT");
    await pool.query("ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_title VARCHAR(255)");
    await pool.query("ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_description TEXT");
    await pool.query("ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_keywords VARCHAR(255)");

    // Ensure check constraints and foreign keys exist for relational integrity
    try {
      await pool.query("ALTER TABLE settings ADD CONSTRAINT settings_single_row CHECK (id = 1)");
    } catch (e) {
      // Ignore if constraint already exists
    }

    try {
      await pool.query("ALTER TABLE blog_posts ADD CONSTRAINT fk_blog_posts_category FOREIGN KEY (category) REFERENCES categories(name) ON UPDATE CASCADE ON DELETE SET NULL");
    } catch (e) {
      // Ignore if constraint already exists
    }

    // Create indexes for optimized, high-speed query performance
    await pool.query("CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category)");
    await pool.query("CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status)");
    await pool.query("CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at DESC)");
    await pool.query("CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC)");
    await pool.query("CREATE INDEX IF NOT EXISTS idx_faqs_display_order ON faqs(display_order ASC)");

    // Seed default SVGs if null
    const defaultLogoSvg = `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M19 50 L31.5 14 M45 50 L32.5 14" stroke="currentColor" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="17" cy="49" r="7.5" stroke="currentColor" stroke-width="4.5" fill="none" />
  <circle cx="47" cy="49" r="7.5" stroke="currentColor" stroke-width="4.5" fill="none" />
  <path d="M25 33 L39 33" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
</svg>`;
    await pool.query("UPDATE settings SET logo_svg = $1 WHERE logo_svg IS NULL", [defaultLogoSvg]);
    await pool.query("UPDATE settings SET favicon_svg = $1 WHERE favicon_svg IS NULL", [defaultLogoSvg]);

    console.log("Database tables checked/created.");
    await seedData();

    const defaultChannels = [
      { key: 'phone', ic: 'phone', label: 'تلفن گویا', val: '۰۲۱ ۲۸۴۲ ۸۴۴۸', on: true },
      { key: 'mail',  ic: 'mail',  label: 'ایمیل پشتیبانی', val: 'support@megraz.com', on: true },
      { key: 'telegram', ic: 'chat',  label: 'تلگرام',    val: '@megraz_support', on: true },
      { key: 'instagram', ic: 'chat',  label: 'اینستاگرام', val: 'megraz_official', on: true },
      { key: 'whatsapp', ic: 'chat',  label: 'واتساپ',    val: '+98 21 2842 8448', on: true },
      { key: 'youtube', ic: 'video',  label: 'یوتیوب',    val: 'megraz_channel', on: true },
      { key: 'eitaa',  ic: 'send',  label: 'ایتا',      val: '@megraz', on: false },
      { key: 'bale',   ic: 'send',  label: 'بله',       val: '@megraz', on: false }
    ];
    const defaultFooterSettings = {
      description: "نرم‌افزار جامع مدیریت کارگاه‌های خیاطی. از اندازه‌گیری تا تحویل، با شما در هر مرحله.",
      demo_btn: {
        text: "درخواست دموی رایگان",
        link: "/contact",
        new_tab: false,
        show: true
      },
      menus: [
        {
          title: "محصول",
          items: [
            {label: "امکانات نرم‌افزار", link: "/#features", new_tab: false},
            {label: "دانلود", link: "/#download", new_tab: false},
            {label: "تغییرات نسخه‌ها", link: "/changelog", new_tab: false},
            {label: "بلاگ", link: "/blog", new_tab: false},
            {label: "نقشه‌ی راه", link: "/changelog#roadmap", new_tab: false}
          ]
        },
        {
          title: "برای مشتریان",
          items: [
            {label: "ورود به پنل مدیریت", link: "#", new_tab: false},
            {label: "صفحه‌ی رهگیری سفارش", link: "#", new_tab: false},
            {label: "درخواست وبسایت اختصاصی", link: "/contact", new_tab: false},
            {label: "مرکز راهنما", link: "/support", new_tab: false},
            {label: "آموزش‌های ویدئویی", link: "#", new_tab: false}
          ]
        },
        {
          title: "شرکت",
          items: [
            {label: "درباره ما", link: "/about", new_tab: false},
            {label: "تماس با ما", link: "/contact", new_tab: false},
            {label: "بلاگ", link: "/blog", new_tab: false},
            {label: "فرصت‌های شغلی", link: "#", new_tab: false},
            {label: "نمایندگان", link: "#", new_tab: false}
          ]
        }
      ]
    };

    await pool.query("UPDATE settings SET contact_channels = $1 WHERE contact_channels IS NULL", [JSON.stringify(defaultChannels)]);
    await pool.query("UPDATE settings SET footer_settings = $1 WHERE footer_settings IS NULL", [JSON.stringify(defaultFooterSettings)]);
    await pool.query("UPDATE settings SET contact_sales_email = 'sales@megraz.com' WHERE contact_sales_email IS NULL");
  } catch (err) {
    console.error("Error setting up database tables:", err.message);
  }
}

async function seedData() {
  try {
    // 1. Seed settings
    const settingsCheck = await pool.query('SELECT 1 FROM settings WHERE id = 1');
    if (settingsCheck.rowCount === 0) {
      console.log("Seeding settings...");
      const defaultStory = 'مگراز در سال ۱۴۰۰ با هدف ساده‌سازی روند کاری کارگاه‌های خیاطی متولد شد. تیم ما متشکل از طراحان، توسعه‌دهندگان و خیاطان حرفه‌ای است که سال‌ها در این صنعت فعالیت کرده‌اند.';
      const defaultTeam = [
        { id: 't1', name: 'علی محمدی', role: 'هم‌بنیان‌گذار و مدیرعامل', bio: 'با ۱۲ سال تجربه در توسعهٔ نرم‌افزار B2B' },
        { id: 't2', name: 'سحر کریمی', role: 'هم‌بنیان‌گذار و سرپرست محصول', bio: 'طراح محصول؛ پیش از مگراز در دو استارت‌آپ پوشاک کار کرده.' },
        { id: 't3', name: 'حسین قاسمی', role: 'سرپرست تیم پشتیبانی', bio: 'سال‌ها صاحب کارگاه خیاطی در مشهد بوده.' },
        { id: 't4', name: 'مریم احمدی', role: 'نویسندهٔ ارشد محتوا', bio: 'تخصص در آموزش‌های گام‌به‌گام نرم‌افزاری' }
      ];
      const defaultValues = [
        { id: 'v1', t: 'سادگی', d: 'پیچیدگی را پشت پرده نگه می‌داریم.' },
        { id: 'v2', t: 'احترام به وقت کاربر', d: 'هر کلیک باید ارزش داشته باشد.' },
        { id: 'v3', t: 'پشتیبانی واقعی', d: 'تیکت‌های شما کمتر از ۱ ساعت پاسخ داده می‌شود.' }
      ];

      const defaultLogoSvg = `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M19 50 L31.5 14 M45 50 L32.5 14" stroke="currentColor" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="17" cy="49" r="7.5" stroke="currentColor" stroke-width="4.5" fill="none" />
  <circle cx="47" cy="49" r="7.5" stroke="currentColor" stroke-width="4.5" fill="none" />
  <path d="M25 33 L39 33" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
</svg>`;

      await pool.query(`
        INSERT INTO settings (id, brand_name, brand_tagline, brand_domain, hero_eyebrow, hero_title, hero_subtitle, hero_cta_primary, hero_cta_secondary, hero_show_hero, about_story, about_team, about_values, logo_svg, favicon_svg, about_hero_title, about_hero_desc)
        VALUES (1, 'مگراز', 'نرم‌افزار مدیریت کارگاه خیاطی', 'megraz.com', 'مگراز ۴٫۲', 'خیاطی‌ت رو با مگراز مدیریت کن.', 'نرم‌افزار کامل خیاطی روی ویندوز، اندروید و وب iOS — اندازه‌گیری، سفارش‌گیری و حسابداری. به‌علاوه یک وب‌سایت اختصاصی با نام و برند خودتان که مشتری از همان‌جا سفارش آنلاین ثبت می‌کند.', 'دانلود رایگان', 'مشاهده ویدیو', true, $1, $2, $3, $4, $4, 'ساخته‌شده برای خیاط‌ها، در کنار خیاط‌ها', 'مگراز با یک هدف ساده شروع شد: کاری کنیم که مدیریت یک کارگاه خیاطی به‌اندازه‌ی دوختن یک لباس، لذت‌بخش و دقیق باشد.')
      `, [defaultStory, JSON.stringify(defaultTeam), JSON.stringify(defaultValues), defaultLogoSvg]);
    }

    // 2. Seed features
    const featuresCheck = await pool.query('SELECT 1 FROM features');
    if (featuresCheck.rowCount === 0) {
      console.log("Seeding features...");
      const items = [
        { id: 'f1', icon: 'ruler', tag: 'اندازه‌گیری', t: 'دفتر اندازه‌های دیجیتال، با تاریخچه و عکس.', d: 'به‌جای دفترهای کاغذی و گوشه‌ی میز، تمام اندازه‌ها در پروفایل هر مشتری ذخیره می‌شوند. می‌توانید تاریخچه‌ی تغییرات را ببینید، عکس بپیوندید و حتی اعضای خانواده را به یک پروفایل اضافه کنید.', color: '#FFE8DC', bullets: ['ثبت نامحدود مشتری و اندازه', 'تاریخچه‌ی کامل تغییرات', 'پروفایل اعضای خانواده'], on: true, order: 1 },
        { id: 'f2', icon: 'shop', tag: 'فروشگاه پارچه', t: 'فروش پارچه با کسر خودکار از موجودی.', d: 'مدیریت کامل فروشگاه پارچه و اکسسوری: ثبت رنگ‌بندی، متراژ، قیمت‌های متفاوت برای مشتری و عمده. کسر خودکار از انبار، گزارش فروش روزانه و سود ناخالص هر کالا.', color: '#DCE9FF', bullets: ['کسر خودکار از انبار', 'قیمت‌گذاری مشتری و عمده', 'گزارش سود ناخالص هر کالا'], on: true, order: 2 },
        { id: 'f3', icon: 'wallet', tag: 'حسابداری', t: 'گزارش مالی بدون نیاز به دانش حسابداری.', d: 'گزارش کامل از درآمد، بدهی مشتریان، دستمزد کارکنان، فاکتورها و حساب کلی کارگاه. تنها چیزی که نیاز دارید، یک نگاه روزانه است.', color: '#FFF1C2', bullets: ['درآمد و بدهی مشتریان', 'محاسبه‌ی دستمزد کارکنان', 'صدور فاکتور حرفه‌ای'], on: true, order: 3 },
        { id: 'f4', icon: 'track', tag: 'رهگیری', t: 'صفحه‌ی رهگیری اختصاصی هر کارگاه.', d: 'به هر کارگاه یک لندینگ پیج اختصاصی می‌دهیم. مشتری با یک لینک می‌تواند مراحل سفارشش را رهگیری کند — بدون نصب اپ. شما هم مشتری بیشتری جذب می‌کنید.', color: '#DDF3E0', bullets: ['دامنه‌ی اختصاصی برای هر کارگاه', 'بدون نیاز به نصب اپ', 'پیامک خودکار با لینک رهگیری'], on: true, order: 4 },
        { id: 'f5', icon: 'sms', tag: 'پیامک خودکار', t: 'مشتری همیشه از وضعیت سفارش باخبر است.', d: 'با هر تغییر وضعیت سفارش، پیامک حرفه‌ای به مشتری ارسال می‌شود. ثبت، کارگاه، آماده، تحویل — هرکدام پیامک قابل‌سفارشی‌سازی دارند.', color: '#F0E1FF', bullets: ['متن پیامک قابل سفارشی‌سازی', 'ارسال در هر مرحله‌ی سفارش', 'گزارش تحویل پیامک'], on: true, order: 5 },
        { id: 'f6', icon: 'cloud', tag: 'ابری و چندزبانه', t: 'همه‌جا، هر زبان، روی هر دستگاه.', d: 'داده‌های شما در سرورهای ابری امن ذخیره می‌شوند. در فارسی، انگلیسی، عربی، کوردی و بلوچی قابل استفاده است — مناسب برای کارگاه‌های چندفرهنگه.', color: '#FFE0E8', bullets: ['۵ زبان: فارسی، انگلیسی، عربی، کوردی، بلوچی', 'بک‌آپ خودکار روزانه', 'دسترسی از هر دستگاه'], on: true, order: 6 }
      ];

      for (let f of items) {
        await pool.query(`
          INSERT INTO features (id, icon, tag, t, d, color, bullets, on_status, display_order)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `, [f.id, f.icon, f.tag, f.t, f.d, f.color, f.bullets, f.on, f.order]);
      }
    }

    // 3. Seed categories
    const catCheck = await pool.query('SELECT 1 FROM categories');
    if (catCheck.rowCount === 0) {
      console.log("Seeding categories...");
      const cats = [
        { id: 'c1', name: 'مدیریت کارگاه', slug: 'workshop', color: '#3D6FF5' },
        { id: 'c2', name: 'فروش و بازاریابی', slug: 'sales', color: '#0E9E5C' },
        { id: 'c3', name: 'آموزش نرم‌افزار', slug: 'tutorial', color: '#F2A93B' },
        { id: 'c4', name: 'حسابداری', slug: 'accounting', color: '#8C3DF5' }
      ];
      for (let c of cats) {
        await pool.query('INSERT INTO categories (id, name, slug, color) VALUES ($1, $2, $3, $4)', [c.id, c.name, c.slug, c.color]);
      }
    }

    // 4. Seed blog posts
    const postCheck = await pool.query('SELECT 1 FROM blog_posts');
    if (postCheck.rowCount === 0) {
      console.log("Seeding blog posts...");
      const defaultPosts = [
        {
          slug: 'digital-measurement',
          title: 'چرا دفتر اندازه‌گیری دیجیتال، کارگاه شما را متحول می‌کند؟',
          excerpt: 'دفترهای کاغذی گم می‌شوند، خط‌خطی می‌شوند و قابل جستجو نیستند. در این مقاله می‌بینیم چطور ثبت دیجیتال اندازه‌ها زمان و خطا را کم می‌کند.',
          category: 'مدیریت کارگاه',
          date: '۱۲ خرداد ۱۴۰۴',
          read: '۶ دقیقه',
          author: 'تیم مگراز',
          color: '#DCE9FF',
          featured: true,
          status: 'منتشر شده',
          views: 2840,
          body: [
            { t: 'p', v: 'هر خیاطی که سال‌ها تجربه دارد، دست‌کم یک‌بار با گم‌شدن دفتر اندازه‌ها یا ناخوانا شدن یک عدد روبه‌رو شده است. یک اشتباه کوچک در ثبت دور سینه یا قد، می‌تواند به دوباره‌دوزی یک لباس و از دست رفتن اعتماد مشتری منجر شود.' },
            { t: 'h2', v: 'مشکل دفترهای کاغذی' },
            { t: 'p', v: 'دفتر کاغذی سه ضعف اساسی دارد: قابل جستجو نیست، نسخه‌ی پشتیبان ندارد و تاریخچه‌ی تغییرات را نگه نمی‌دارد. وقتی مشتری بعد از یک سال دوباره مراجعه می‌کند، پیدا کردن اندازه‌های قبلی او زمان زیادی می‌گیرد.' },
            { t: 'ul', v: ['جستجوی سریع میان هزاران مشتری در چند ثانیه', 'نگه‌داری تاریخچه‌ی کامل تغییرات اندازه', 'امکان پیوست عکس و یادداشت به هر پروفایل'] },
            { t: 'h2', v: 'راه‌حل: ثبت دیجیتال' },
            { t: 'p', v: 'با دفتر اندازه‌گیری دیجیتال مگراز، هر اندازه در پروفایل مشتری ذخیره می‌شود و برای همیشه در دسترس است. می‌توانید اعضای یک خانواده را به یک پروفایل اضافه کنید و تغییرات اندازه را در طول زمان دنبال کنید.' },
            { t: 'quote', v: 'از وقتی اندازه‌ها را دیجیتال ثبت می‌کنم، دیگر هیچ سفارشی را به‌خاطر اشتباه در عدد دوباره ندوخته‌ام.' },
            { t: 'p', v: 'این تغییر کوچک در روند کاری، تأثیر بزرگی روی کیفیت و سرعت کار شما می‌گذارد. شروع کردن هم ساده است — کافی است اولین مشتری را ثبت کنید.' }
          ]
        },
        {
          slug: 'online-orders',
          title: 'چطور با وب‌سایت اختصاصی، سفارش آنلاین بگیرید',
          excerpt: 'مشتری امروز دوست دارد بدون تماس تلفنی سفارش بدهد. یک وب‌سایت با برند خودتان این امکان را فراهم می‌کند.',
          category: 'فروش و بازاریابی',
          date: '۸ خرداد ۱۴۰۴',
          read: '۵ دقیقه',
          author: 'تیم مگراز',
          color: '#DDF3E0',
          featured: false,
          status: 'منتشر شده',
          views: 1920,
          body: [
            { t: 'p', v: 'داشتن یک وب‌سایت اختصاصی دیگر یک امتیاز لوکس نیست؛ بلکه ابزاری ضروری برای جذب مشتری جدید است. مشتری‌ها انتظار دارند بتوانند خدمات شما را آنلاین ببینند و سفارش ثبت کنند.' },
            { t: 'h2', v: 'برند شما، دامنه‌ی شما' },
            { t: 'p', v: 'مگراز به هر کارگاه یک وب‌سایت با نام و برند خودش می‌دهد. مشتری روی همان صفحه پارچه را انتخاب می‌کند، اندازه‌ها را وارد می‌کند و سفارشش را ثبت می‌کند — بدون نیاز به نصب هیچ اپلیکیشنی.' },
            { t: 'ul', v: ['ثبت سفارش آنلاین ۲۴ ساعته', 'نمایش نمونه‌کارها و خدمات', 'صفحه‌ی رهگیری برای هر سفارش'] },
            { t: 'h2', v: 'نتیجه‌ی واقعی' },
            { t: 'p', v: 'کارگاه‌هایی که از وب‌سایت اختصاصی استفاده می‌کنند، به‌طور میانگین مشتری‌های بیشتری از فضای آنلاین جذب می‌کنند و زمان کمتری صرف هماهنگی تلفنی می‌کنند.' }
          ]
        },
        {
          slug: 'sms-automation',
          title: 'پیامک خودکار؛ کلید رضایت مشتری',
          excerpt: 'مشتری‌ای که از وضعیت سفارشش باخبر است، تماس کمتری می‌گیرد و رضایت بیشتری دارد. اتوماسیون پیامک را جدی بگیرید.',
          category: 'فروش و بازاریابی',
          date: '۲ خرداد ۱۴۰۴',
          read: '۴ دقیقه',
          author: 'سحر کریمی',
          color: '#F0E1FF',
          featured: false,
          status: 'منتشر شده',
          views: 1540,
          body: [
            { t: 'p', v: 'یکی از بزرگ‌ترین منابع تماس‌های تکراری در یک کارگاه، پرسش مشتری درباره‌ی «سفارشم آماده شد؟» است. پیامک خودکار این مشکل را از ریشه حل می‌کند.' },
            { t: 'h2', v: 'در هر مرحله، یک پیام' },
            { t: 'p', v: 'با هر تغییر وضعیت سفارش — ثبت، برش، دوخت، آماده و تحویل — یک پیامک حرفه‌ای و قابل سفارشی‌سازی برای مشتری ارسال می‌شود. مشتری همیشه می‌داند سفارشش کجای کار است.' },
            { t: 'ul', v: ['متن پیامک کاملاً قابل ویرایش', 'ارسال خودکار در هر مرحله', 'گزارش تحویل هر پیامک'] },
            { t: 'p', v: 'نتیجه؟ تماس‌های کمتر، مشتری راضی‌تر و تصویری حرفه‌ای‌تر از کارگاه شما.' }
          ]
        },
        {
          slug: 'inventory-management',
          title: 'راهنمای مدیریت موجودی پارچه به سبک حرفه‌ای‌ها',
          excerpt: 'پارچه‌ای که نمی‌دانید چقدر مانده، یا قیمتی که اشتباه حساب می‌شود، سود شما را بی‌صدا می‌خورد.',
          category: 'مدیریت کارگاه',
          date: '—',
          read: '۵ دقیقه',
          author: 'علی محمدی',
          color: '#FFE8DC',
          featured: false,
          status: 'پیش‌نویس',
          views: 0,
          body: [
            { t: 'p', v: 'موجودی پارچه یکی از مهم‌ترین دارایی‌های یک کارگاه است، اما اغلب بدون نظارت دقیق رها می‌شود. این یعنی ضرر پنهانی که به‌چشم نمی‌آید.' },
            { t: 'h2', v: 'کسر خودکار از انبار' },
            { t: 'p', v: 'با هر فروش، متراژ پارچه به‌صورت خودکار از موجودی کم می‌شود. هر زمان کالایی رو به اتمام باشد، هشدار دریافت می‌کنید تا به‌موقع سفارش دهید.' },
            { t: 'ul', v: ['ثبت رنگ‌بندی و متراژ هر پارچه', 'قیمت‌گذاری متفاوت برای مشتری و عمده', 'گزارش سود ناخالص هر کالا'] },
            { t: 'p', v: 'وقتی بدانید هر متر پارچه چقدر سود می‌دهد، تصمیم‌های بهتری برای خرید و قیمت‌گذاری می‌گیرید.' }
          ]
        },
        {
          slug: 'accounting-basics',
          title: 'حسابداری ساده برای خیاط‌های تک‌نفره',
          excerpt: 'لازم نیست حسابدار باشید تا بدانید کارگاه‌تان سود می‌دهد یا نه. با گزارش‌های ساده، تصویر مالی روشنی داشته باشید.',
          category: 'حسابداری',
          date: '۲۸ اردیبهشت ۱۴۰۴',
          read: '۷ دقیقه',
          author: 'تیم مگراز',
          color: '#FFF1C2',
          featured: false,
          status: 'منتشر شده',
          views: 980,
          body: [
            { t: 'p', v: 'بسیاری از خیاط‌ها از حسابداری می‌ترسند، چون آن را پیچیده و تخصصی می‌دانند. اما مدیریت مالی یک کارگاه خیاطی نباید پیچیده باشد.' },
            { t: 'h2', v: 'سه عددی که باید بدانید' },
            { t: 'p', v: 'درآمد، هزینه و بدهی مشتریان — همین سه عدد، تصویر سلامت مالی کارگاه شما را نشان می‌دهند. مگراز این سه را به‌صورت روزانه و خودکار محاسبه می‌کند.' },
            { t: 'ul', v: ['گزارش درآمد و هزینه‌ی روزانه', 'پیگیری بدهی هر مشتری', 'محاسبه‌ی دستمزد کارکنان'] },
            { t: 'quote', v: 'برای اولین بار دقیقاً می‌دانم هر ماه چقدر سود کرده‌ام، بدون اینکه چیزی از حسابداری بدانم.' },
            { t: 'p', v: 'یک نگاه روزانه به داشبورد مالی، کافی است تا همیشه از وضعیت کارگاه‌تان مطمئن باشید.' }
          ]
        },
        {
          slug: 'getting-started',
          title: 'آموزش گام‌به‌گام: ثبت اولین سفارش',
          excerpt: 'شروع کار با مگراز ساده است. در ۵ دقیقه نحوه تعریف اولین مشتری و ثبت اندازه و سفارش را یاد بگیرید.',
          category: 'آموزش نرم‌افزار',
          date: '۲۲ اردیبهشت ۱۴۰۴',
          read: '۸ دقیقه',
          author: 'تیم مگراز',
          color: '#DCE9FF',
          featured: false,
          status: 'منتشر شده',
          views: 3120,
          body: [
            { t: 'p', v: 'ثبت اولین سفارش در مگراز فقط چند دقیقه زمان می‌برد. در این راهنما، مراحل ثبت اطلاعات یک مشتری جدید، اندازه‌گیری و تحویل سفارش را با هم مرور می‌کنیم.' }
          ]
        }
      ];

      for (let post of defaultPosts) {
        await pool.query(`
          INSERT INTO blog_posts (slug, title, excerpt, category, date_text, read_time, author, color, featured, status, views, body)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        `, [post.slug, post.title, post.excerpt, post.category, post.date, post.read, post.author, post.color, post.featured, post.status, post.views, JSON.stringify(post.body)]);
      }
    }

    // 5. Seed changelog
    const changelogCheck = await pool.query('SELECT 1 FROM changelog');
    if (changelogCheck.rowCount === 0) {
      console.log("Seeding changelog...");
      const versions = [
        { v: '۴٫۲٫۱', latest: true, title: 'بهبودهای سرعت و پایداری', items: [
          { t: 'feature', x: 'افزودن چند عکس به اندازه‌گیری هر مشتری' },
          { t: 'improvement', x: 'سرعت بارگذاری لیست سفارش‌ها ۴۰٪ افزایش یافت' },
          { t: 'fix', x: 'رفع مشکل ارسال پیامک به شماره‌های با کد اپراتور جدید' }
        ]},
        { v: '۴٫۲٫۰', latest: false, title: 'گزارش‌های مالی و قالب سفارش', items: [
          { t: 'feature', x: 'گزارش سود ناخالص برای هر کالا در فروشگاه پارچه' },
          { t: 'feature', x: 'تعریف مدل سفارش با تصویر مرجع و یادداشت' },
          { t: 'fix', x: 'رفع خطای محاسبه‌ی مالیات در فاکتورهای چندردیفی' }
        ]},
        { v: '۴٫۱٫۵', latest: false, title: 'تجربه‌ی کاربری اندروید', items: [
          { t: 'improvement', x: 'بهبود کلی تجربه‌ی کاربری در نسخه‌ی اندروید' },
          { t: 'improvement', x: 'کیبورد عددی فارسی در فرم اندازه‌گیری' }
        ]}
      ];
      for (let ver of versions) {
        await pool.query(`
          INSERT INTO changelog (version, latest, title, items)
          VALUES ($1, $2, $3, $4)
        `, [ver.v, ver.latest, ver.title, JSON.stringify(ver.items)]);
      }
    }

    // 6. Seed downloads
    const dlCheck = await pool.query('SELECT 1 FROM downloads');
    if (dlCheck.rowCount === 0) {
      console.log("Seeding downloads...");
      const dls = [
        { id: 'd1', name: 'اندروید (APK مستقیم)', platform: 'andro', version: '۴٫۲٫۱', size: '۲۴ مگابایت', source: 'دانلود مستقیم', count: 12840, on: true },
        { id: 'd2', name: 'اندروید — کافه‌بازار',   platform: 'andro', version: '۴٫۲٫۱', size: '۲۴ مگابایت', source: 'cafebazaar.ir', count: 8412,  on: true },
        { id: 'd3', name: 'اندروید — گوگل پلی',     platform: 'andro', version: '—',     size: '—',          source: 'play.google.com', count: 0, on: false },
        { id: 'd4', name: 'ویندوز (Setup)',         platform: 'win',   version: '۴٫۲٫۰', size: '۸۶ مگابایت', source: 'دانلود مستقیم', count: 5230,  on: true },
        { id: 'd5', name: 'رابط پرینتر حرارتی',     platform: 'win',   version: '۱٫۸٫۳', size: '۱۲ مگابایت', source: 'دانلود مستقیم', count: 1920,  on: true },
        { id: 'd6', name: 'iOS (نسخه وب)',          platform: 'apple', version: 'وب اپ', size: '—',          source: 'app.megraz.com',count: 920,   on: true }
      ];
      for (let dl of dls) {
        await pool.query(`
          INSERT INTO downloads (id, name, platform, version, size, source, count, on_status)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        `, [dl.id, dl.name, dl.platform, dl.version, dl.size, dl.source, dl.count, dl.on]);
      }
    }

    // 7. Seed languages
    const langCheck = await pool.query('SELECT 1 FROM languages');
    if (langCheck.rowCount === 0) {
      console.log("Seeding languages...");
      const langs = [
        { code: 'fa', name: 'فارسی',  rtl: true,  progress: 100, flag: '🇮🇷', primary: true },
        { code: 'en', name: 'English', rtl: false, progress: 96,  flag: '🇬🇧', primary: false },
        { code: 'ar', name: 'العربية', rtl: true,  progress: 88,  flag: '🇸🇦', primary: false },
        { code: 'ku', name: 'کوردی',   rtl: true,  progress: 74,  flag: '🇮🇶', primary: false },
        { code: 'bal',name: 'بلوچی',   rtl: true,  progress: 41,  flag: '🏳️', primary: false }
      ];
      for (let l of langs) {
        await pool.query(`
          INSERT INTO languages (code, name, rtl, progress, flag, is_primary)
          VALUES ($1, $2, $3, $4, $5, $6)
        `, [l.code, l.name, l.rtl, l.progress, l.flag, l.primary]);
      }
    }

    // 8. Seed FAQs
    const faqCheck = await pool.query('SELECT 1 FROM faqs');
    if (faqCheck.rowCount === 0) {
      console.log("Seeding FAQs...");
      const faqs = [
        { q: 'مگراز روی چه دستگاه‌هایی نصب می‌شود؟', a: 'مگراز روی اندروید، ویندوز و iOS (نسخه وب) قابل استفاده است. اطلاعات بین دستگاه‌ها همگام‌سازی می‌شوند.', order: 1 },
        { q: 'آیا برای استفاده به اینترنت نیاز دارم؟', a: 'خیر. مگراز آفلاین کار می‌کند و وقتی به اینترنت متصل شدید، تغییرات به‌صورت خودکار همگام می‌شوند.', order: 2 },
        { q: 'برای چند کاربر می‌توانم نصب کنم؟', a: 'پلن پایه یک کاربر، پلن کارگاه تا سه کاربر و پلن سازمانی نامحدود است.', order: 3 },
        { q: 'چطور از داده‌هایم پشتیبان می‌گیرم؟', a: 'پشتیبان‌گیری ابری به‌صورت خودکار شبانه انجام می‌شود. می‌توانید نسخه‌ی محلی هم بسازید.', order: 4 }
      ];
      for (let f of faqs) {
        await pool.query('INSERT INTO faqs (q, a, display_order) VALUES ($1, $2, $3)', [f.q, f.a, f.order]);
      }
    }

    // 9. Seed tickets
    const ticketCheck = await pool.query('SELECT 1 FROM tickets');
    if (ticketCheck.rowCount === 0) {
      console.log("Seeding tickets...");
      const tickets = [
        { id: '#۱۲۴۰۸', subject: 'مشکل در ارسال پیامک گروهی', user: 'فرشید رحیمی', status: 'باز',     priority: 'بالا',     ago: '۱۲ دقیقه پیش', messages: [
          { sender_name: 'فرشید رحیمی', sender_role: 'user', message: 'سلام من می‌خوام پیامک گروهی ارسال کنم ولی خطای ارسال میده. لطفاً بررسی کنید.' },
          { sender_name: 'حسین قاسمی', sender_role: 'admin', message: 'سلام وقت بخیر، پیامک‌های شما با چه متنی فرستاده می‌شه؟ آیا از قالب تایید شده استفاده می‌کنید؟' },
          { sender_name: 'فرشید رحیمی', sender_role: 'user', message: 'بله متن عادی هست. بدون لینک و کلمه نامناسب.' }
        ] },
        { id: '#۱۲۴۰۷', subject: 'وارد کردن لیست مشتریان از اکسل', user: 'مریم احمدی', status: 'در حال بررسی', priority: 'متوسط', ago: '۴۲ دقیقه پیش', messages: [
          { sender_name: 'مریم احمدی', sender_role: 'user', message: 'چطوری می‌تونم لیست مشتری‌هام رو از فایل اکسل به سیستم ایمپورت کنم؟' }
        ] },
        { id: '#۱۲۴۰۶', subject: 'فاکتور چاپی روی پرینتر حرارتی', user: 'حسین قاسمی', status: 'پاسخ داده شد', priority: 'پایین',  ago: '۲ ساعت پیش', messages: [
          { sender_name: 'حسین قاسمی', sender_role: 'user', message: 'چاپ فاکتور روی فیش‌پرینتر حرارتی ۸۰ میلی‌متری تنظیم نیست و حاشیه‌هاش به هم می‌ریزه.' },
          { sender_name: 'علی محمدی', sender_role: 'admin', message: 'سلام آقای قاسمی، لطفاً در بخش تنظیمات چاپگر، عرض کاغذ رو روی ۸۰mm قرار بدید و مجدد تست کنید.' }
        ] },
        { id: '#۱۲۴۰۵', subject: 'تمدید اشتراک سالانه', user: 'سحر کریمی', status: 'بسته شده', priority: 'پایین', ago: '۵ ساعت پیش', messages: [
          { sender_name: 'سحر کریمی', sender_role: 'user', message: 'چجوری می‌تونم اشتراک سالانه‌ام رو تمدید کنم؟ فاکتور برام ارسال نشده.' },
          { sender_name: 'حسین قاسمی', sender_role: 'admin', message: 'سلام خانم کریمی عزیز، فاکتور تمدید برای شما ایمیل شد. از بخش فاکتورها هم می‌تونید پرداختش کنید.' },
          { sender_name: 'سحر کریمی', sender_role: 'user', message: 'ممنون پرداخت شد و اشتراک فعال شد.' }
        ] },
        { id: '#۱۲۴۰۴', subject: 'پیشنهاد: افزودن قالب لباس کوردی', user: 'هاوار محمدی', status: 'باز', priority: 'متوسط', ago: '۸ ساعت پیش', messages: [
          { sender_name: 'هاوار محمدی', sender_role: 'user', message: 'سلام، لطفاً قالب‌های اندازه‌گیری مخصوص لباس‌های کوردی مردانه و زنانه رو هم به بخش اندازه‌گیری اضافه کنید.' }
        ] },
        { id: '#۱۲۴۰۳', subject: 'مشکل ورود به حساب پس از تغییر رمز', user: 'علی محمدی', status: 'در حال بررسی', priority: 'بالا', ago: '۹ ساعت پیش', messages: [
          { sender_name: 'علی محمدی', sender_role: 'user', message: 'من بعد از اینکه رمز عبورم رو تغییر دادم، دیگه با رمز جدید نمی‌تونم وارد اپلیکیشن بشم.' }
        ] }
      ];
      for (let t of tickets) {
        await pool.query(`
          INSERT INTO tickets (id, subject, username, status, priority, ago)
          VALUES ($1, $2, $3, $4, $5, $6)
        `, [t.id, t.subject, t.user, t.status, t.priority, t.ago]);
        
        if (t.messages) {
          for (let m of t.messages) {
            await pool.query(`
              INSERT INTO ticket_messages (ticket_id, sender_name, sender_role, message)
              VALUES ($1, $2, $3, $4)
            `, [t.id, m.sender_name, m.sender_role, m.message]);
          }
        }
      }
    }

    // 10. Seed contact messages
    const msgCheck = await pool.query('SELECT 1 FROM messages');
    if (msgCheck.rowCount === 0) {
      console.log("Seeding messages...");
      const messages = [
        { id: 'm1', name: 'ناصر آقاپور', email: 'naseragh@example.com', phone: '۰۹۱۲۱۲۳۴۵۶۷', subject: 'درخواست نمایندگی در تبریز', preview: 'سلام، یک فروشگاه پارچه‌فروشی در تبریز دارم و علاقه‌مند به نمایندگی…', ago: '۱۸ دقیقه پیش', unread: true },
        { id: 'm2', name: 'الهام صادقی', email: 'elham.s@example.com', phone: '۰۹۳۵۸۸۸۷۷۶۶', subject: 'استعلام قیمت پلن سازمانی', preview: 'برای یک کارگاه با ۸ کارمند به اطلاعات پلن نیاز دارم.', ago: '۱ ساعت پیش', unread: true },
        { id: 'm3', name: 'سعید حسینی', email: 'saeid@example.com', phone: '۰۹۱۸۲۲۲۲۲۲۲', subject: 'همکاری با تیم محتوا',  preview: 'به‌عنوان یک خیاط ۱۲ سال سابقه‌ی نوشتن مقاله‌ی آموزشی دارم.', ago: '۳ ساعت پیش', unread: false },
        { id: 'm4', name: 'فرزانه مرادی', email: 'farzaneh@example.com', phone: '۰۹۱۰۹۹۸۸۷۷۶', subject: 'باگ در صفحه دانلود اندروید', preview: 'وقتی روی دکمه‌ی دانلود کلیک می‌کنم، خطای ۴۰۴ می‌گیرم.', ago: '۶ ساعت پیش', unread: false },
        { id: 'm5', name: 'پویا اسدی',   email: 'pooya@example.com', phone: '۰۹۳۹۱۱۱۲۲۳۳', subject: 'تشکر از تیم پشتیبانی',  preview: 'فقط می‌خواستم بگم پشتیبانی شما حرف نداره. مرسی.', ago: '۱ روز پیش', unread: false }
      ];
      for (let m of messages) {
        await pool.query(`
          INSERT INTO messages (name, email, phone, subject, preview, unread, ago)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
        `, [m.name, m.email, m.phone, m.subject, m.preview, m.unread, m.ago]);
      }
    }

    // 11. Seed users
    const userCheck = await pool.query('SELECT 1 FROM users');
    if (userCheck.rowCount === 0) {
      console.log("Seeding users...");
      const users = [
        { id: 'u1', name: 'علی محمدی', email: 'ali@megraz.com', role: 'صاحب امتیاز', last: 'همین الان آنلاین', color: '#3D6FF5' },
        { id: 'u2', name: 'سحر کریمی', email: 'sahar@megraz.com', role: 'سردبیر محتوا', last: '۲ ساعت پیش', color: '#0E9E5C' },
        { id: 'u3', name: 'حسین قاسمی', email: 'hossein@megraz.com', role: 'پشتیبانی', last: '۴۲ دقیقه پیش', color: '#F2A93B' },
        { id: 'u4', name: 'مریم احمدی', email: 'maryam@megraz.com', role: 'نویسنده', last: 'دیروز', color: '#8C3DF5' }
      ];
      for (let u of users) {
        await pool.query(`
          INSERT INTO users (id, name, email, role, last_active, color)
          VALUES ($1, $2, $3, $4, $5, $6)
        `, [u.id, u.name, u.email, u.role, u.last, u.color]);
      }
    }

    // 12. Seed media (Clean up demo/mock files to keep only real uploaded files)
    await pool.query("DELETE FROM media WHERE id IN ('i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7', 'i8')");

    // 13. Seed tools
    const toolsCheck = await pool.query('SELECT 1 FROM tools');
    if (toolsCheck.rowCount === 0) {
      console.log("Seeding tools...");
      const defaultTools = [
        { id: 't1', icon: 'ruler', title: 'دفتر ثبت اندازه‌ها', order: 1 },
        { id: 't2', icon: 'shop', title: 'مدیریت فروش و موجودی', order: 2 },
        { id: 't3', icon: 'users', title: 'ردیابی کارکرد کارکنان', order: 3 },
        { id: 't4', icon: 'archive', title: 'بایگانی هوشمند سفارش', order: 4 },
        { id: 't5', icon: 'tag', title: 'تگ‌گذاری حرفه‌ای سفارش', order: 5 },
        { id: 't6', icon: 'barcode', title: 'پردازش گروهی با بارکد', order: 6 },
        { id: 't7', icon: 'history', title: 'تاریخچه اندازه‌گیری', order: 7 },
        { id: 't8', icon: 'track', title: 'رهگیری مراحل سفارش', order: 8 },
        { id: 't9', icon: 'sms', title: 'ارسال پیامک خودکار', order: 9 },
        { id: 't10', icon: 'report', title: 'گزارش حسابداری مالی', order: 10 },
        { id: 't11', icon: 'calendar', title: 'مدیریت تاریخ تحویل', order: 11 },
        { id: 't12', icon: 'users', title: 'پروفایل اعضای خانواده', order: 12 },
        { id: 't13', icon: 'camera', title: 'ثبت عکس و یادداشت', order: 13 },
        { id: 't14', icon: 'invoice', title: 'گزارش‌گیری فروش کامل', order: 14 },
        { id: 't15', icon: 'handshake', title: 'تسویه حساب و تحویل', order: 15 },
        { id: 't16', icon: 'design', title: 'تعریف مدل سفارش', order: 16 }
      ];
      for (let t of defaultTools) {
        await pool.query(`
          INSERT INTO tools (id, icon, title, on_status, display_order)
          VALUES ($1, $2, $3, true, $4)
        `, [t.id, t.icon, t.title, t.order]);
      }
    }

    // 14. Seed customers
    const custCheck = await pool.query('SELECT 1 FROM customers');
    if (custCheck.rowCount === 0) {
      console.log("Seeding customers...");
      const defaultCustomers = [
        { id: 'cust1', n: 'مزون آرا', d: 'aram.megraz.com', city: 'تهران', c: '#FFE8DC', t: 'لباس‌های مجلسی', orders: 1245, order: 1 },
        { id: 'cust2', n: 'خیاطی مجد', d: 'majd.megraz.com', city: 'سنندج', c: '#DCE9FF', t: 'لباس کوردی', orders: 820, order: 2 },
        { id: 'cust3', n: 'پوشاک کاسپین', d: 'caspian.megraz.com', city: 'رشت', c: '#DDF3E0', t: 'تخصص پارچه', orders: 2105, order: 3 },
        { id: 'cust4', n: 'مزون بانو', d: 'banu.megraz.com', city: 'مشهد', c: '#FFF1C2', t: 'مانتو و شومیز', orders: 950, order: 4 },
        { id: 'cust5', n: 'خانه دوخت گلستان', d: 'golestan.megraz.com', city: 'گرگان', c: '#F0E1FF', t: 'لباس ترکمن', orders: 612, order: 5 },
        { id: 'cust6', n: 'کارگاه نخ و قیچی', d: 'nakh.megraz.com', city: 'زاهدان', c: '#FFE0E8', t: 'لباس بلوچی', orders: 480, order: 6 }
      ];
      for (let cust of defaultCustomers) {
        await pool.query(`
          INSERT INTO customers (id, n, d, city, c, t, orders, on_status, display_order)
          VALUES ($1, $2, $3, $4, $5, $6, $7, true, $8)
        `, [cust.id, cust.n, cust.d, cust.city, cust.c, cust.t, cust.orders, cust.order]);
      }
    }

    console.log("Database seeding completed.");
  } catch (err) {
    console.error("Error seeding data:", err.message);
  }
}

module.exports = {
  initDB,
  getPool: () => pool
};
