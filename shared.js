// Shared atoms across the three landing variations
// Logo marks, screenshot frames, language pill, download bar, scissor SVG accents.

const BRAND = {
  blue: '#3D6FF5',
  blueDeep: '#2D4FD9',
  blueSoft: '#EEF2FE',
  blueTint: '#F5F7FF',
  ink: '#0B1020',
  ink2: '#2A2F45',
  muted: '#6B7191',
  line: '#E6E8EF',
  paper: '#FFFFFF',
  cream: '#FBF8F2'
};

// === LOGO MARK (inline SVG so it scales and re-colors cleanly) ============
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    .custom-svg-logo svg {
      width: 100% !important;
      height: 100% !important;
      max-width: 100%;
      max-height: 100%;
    }
  `;
  document.head.appendChild(style);
}
const LogoMark = ({
  size = 28,
  color = BRAND.blue
}) => {
  const logo = window.SEED && window.SEED.brand && window.SEED.brand.logo_svg;
  if (logo) {
    if (logo.trim().startsWith('<svg')) {
      return /*#__PURE__*/React.createElement("div", {
        className: "custom-svg-logo",
        style: {
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color
        },
        dangerouslySetInnerHTML: {
          __html: logo
        }
      });
    } else {
      return /*#__PURE__*/React.createElement("img", {
        src: logo,
        alt: "Logo",
        style: {
          width: size,
          height: size,
          objectFit: 'contain',
          display: 'block'
        }
      });
    }
  }
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 50 L31.5 14 M45 50 L32.5 14",
    stroke: color,
    strokeWidth: "7.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17",
    cy: "49",
    r: "7.5",
    stroke: color,
    strokeWidth: "4.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "47",
    cy: "49",
    r: "7.5",
    stroke: color,
    strokeWidth: "4.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 33 L39 33",
    stroke: color,
    strokeWidth: "4",
    strokeLinecap: "round"
  }));
};
const Wordmark = ({
  size = 22,
  color = BRAND.ink
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10
  }
}, /*#__PURE__*/React.createElement(LogoMark, {
  size: size + 6,
  color: BRAND.blue
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontWeight: 800,
    fontSize: size,
    color,
    letterSpacing: '-0.02em',
    fontFamily: '"Estedad", "Vazirmatn", system-ui, sans-serif'
  }
}, "مگراز"));

// === LANGUAGE & TRANSLATION SYSTEM =========================================

const LANGS_STATIC = [{
  code: 'fa',
  label: 'فارسی',
  flag: '🇮🇷',
  rtl: true
}, {
  code: 'en',
  label: 'English',
  flag: '🇬🇧',
  rtl: false
}, {
  code: 'ar',
  label: 'العربية',
  flag: '🇸🇦',
  rtl: true
}, {
  code: 'ku',
  label: 'کوردی',
  flag: '🇮🇶',
  rtl: true
}, {
  code: 'bal',
  label: 'بلوچی',
  flag: '🏳️',
  rtl: true
}];

// ── Inline translations (used as primary source before API) ──────────────────
const TRANSLATIONS = {
  // Navigation
  'nav.features': {
    fa: 'امکانات',
    en: 'Features',
    ar: 'الميزات',
    ku: 'تایبەتمەندیەکان',
    bal: 'امکانات'
  },
  'nav.blog': {
    fa: 'بلاگ',
    en: 'Blog',
    ar: 'المدونة',
    ku: 'بلۆگ',
    bal: 'بلاگ'
  },
  'nav.about': {
    fa: 'درباره ما',
    en: 'About',
    ar: 'عنّا',
    ku: 'دەربارەی ئێمە',
    bal: 'درباره ئمه'
  },
  'nav.support': {
    fa: 'پشتیبانی',
    en: 'Support',
    ar: 'الدعم',
    ku: 'پاڵپشتی',
    bal: 'پشتیبانی'
  },
  'nav.contact': {
    fa: 'تماس با ما',
    en: 'Contact',
    ar: 'اتصل بنا',
    ku: 'پەیوەندی',
    bal: 'تماس'
  },
  // Header
  'header.login': {
    fa: 'ورود به پنل',
    en: 'Sign In',
    ar: 'تسجيل الدخول',
    ku: 'چوونەژووری پانێل',
    bal: 'ورود پنل'
  },
  'header.download': {
    fa: 'دانلود رایگان',
    en: 'Free Download',
    ar: 'تحميل مجاني',
    ku: 'داونلۆدی خۆڕایی',
    bal: 'دانلود ئازاد'
  },
  'header.download_short': {
    fa: 'دانلود',
    en: 'Download',
    ar: 'تحميل',
    ku: 'داونلۆد',
    bal: 'دانلود'
  },
  // Footer
  'footer.contact': {
    fa: 'تماس با ما',
    en: 'Contact Us',
    ar: 'اتصل بنا',
    ku: 'پەیوەندیمان',
    bal: 'تماس'
  },
  // About page
  'about.eyebrow': {
    fa: 'درباره مگراز',
    en: 'About Megraz',
    ar: 'عن مجراز',
    ku: 'دەربارەی مەگراز',
    bal: 'درباره مگراز'
  },
  'about.hero.title': {
    fa: 'ساخته‌شده برای خیاط‌ها، در کنار خیاط‌ها',
    en: 'Built for Tailors, by Tailors',
    ar: 'مصنوع للخياطين، بجانب الخياطين',
    ku: 'دروستکراوە بۆ خیاتان، لەگەڵ خیاتان',
    bal: 'ساخته شده برای خیاطان'
  },
  'about.hero.desc': {
    fa: 'مگراز با یک هدف ساده شروع شد: کاری کنیم که مدیریت یک کارگاه خیاطی به‌اندازه‌ی دوختن یک لباس، لذت‌بخش و دقیق باشد.',
    en: 'Megraz started with one simple goal: make managing a tailor shop as enjoyable and precise as sewing a garment.',
    ar: 'بدأت مجراز بهدف بسيط: جعل إدارة ورشة الخياطة ممتعة ودقيقة مثل خياطة ثوب.',
    ku: 'مەگراز بە ئامانجێکی سادە دەستی پێکرد: کارمانکرد کە بەڕێوەبردنی کارگەی خیاتی خۆشی و تەقلیدی بێت.',
    bal: 'مگراز با یک هدف ساده شروع کرد: مدیریت کارگاه خیاطی را جذاب و دقیق کنیم.'
  },
  'about.story.eyebrow': {
    fa: 'داستان ما',
    en: 'Our Story',
    ar: 'قصتنا',
    ku: 'چیرۆکەمان',
    bal: 'قیصه ئمه'
  },
  'about.story.heading': {
    fa: 'از یک دفتر کاغذی تا یک پلتفرم کامل',
    en: 'From a Paper Notebook to a Full Platform',
    ar: 'من دفتر ورقي إلى منصة كاملة',
    ku: 'لە دەفتەری کاغەزی بۆ پلاتفۆرمێکی تەواو',
    bal: 'از دفتر کاغذی تا پلتفرم کامل'
  },
  'about.values.heading': {
    fa: 'ارزش‌های ما',
    en: 'Our Values',
    ar: 'قيمنا',
    ku: 'بەهاکانمان',
    bal: 'قدر و ارزشان ئمه'
  },
  'about.team.heading': {
    fa: 'تیم مگراز',
    en: 'Megraz Team',
    ar: 'فريق مجراز',
    ku: 'تیمی مەگراز',
    bal: 'تیم مگراز'
  },
  // Contact page
  'contact.eyebrow': {
    fa: 'تماس با ما',
    en: 'Contact Us',
    ar: 'اتصل بنا',
    ku: 'پەیوەندیمان پێوە بکەن',
    bal: 'تماس'
  },
  'contact.hero.title': {
    fa: 'هر سوالی دارید، ما اینجاییم',
    en: "We're Here for Every Question",
    ar: 'نحن هنا لكل سؤال',
    ku: 'ئێمە بۆ هەموو پرسیارێک ئێرەین',
    bal: 'هر سوالی هست ئمه ئیجائیم'
  },
  'contact.hero.subtitle': {
    fa: 'چه برای مشاوره‌ی خرید، چه درخواست وب‌سایت اختصاصی یا هر پرسش دیگری — تیم ما آماده‌ی پاسخ‌گویی است.',
    en: 'Whether for purchase advice, a custom website, or any other inquiry — our team is ready to respond.',
    ar: 'سواء للاستشارة أو طلب موقع خاص أو أي استفسار — فريقنا مستعد للرد.',
    ku: 'جا ئەوەی بۆ ئاشنایی کڕین بیت، مەلبەندی تایبەت، یان هەر پرسیارێکی دیکە — تیمەکەمان ئامادەی وەڵامدانەوەیە.',
    bal: 'چه برای مشاوره چه وبسایت — تیم ئمه آماده جواب دادنه.'
  },
  'contact.phone': {
    fa: 'تلفن پشتیبانی',
    en: 'Support Phone',
    ar: 'هاتف الدعم',
    ku: 'تەلەفۆنی پاڵپشتی',
    bal: 'تلفن پشتیبانی'
  },
  'contact.email.label': {
    fa: 'ایمیل',
    en: 'Email',
    ar: 'البريد الإلكتروني',
    ku: 'ئیمەیل',
    bal: 'ایمیل'
  },
  'contact.whatsapp.label': {
    fa: 'واتساپ',
    en: 'WhatsApp',
    ar: 'واتساب',
    ku: 'واتساپ',
    bal: 'واتساپ'
  },
  'contact.address.label': {
    fa: 'آدرس دفتر',
    en: 'Office Address',
    ar: 'عنوان المكتب',
    ku: 'ناونیشانی ئۆفیس',
    bal: 'آدرس دفتر'
  },
  'contact.social.heading': {
    fa: 'شبکه‌های اجتماعی',
    en: 'Social Media',
    ar: 'وسائل التواصل',
    ku: 'تۆڕە کۆمەڵایەتیەکان',
    bal: 'شبکه‌های اجتماعی'
  },
  'contact.form.title': {
    fa: 'ارسال پیام',
    en: 'Send a Message',
    ar: 'إرسال رسالة',
    ku: 'نامە بنێرە',
    bal: 'پیام نزول بکش'
  },
  'contact.form.name': {
    fa: 'نام و نام خانوادگی',
    en: 'Full Name',
    ar: 'الاسم الكامل',
    ku: 'ناوی تەواو',
    bal: 'نام و سرنام'
  },
  'contact.form.email': {
    fa: 'ایمیل',
    en: 'Email',
    ar: 'البريد الإلكتروني',
    ku: 'ئیمەیل',
    bal: 'ایمیل'
  },
  'contact.form.message': {
    fa: 'پیام شما',
    en: 'Your Message',
    ar: 'رسالتك',
    ku: 'نامەکەت',
    bal: 'پیام ئیتا'
  },
  'contact.form.submit': {
    fa: 'ارسال پیام',
    en: 'Send Message',
    ar: 'إرسال',
    ku: 'بنێرە',
    bal: 'نزول بکش'
  },
  'contact.success': {
    fa: 'پیام شما ارسال شد! به زودی پاسخ می‌دهیم.',
    en: 'Message sent! We will respond soon.',
    ar: 'تم إرسال رسالتك! سنرد قريبًا.',
    ku: 'نامەکەت نێردرا! بە زووی وەڵامت دەدەینەوە.',
    bal: 'پیامت نزول بیت! بزوت جواب دیم.'
  },
  // Support page
  'support.eyebrow': {
    fa: 'مرکز پشتیبانی',
    en: 'Support Center',
    ar: 'مركز الدعم',
    ku: 'مەرکەزی پاڵپشتی',
    bal: 'مرکز پشتیبانی'
  },
  'support.hero.title': {
    fa: 'چطور می‌توانیم کمک‌تان کنیم؟',
    en: 'How Can We Help?',
    ar: 'كيف يمكننا مساعدتك؟',
    ku: 'چۆن دەتوانین یارمەتیت بدەین؟',
    bal: 'چطور می‌تانیم کمکت کنیم؟'
  },
  'support.search.placeholder': {
    fa: 'جستجو در راهنما...',
    en: 'Search docs...',
    ar: 'البحث...',
    ku: 'گەڕان لە ڕێنماییەکاندا...',
    bal: 'جستجو...'
  },
  'support.search.btn': {
    fa: 'جستجو',
    en: 'Search',
    ar: 'بحث',
    ku: 'گەڕان',
    bal: 'جستجو'
  },
  'support.cats.heading': {
    fa: 'دسته‌بندی‌ها',
    en: 'Categories',
    ar: 'التصنيفات',
    ku: 'پۆلەکان',
    bal: 'گروه‌بندی‌ها'
  },
  'support.faq.heading': {
    fa: 'سوالات متداول',
    en: 'Frequently Asked Questions',
    ar: 'الأسئلة الشائعة',
    ku: 'پرسیارە باوەکان',
    bal: 'سوالات متداول'
  },
  'support.contact.heading': {
    fa: 'راه‌های ارتباطی',
    en: 'Contact Methods',
    ar: 'طرق التواصل',
    ku: 'ڕێگاکانی پەیوەندی',
    bal: 'راه‌های ارتباطی'
  },
  'support.notfound': {
    fa: 'مقاله‌ای پیدا نشد.',
    en: 'No articles found.',
    ar: 'لا توجد مقالات.',
    ku: 'هیچ وتارێک نەدۆزرایەوە.',
    bal: 'مقاله پیدا نشت.'
  },
  // Blog page
  'blog.eyebrow': {
    fa: 'بلاگ مگراز',
    en: 'Megraz Blog',
    ar: 'مدونة مجراز',
    ku: 'بلۆگی مەگراز',
    bal: 'بلاگ مگراز'
  },
  'blog.hero.title': {
    fa: 'مقاله‌ها و راهنماها برای رشد کارگاه شما',
    en: 'Articles & Guides for Your Workshop Growth',
    ar: 'مقالات وأدلة لنمو ورشتك',
    ku: 'وتارەکان و ڕێنماییەکان بۆ گەشەپێدانی کارگەکەت',
    bal: 'مقالات و راهنماها برای رشد کارگاه'
  },
  'blog.hero.subtitle': {
    fa: 'هر هفته نکته‌های کاربردی درباره‌ی مدیریت، فروش و حسابداری کارگاه خیاطی منتشر می‌کنیم.',
    en: 'Every week we publish practical tips on managing, selling, and accounting for tailor workshops.',
    ar: 'كل أسبوع ننشر نصائح عملية حول إدارة وبيع ومحاسبة ورش الخياطة.',
    ku: 'هەفتەیەک یەک تێبینیی کاریگەری دەبڵاوکەینەوە دەربارەی بەڕێوەبردن، فرۆشتن و ژمێریاری کارگەی خیاتی.',
    bal: 'هر هفته نکات کاربردی درباره مدیریت و حسابداری کارگاه خیاطی منتشر می‌کنیم.'
  },
  'blog.filter.all': {
    fa: 'همه',
    en: 'All',
    ar: 'الكل',
    ku: 'هەمووی',
    bal: 'همه'
  },
  // Blog teaser section (landing page)
  'blog.teaser.label': {
    fa: 'بلاگ مگراز',
    en: 'Megraz Blog',
    ar: 'مدونة مجراز',
    ku: 'بلۆگی مەگراز',
    bal: 'بلاگ مگراز'
  },
  'blog.teaser.heading': {
    fa: 'راهنماهایی برای رشد کارگاه شما',
    en: 'Guides for Growing Your Workshop',
    ar: 'أدلة لتنمية ورشتك',
    ku: 'ڕێنماییەکان بۆ گەشەی کارگەکەت',
    bal: 'راهنماها برای رشد کارگاه شما'
  },
  'blog.teaser.sub': {
    fa: 'نکته‌های کاربردی درباره‌ی مدیریت، فروش و حسابداری کارگاه خیاطی.',
    en: 'Practical tips on workshop management, sales, and accounting.',
    ar: 'نصائح عملية حول إدارة الورشة والمبيعات والمحاسبة.',
    ku: 'تێبینیی کاریگەری دەربارەی بەڕێوەبردن، فرۆشتن و ژمێریاری.',
    bal: 'نکات کاربردی درباره مدیریت، فروش و حسابداری کارگاه.'
  },
  'blog.teaser.viewall': {
    fa: 'مشاهده‌ی همه‌ی مقاله‌ها',
    en: 'View All Articles',
    ar: 'عرض جميع المقالات',
    ku: 'هەموو وتارەکان ببینە',
    bal: 'همه مقالات ببین'
  },
  // Blog category names (for static fallback data)
  'blog.cat.workshop': {
    fa: 'مدیریت کارگاه',
    en: 'Workshop Management',
    ar: 'إدارة الورشة',
    ku: 'بەڕێوەبردنی کارگە',
    bal: 'مدیریت کارگاه'
  },
  'blog.cat.sales': {
    fa: 'فروش و بازاریابی',
    en: 'Sales & Marketing',
    ar: 'المبيعات والتسويق',
    ku: 'فرۆشتن و بازارکردن',
    bal: 'فروش و بازاریابی'
  },
  'blog.cat.software': {
    fa: 'آموزش نرم‌افزار',
    en: 'Software Training',
    ar: 'تدريب البرمجيات',
    ku: 'ڕاهێنانی نەرمەکاڵا',
    bal: 'آموزش نرم‌افزار'
  },
  'blog.cat.accounting': {
    fa: 'حسابداری',
    en: 'Accounting',
    ar: 'المحاسبة',
    ku: 'ژمێریاری',
    bal: 'حسابداری'
  },
  'blog.newsletter.heading': {
    fa: 'تازه‌ترین مقاله‌ها را دریافت کنید',
    en: 'Get the Latest Articles',
    ar: 'احصل على أحدث المقالات',
    ku: 'نوێترین وتارەکان وەربگرە',
    bal: 'جدیدترین مقالات را بگیر'
  },
  'blog.newsletter.sub': {
    fa: 'ایمیل‌تان را وارد کنید تا هر مقاله‌ی تازه را برایتان بفرستیم.',
    en: 'Enter your email and we will send you every new article.',
    ar: 'أدخل بريدك لنرسل لك كل مقالة جديدة.',
    ku: 'ئیمەیلەکەت بنووسە تا هەر وتارێکی نوێمان بۆت بنێریت.',
    bal: 'ایمیلت بنویس تا هر مقاله جدید برات بفرستیم.'
  },
  'blog.newsletter.placeholder': {
    fa: 'ایمیل شما',
    en: 'Your email',
    ar: 'بريدك الإلكتروني',
    ku: 'ئیمەیلەکەت',
    bal: 'ایمیل ئیتا'
  },
  'blog.newsletter.btn': {
    fa: 'عضویت',
    en: 'Subscribe',
    ar: 'اشترك',
    ku: 'بەشداربوون',
    bal: 'عضویت'
  },
  // Changelog page
  'changelog.eyebrow': {
    fa: 'تغییرات نسخه‌ها',
    en: 'Changelog',
    ar: 'سجل التغييرات',
    ku: 'گۆڕانکاریەکانی وەشانەکان',
    bal: 'تغییرات نسخه‌ها'
  },
  'changelog.hero.title': {
    fa: 'هر نسخه، یک قدم رو به جلو',
    en: 'Every Version, A Step Forward',
    ar: 'كل إصدار خطوة إلى الأمام',
    ku: 'هەموو وەشانێک، هەنگاوێکی بەرەو پێش',
    bal: 'هر نسخه یک قدم به جلو'
  },
  'changelog.hero.subtitle': {
    fa: 'مگراز مدام در حال بهتر شدن است. این‌جا تمام چیزهایی که اضافه، بهبود و رفع شدند.',
    en: 'Megraz is constantly improving. Here are all the things added, improved, and fixed.',
    ar: 'مجراز يتحسن باستمرار. هنا كل ما أضيف وتحسّن وأصلح.',
    ku: 'مەگراز بەردەوامە لە باشترکردنەوە. ئێرە هەموو شتەکانن کە زیادکراو، باشترکراو و چاکسازیکراون.',
    bal: 'مگراز همیشه در حال بهتر شدنه.'
  },
  'changelog.filter.all': {
    fa: 'همه',
    en: 'All',
    ar: 'الكل',
    ku: 'هەمووی',
    bal: 'همه'
  },
  'changelog.filter.feature': {
    fa: 'ویژگی',
    en: 'Features',
    ar: 'ميزات',
    ku: 'تایبەتمەندی',
    bal: 'ویژگی'
  },
  'changelog.filter.fix': {
    fa: 'رفع باگ',
    en: 'Bug Fixes',
    ar: 'إصلاحات',
    ku: 'چاکسازی',
    bal: 'رفع باگ'
  },
  'changelog.filter.improvement': {
    fa: 'بهبود',
    en: 'Improvements',
    ar: 'تحسينات',
    ku: 'باشترکردن',
    bal: 'بهبود'
  },
  'changelog.latest': {
    fa: 'جدیدترین',
    en: 'Latest',
    ar: 'الأحدث',
    ku: 'نوێترین',
    bal: 'جدیدترین'
  },
  'changelog.major': {
    fa: 'نسخه‌ی کلان',
    en: 'Major',
    ar: 'رئيسي',
    ku: 'گەورە',
    bal: 'نسخه بزرگ'
  },
  'changelog.roadmap.title': {
    fa: 'نقشه‌ی راه',
    en: 'Roadmap',
    ar: 'خارطة الطريق',
    ku: 'ڕێکەوتنامەی ئامانج',
    bal: 'نقشه راه'
  },
  'changelog.tag.feature': {
    fa: 'ویژگی جدید',
    en: 'New Feature',
    ar: 'ميزة جديدة',
    ku: 'تایبەتمەندیی نوێ',
    bal: 'ویژگی جدید'
  },
  'changelog.tag.improvement': {
    fa: 'بهبود',
    en: 'Improvement',
    ar: 'تحسين',
    ku: 'باشترکردن',
    bal: 'بهبود'
  },
  'changelog.tag.fix': {
    fa: 'رفع باگ',
    en: 'Bug Fix',
    ar: 'إصلاح',
    ku: 'چاکسازی',
    bal: 'رفع باگ'
  },
  // 404 page
  '404.title': {
    fa: 'این صفحه پیدا نشد',
    en: 'Page Not Found',
    ar: 'الصفحة غير موجودة',
    ku: 'ئەم پەڕەیە نەدۆزرایەوە',
    bal: 'این صفحه پیدا نشت'
  },
  '404.desc': {
    fa: 'آدرسی که وارد کردید وجود ندارد یا حذف شده است. اگر فکر می‌کنید اشتباهی رخ داده، با پشتیبانی تماس بگیرید.',
    en: "The address you entered doesn't exist or has been removed. If you think a mistake occurred, contact support.",
    ar: 'العنوان الذي أدخلته غير موجود أو تم حذفه. إذا اعتقدت أنه حدث خطأ، اتصل بالدعم.',
    ku: 'ناونیشانەکەی کە داخلت کرد بوونی نییە یان سڕدرایەتەوە. ئەگەر دەتکانیت هەڵەیەک ڕووی داوە، پەیوەندی بکە بە پاڵپشتی.',
    bal: 'آدرس که نوشتی وجود ندارد. با پشتیبانی تماس بگیر.'
  },
  '404.home': {
    fa: 'برگشت به صفحه اصلی',
    en: 'Back to Home',
    ar: 'العودة للرئيسية',
    ku: 'گەڕانەوە بۆ پەڕەی سەرەکی',
    bal: 'برگشت به صفحه اصلی'
  },
  '404.support': {
    fa: 'مرکز پشتیبانی',
    en: 'Support Center',
    ar: 'مركز الدعم',
    ku: 'مەرکەزی پاڵپشتی',
    bal: 'مرکز پشتیبانی'
  },
  // Article / Blog
  'article.related': {
    fa: 'مطالب مرتبط',
    en: 'Related Articles',
    ar: 'مقالات ذات صلة',
    ku: 'وتارە پەیوەندیدارەکان',
    bal: 'مطالب مرتبط'
  },
  'article.backblog': {
    fa: 'بازگشت به بلاگ',
    en: 'Back to Blog',
    ar: 'العودة للمدونة',
    ku: 'گەڕانەوە بۆ بلۆگ',
    bal: 'برگشت به بلاگ'
  },
  'article.readmin': {
    fa: 'دقیقه خواندن',
    en: 'min read',
    ar: 'د قراءة',
    ku: 'خولەک خوێندن',
    bal: 'دقیقه خواندن'
  },
  // Guide pages
  'guide.back.download': {
    fa: 'بازگشت به صفحه دانلود',
    en: 'Back to Downloads',
    ar: 'العودة للتنزيلات',
    ku: 'گەڕانەوە بۆ داونلۆدەکان',
    bal: 'برگشت به دانلود'
  },
  // Help Center
  'help.back': {
    fa: 'بازگشت',
    en: 'Back',
    ar: 'رجوع',
    ku: 'گەڕانەوە',
    bal: 'برگشت'
  },
  'help.backcats': {
    fa: 'بازگشت به دسته‌بندی‌ها',
    en: 'Back to Categories',
    ar: 'العودة للتصنيفات',
    ku: 'گەڕانەوە بۆ پۆلەکان',
    bal: 'برگشت به گروه‌ها'
  },
  'help.search.notfound': {
    fa: 'نتیجه‌ای پیدا نشد.',
    en: 'No results found.',
    ar: 'لا نتائج.',
    ku: 'ئەنجامێک نەدۆزرایەوە.',
    bal: 'نتیجه پیدا نشت.'
  },
  // Common
  'common.download': {
    fa: 'دانلود',
    en: 'Download',
    ar: 'تحميل',
    ku: 'داونلۆد',
    bal: 'دانلود'
  },
  'common.readmore': {
    fa: 'بیشتر بخوانید',
    en: 'Read More',
    ar: 'اقرأ المزيد',
    ku: 'زیاتر بخوێنەوە',
    bal: 'زیادتر بخوان'
  },
  'common.articles': {
    fa: 'مقاله',
    en: 'Articles',
    ar: 'مقالات',
    ku: 'وتار',
    bal: 'مقاله'
  }
};

// Global translation cache and current language
window._megrazLang = localStorage.getItem('megraz_lang') || 'fa';
window._megrazTrans = {}; // { key: { fa: '...', en: '...' } }
window._megrazTransLoaded = false;
window._megrazTransListeners = [];

// Apply document direction based on language
const applyLangDir = code => {
  const lang = LANGS_STATIC.find(l => l.code === code) || LANGS_STATIC[0];
  document.documentElement.setAttribute('dir', lang.rtl ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', code);
};

// Returns 'rtl' or 'ltr' for a given lang code
window.getLangDir = code => {
  const lang = LANGS_STATIC.find(l => l.code === code) || LANGS_STATIC[0];
  return lang.rtl ? 'rtl' : 'ltr';
};

// t() — translate a key; checks inline TRANSLATIONS first, then API cache
window.t = (key, fallback) => {
  const lang = window._megrazLang;
  // 1. Check inline dictionary
  if (TRANSLATIONS[key]) {
    return TRANSLATIONS[key][lang] || TRANSLATIONS[key]['fa'] || fallback || key;
  }
  // 2. Fall back to API-loaded translations
  const trans = window._megrazTrans[key];
  if (!trans) return fallback !== undefined ? fallback : key;
  return trans[lang] || trans['fa'] || fallback || key;
};

// Load translations from API (once)
const loadTranslations = () => {
  if (window._megrazTransLoaded) return Promise.resolve(window._megrazTrans);
  return fetch('/api/translations').then(r => r.json()).then(data => {
    window._megrazTrans = data || {};
    window._megrazTransLoaded = true;
    return data;
  }).catch(() => ({}));
};

// Change language globally and re-render via listeners
window.setMegrazLang = code => {
  window._megrazLang = code;
  localStorage.setItem('megraz_lang', code);
  applyLangDir(code);
  // Update URL query param for SEO bots
  const url = new URL(window.location.href);
  if (code === 'fa') {
    url.searchParams.delete('lang');
  } else {
    url.searchParams.set('lang', code);
  }
  window.history.replaceState({}, '', url.toString());
  // Notify all listeners (LangPill instances, etc.)
  window._megrazTransListeners.forEach(fn => fn(code));
  // Force React re-render on the whole page by dispatching a custom event
  window.dispatchEvent(new CustomEvent('megraz-lang-change', {
    detail: {
      lang: code
    }
  }));
};

// Apply direction on initial load
applyLangDir(window._megrazLang);

// Load translations asynchronously and fire event when ready
loadTranslations().then(() => {
  window.dispatchEvent(new CustomEvent('megraz-trans-loaded'));
});

// Hook for React components to subscribe to language changes
const useMegrazLang = () => {
  const [lang, setLang] = React.useState(window._megrazLang);
  React.useEffect(() => {
    const handler = e => setLang(e.detail.lang);
    window.addEventListener('megraz-lang-change', handler);
    return () => window.removeEventListener('megraz-lang-change', handler);
  }, []);
  return lang;
};

// Hook to force re-render once translations are loaded
const useTransReady = () => {
  const [ready, setReady] = React.useState(window._megrazTransLoaded);
  React.useEffect(() => {
    if (window._megrazTransLoaded) {
      setReady(true);
      return;
    }
    const handler = () => setReady(true);
    window.addEventListener('megraz-trans-loaded', handler);
    return () => window.removeEventListener('megraz-trans-loaded', handler);
  }, []);
  return ready;
};

// LangPill — language switcher button for header
const LangPill = ({
  variant = 'a',
  tone = 'light'
}) => {
  const [open, setOpen] = React.useState(false);
  const lang = useMegrazLang();
  const seed = window.SEED || {};
  const seedLangs = seed.languages;
  const langs = seedLangs && seedLangs.length > 0 ? seedLangs.map(l => LANGS_STATIC.find(s => s.code === l.code) || {
    code: l.code,
    label: l.name,
    flag: l.flag,
    rtl: l.rtl
  }) : LANGS_STATIC;
  const current = langs.find(l => l.code === lang) || langs[0];
  const dark = tone === 'dark';

  // Close dropdown on outside click
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const handler = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 12px',
      borderRadius: variant === 'b' ? 999 : 10,
      border: `1px solid ${dark ? 'rgba(255,255,255,.12)' : BRAND.line}`,
      background: dark ? 'rgba(255,255,255,.04)' : '#fff',
      color: dark ? '#fff' : BRAND.ink,
      fontFamily: 'inherit',
      fontSize: 13,
      fontWeight: 600,
      cursor: 'pointer',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18",
    stroke: "currentColor",
    strokeWidth: "1.8"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15
    }
  }, current.flag), current.label, /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 10 10",
    fill: "none",
    style: {
      transform: open ? 'rotate(180deg)' : 'none',
      transition: 'transform .15s'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 4l3 3 3-3",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'calc(100% + 6px)',
      insetInlineStart: 0,
      background: '#fff',
      borderRadius: 12,
      border: `1px solid ${BRAND.line}`,
      boxShadow: '0 18px 40px rgba(11,16,32,.12)',
      padding: 6,
      minWidth: 170,
      zIndex: 1000
    }
  }, langs.map(l => /*#__PURE__*/React.createElement("button", {
    key: l.code,
    onClick: () => {
      window.setMegrazLang(l.code);
      setOpen(false);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      width: '100%',
      padding: '9px 12px',
      borderRadius: 8,
      border: 'none',
      background: l.code === lang ? BRAND.blueSoft : 'transparent',
      color: l.code === lang ? BRAND.blue : BRAND.ink,
      fontFamily: 'inherit',
      fontSize: 13,
      fontWeight: 600,
      cursor: 'pointer',
      textAlign: 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      lineHeight: 1
    }
  }, l.flag), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, l.label), l.code === lang && /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12l5 5L19 7",
    stroke: BRAND.blue,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))))));
};

// Expose hooks globally for other components
window.useMegrazLang = useMegrazLang;
window.useTransReady = useTransReady;

// === DEVICE FRAMES =========================================================
// Highly polished frames for screenshots. Two sizes:
// - DesktopFrame: macOS-style window with traffic lights and a tiny URL bar
// - PhoneFrame: simplified iPhone shell with a centered notch
// Children are clipped + scaled appropriately.

const DesktopFrame = ({
  children,
  width = 760,
  height = 480,
  url = 'app.megraz.com/dashboard',
  shadow = true,
  accent = BRAND.blue
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    width,
    height,
    borderRadius: 14,
    background: '#fff',
    border: `1px solid ${BRAND.line}`,
    boxShadow: shadow ? '0 30px 60px -20px rgba(11,16,32,.22), 0 12px 30px -8px rgba(11,16,32,.10), 0 0 0 1px rgba(11,16,32,.04)' : 'none',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    height: 36,
    background: '#FAFBFD',
    borderBottom: `1px solid ${BRAND.line}`,
    display: 'flex',
    alignItems: 'center',
    padding: '0 14px',
    gap: 12,
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 6
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: 11,
    height: 11,
    borderRadius: '50%',
    background: '#FF5F57'
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    width: 11,
    height: 11,
    borderRadius: '50%',
    background: '#FEBC2E'
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    width: 11,
    height: 11,
    borderRadius: '50%',
    background: '#28C840'
  }
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    height: 22,
    margin: '0 60px',
    background: '#fff',
    border: `1px solid ${BRAND.line}`,
    borderRadius: 6,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'ui-monospace, SF Mono, Menlo, monospace',
    fontSize: 10.5,
    color: BRAND.muted,
    letterSpacing: 0,
    direction: 'ltr'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    color: accent,
    marginInlineEnd: 4
  }
}, "●"), " ", url), /*#__PURE__*/React.createElement("div", {
  style: {
    width: 33
  }
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative'
  }
}, children));
const PhoneFrame = ({
  children,
  width = 270,
  height = 560,
  shadow = true
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    width,
    height,
    borderRadius: 42,
    background: '#0B1020',
    padding: 9,
    boxShadow: shadow ? '0 30px 60px -15px rgba(11,16,32,.35), 0 10px 25px -5px rgba(11,16,32,.18), 0 0 0 1px rgba(11,16,32,.08)' : 'none',
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    insetInlineStart: -1.5,
    top: 110,
    width: 3,
    height: 38,
    background: '#1a1f3a',
    borderRadius: '0 2px 2px 0'
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    insetInlineStart: -1.5,
    top: 160,
    width: 3,
    height: 60,
    background: '#1a1f3a',
    borderRadius: '0 2px 2px 0'
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    insetInlineEnd: -1.5,
    top: 130,
    width: 3,
    height: 70,
    background: '#1a1f3a',
    borderRadius: '2px 0 0 2px'
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
    background: '#fff',
    overflow: 'hidden',
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    height: 32,
    paddingInline: 22,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: 'ui-sans-serif, system-ui',
    fontSize: 11,
    fontWeight: 700,
    color: BRAND.ink,
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("span", null, "۹:۴۱"), /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    top: 6,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 78,
    height: 22,
    borderRadius: 12,
    background: '#0B1020'
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 4
  }
}, /*#__PURE__*/React.createElement("svg", {
  width: "14",
  height: "9",
  viewBox: "0 0 14 9",
  fill: "currentColor"
}, /*#__PURE__*/React.createElement("rect", {
  x: "0",
  y: "6",
  width: "2",
  height: "3",
  rx: "0.5"
}), /*#__PURE__*/React.createElement("rect", {
  x: "3",
  y: "4",
  width: "2",
  height: "5",
  rx: "0.5"
}), /*#__PURE__*/React.createElement("rect", {
  x: "6",
  y: "2",
  width: "2",
  height: "7",
  rx: "0.5"
}), /*#__PURE__*/React.createElement("rect", {
  x: "9",
  y: "0",
  width: "2",
  height: "9",
  rx: "0.5"
})), /*#__PURE__*/React.createElement("svg", {
  width: "20",
  height: "10",
  viewBox: "0 0 20 10",
  fill: "none"
}, /*#__PURE__*/React.createElement("rect", {
  x: "0.5",
  y: "0.5",
  width: "16",
  height: "9",
  rx: "2",
  stroke: "currentColor"
}), /*#__PURE__*/React.createElement("rect", {
  x: "2",
  y: "2",
  width: "13",
  height: "6",
  rx: "1",
  fill: "currentColor"
}), /*#__PURE__*/React.createElement("rect", {
  x: "17",
  y: "3.5",
  width: "2",
  height: "3",
  rx: "1",
  fill: "currentColor"
})))), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 'calc(100% - 32px)',
    overflow: 'hidden'
  }
}, children)));

// === ICON SET =============================================================
// Light line-icon glyph set used by every variation's feature grid.
// All 24x24, 1.8 stroke, currentColor. Names match the feature copy.
const Icon = ({
  name,
  size = 22,
  color = 'currentColor'
}) => {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  switch (name) {
    case 'ruler':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M3 17l4-4 6 6 8-8-6-6-4 4M14 6l4 4M11 9l3 3M8 12l3 3"
      }));
    case 'shirt':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M8 3l4 3 4-3 5 4-3 4-2-1v10H6V10L4 11 1 7l5-4z"
      }));
    case 'wallet':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "6",
        width: "18",
        height: "14",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 10h18M16 14h2"
      }));
    case 'shop':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M4 9l1.5-4h13L20 9M4 9v10h16V9M4 9h16M10 13h4"
      }));
    case 'cloud':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M7 18a4 4 0 010-8 5 5 0 019.6-1.5A4 4 0 0117 18H7z"
      }));
    case 'sms':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M21 12a8 8 0 11-3.5-6.6L21 4l-1 4.5A8 8 0 0121 12z"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "12",
        r: ".7",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: ".7",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "15",
        cy: "12",
        r: ".7",
        fill: "currentColor",
        stroke: "none"
      }));
    case 'archive':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "3",
        width: "18",
        height: "5",
        rx: "1"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 8v12h14V8M9 12h6"
      }));
    case 'tag':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M3 12V3h9l9 9-9 9-9-9z"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "7.5",
        cy: "7.5",
        r: "1"
      }));
    case 'barcode':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M4 5v14M7 5v14M10 5v14M13 5v14M16 5v14M19 5v14"
      }));
    case 'history':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M3 12a9 9 0 109-9 9 9 0 00-6.3 2.6L3 8M3 3v5h5M12 7v5l3 2"
      }));
    case 'track':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M9 17l-5-5 5-5M4 12h11a4 4 0 014 4v3"
      }));
    case 'report':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M4 4h16v16H4zM8 16v-4M12 16V8M16 16v-7"
      }));
    case 'calendar':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "5",
        width: "18",
        height: "16",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2"
      }));
    case 'users':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "8",
        r: "3.5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 19c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 100-6M22 19c0-2.5-2-4-4-4.5"
      }));
    case 'camera':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M3 8h4l2-3h6l2 3h4v12H3z"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "13",
        r: "3.5"
      }));
    case 'invoice':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3"
      }));
    case 'handshake':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M2 13l4-4 3 3 3-3 4 4-4 4-3-3-3 3z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M14 13l3-3M10 10l3-3"
      }));
    case 'design':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M3 17l6-6 4 4 8-8M14 7h6v6"
      }));
    case 'spark':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M12 3v6M12 15v6M3 12h6M15 12h6M6 6l4 4M14 14l4 4M6 18l4-4M14 10l4-4"
      }));
    case 'check':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 12l3 3 5-6"
      }));
    case 'arrow':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M5 12h14M13 6l6 6-6 6"
      }));
    case 'arrow-left':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M19 12H5M11 6l-6 6 6 6"
      }));
    case 'phone':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"
      }));
    case 'mail':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "5",
        width: "18",
        height: "14",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 7l9 6 9-6"
      }));
    case 'login':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M10 17l5-5-5-5M15 12H3M9 4h8a2 2 0 012 2v12a2 2 0 01-2 2H9"
      }));
    case 'shield':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 12l2 2 4-4"
      }));
    case 'alert':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M12 3l10 18H2L12 3z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 10v4"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "17.3",
        r: ".9",
        fill: "currentColor",
        stroke: "none"
      }));
    case 'download':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M12 3v12M7 10l5 5 5-5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M4 19h16"
      }));
    case 'info':
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 11v5.5"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "7.7",
        r: ".9",
        fill: "currentColor",
        stroke: "none"
      }));
    default:
      return null;
  }
};

// === BRAND LOCKUPS USED IN DOWNLOAD BUTTONS ===============================

const PlatformLogo = ({
  name,
  size = 22
}) => {
  const s = size;
  switch (name) {
    case 'android':
      return /*#__PURE__*/React.createElement("svg", {
        width: s,
        height: s,
        viewBox: "0 0 24 24",
        fill: "#3DDC84"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M17.5 9.4a1 1 0 100-2 1 1 0 000 2zm-11 0a1 1 0 100-2 1 1 0 000 2zM3 11v6a1.5 1.5 0 003 0v-6a1.5 1.5 0 00-3 0zm15 0v6a1.5 1.5 0 003 0v-6a1.5 1.5 0 00-3 0zM5.5 11a.5.5 0 00-.5.5v7.5A1.5 1.5 0 006.5 20.5h.5v2.5a1.5 1.5 0 003 0v-2.5h4v2.5a1.5 1.5 0 003 0v-2.5h.5a1.5 1.5 0 001.5-1.5V11.5a.5.5 0 00-.5-.5h-13z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M16 6.5l1.2-2a.3.3 0 00-.5-.3l-1.3 2.1A6.6 6.6 0 0012 5.5a6.6 6.6 0 00-3.4.8L7.3 4.2a.3.3 0 00-.5.3L8 6.5A5 5 0 005.5 10.5h13A5 5 0 0016 6.5z"
      }));
    case 'windows':
      return /*#__PURE__*/React.createElement("svg", {
        width: s,
        height: s,
        viewBox: "0 0 24 24",
        fill: "none"
      }, /*#__PURE__*/React.createElement("path", {
        fill: "#00A4EF",
        d: "M2 4l9-1.4v8.6H2V4z"
      }), /*#__PURE__*/React.createElement("path", {
        fill: "#7FBA00",
        d: "M12 2.4L22 1v10.2H12V2.4z"
      }), /*#__PURE__*/React.createElement("path", {
        fill: "#F25022",
        d: "M2 12.8h9v8.6L2 20V12.8z"
      }), /*#__PURE__*/React.createElement("path", {
        fill: "#FFB900",
        d: "M12 12.8h10V23l-10-1.4v-8.8z"
      }));
    case 'printer':
      return /*#__PURE__*/React.createElement("svg", {
        width: s,
        height: s,
        viewBox: "0 0 24 24",
        fill: "none"
      }, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "9",
        width: "18",
        height: "9",
        rx: "2",
        fill: BRAND.blue
      }), /*#__PURE__*/React.createElement("rect", {
        x: "6",
        y: "3",
        width: "12",
        height: "6",
        rx: "1",
        fill: BRAND.ink
      }), /*#__PURE__*/React.createElement("rect", {
        x: "6",
        y: "15",
        width: "12",
        height: "6",
        rx: "1",
        fill: "#fff",
        stroke: BRAND.ink,
        strokeWidth: "1.4"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "17",
        cy: "12.5",
        r: ".9",
        fill: "#fff"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 17.5h6M9 19.2h4",
        stroke: BRAND.ink,
        strokeWidth: "1.2",
        strokeLinecap: "round"
      }));
    case 'apple':
      return /*#__PURE__*/React.createElement("svg", {
        width: s,
        height: s,
        viewBox: "0 0 24 24",
        fill: "currentColor"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M16.7 12.7c0-2.6 2.1-3.8 2.2-3.9-1.2-1.7-3-2-3.7-2-1.6-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.1 2.5C2.1 12.5 3.4 17 5.1 19.5c.8 1.2 1.8 2.5 3.1 2.5 1.2 0 1.7-.8 3.2-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.6zM14.3 5.2c.7-.8 1.1-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4z"
      }));
    case 'apk':
      // Direct .apk download — document with a down-arrow
      return /*#__PURE__*/React.createElement("svg", {
        width: s,
        height: s,
        viewBox: "0 0 24 24",
        fill: "none"
      }, /*#__PURE__*/React.createElement("rect", {
        x: "4",
        y: "2.5",
        width: "16",
        height: "19",
        rx: "3",
        fill: BRAND.blueSoft
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 7.5v6.4m0 0l-2.6-2.6M12 13.9l2.6-2.6",
        stroke: BRAND.blue,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 17.5h8",
        stroke: BRAND.blue,
        strokeWidth: "2",
        strokeLinecap: "round"
      }));
    case 'bazaar':
      // Cafe Bazaar — teal rounded tile with a white smile curve
      return /*#__PURE__*/React.createElement("svg", {
        width: s,
        height: s,
        viewBox: "0 0 24 24",
        fill: "none"
      }, /*#__PURE__*/React.createElement("rect", {
        x: "2",
        y: "2",
        width: "20",
        height: "20",
        rx: "6",
        fill: "#0FB07A"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M7 9c1.6 3.4 8.4 3.4 10 0",
        stroke: "#fff",
        strokeWidth: "2.1",
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "15",
        r: "1.1",
        fill: "#fff"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "15",
        cy: "15",
        r: "1.1",
        fill: "#fff"
      }));
    case 'play':
      // Google Play — multicolor triangle
      return /*#__PURE__*/React.createElement("svg", {
        width: s,
        height: s,
        viewBox: "0 0 24 24",
        fill: "none"
      }, /*#__PURE__*/React.createElement("path", {
        d: "M4 3.2l9.2 8.8L4 20.8z",
        fill: "#34A853"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M4 3.2l9.2 8.8 3-2.9L6.4 2.6A2.4 2.4 0 004 3.2z",
        fill: "#00C3FF"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M4 20.8L13.2 12l3 2.9-9.8 6.5A2.4 2.4 0 014 20.8z",
        fill: "#FF3D44"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M16.2 9.1l3.8 2.2c1 .6 1 1.8 0 2.4l-3.8 2.2-3-2.9z",
        fill: "#FFC107"
      }));
    default:
      return null;
  }
};

// === ANDROID INSTALL SOURCES =============================================
// On Android the app ships from more than one place, so the Android download
// action opens this picker instead of a single link. Add new stores here.
const ANDROID_SOURCES = [{
  id: 'direct',
  logo: 'apk',
  name: 'دانلود مستقیم',
  sub: 'فایل APK · نسخه ۴٫۲٫۱ · ۲۴ مگابایت',
  tag: 'پیشنهاد ما',
  href: '#',
  href_arm32: null
}, {
  id: 'bazaar',
  logo: 'bazaar',
  name: 'کافه‌بازار',
  sub: 'به‌روزرسانی خودکار از بازار',
  href: '#'
}, {
  id: 'play',
  logo: 'play',
  name: 'گوگل پلی',
  sub: 'به‌زودی منتشر می‌شود',
  soon: true,
  href: '#'
}];

// Detects Android CPU architecture from browser APIs.
// Returns 'arm64-v8a' (default for modern phones) or 'armeabi-v7a' (legacy).
const detectAndroidArch = async () => {
  // Method 1: User-Agent Client Hints (Chrome 90+ on Android)
  if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    try {
      const data = await navigator.userAgentData.getHighEntropyValues(['architecture', 'bitness']);
      if (data.architecture === 'arm' && data.bitness === '64') return 'arm64-v8a';
      if (data.architecture === 'arm' && data.bitness === '32') return 'armeabi-v7a';
      if (data.bitness === '64') return 'arm64-v8a';
    } catch (e) {}
  }
  // Method 2: UA string — older Android browsers expose the ABI directly
  const ua = navigator.userAgent;
  if (/aarch64|arm64|arm_64|armv8/i.test(ua)) return 'arm64-v8a';
  if (/armv7|armeabi-v7a|armv7l/i.test(ua)) return 'armeabi-v7a';
  // Method 3: 64-bit JS typed array availability
  try {
    if (typeof BigInt64Array !== 'undefined') return 'arm64-v8a';
  } catch (e) {}
  return 'arm64-v8a'; // safe default — nearly all phones from 2017+ are 64-bit
};

// === ANDROID SOURCE PICKER (modal sheet) =================================
// Self-contained overlay used by every landing variation. Pass `open` and
// `onClose`. Centered card on desktop, bottom-sheet on small screens.
const AndroidSourcePicker = ({
  open,
  onClose
}) => {
  const [detectedArch, setDetectedArch] = React.useState(null);
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    detectAndroidArch().then(arch => setDetectedArch(arch));
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  const isNarrow = typeof window !== 'undefined' && window.innerWidth < 600;
  const resolveHref = s => {
    if (s.logo !== 'apk' || !s.href_arm32) return s.href;
    return detectedArch === 'armeabi-v7a' ? s.href_arm32 : s.href;
  };
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(11,16,32,.55)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: isNarrow ? 'flex-end' : 'center',
      justifyContent: 'center',
      padding: isNarrow ? 0 : 24,
      animation: 'apk-fade .18s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    dir: "rtl",
    style: {
      width: '100%',
      maxWidth: 440,
      background: '#fff',
      color: BRAND.ink,
      borderRadius: isNarrow ? '24px 24px 0 0' : 24,
      padding: isNarrow ? '14px 20px 26px' : '28px 28px 24px',
      boxShadow: '0 30px 80px -20px rgba(11,16,32,.5)',
      fontFamily: "'Estedad','Vazirmatn',system-ui,sans-serif",
      animation: isNarrow ? 'apk-up .24s cubic-bezier(.2,.8,.2,1)' : 'apk-pop .24s cubic-bezier(.2,.8,.2,1)'
    }
  }, isNarrow && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 4,
      borderRadius: 999,
      background: BRAND.line,
      margin: '0 auto 16px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 12,
      background: '#EAF9F0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(PlatformLogo, {
    name: "android",
    size: 24
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 800,
      letterSpacing: '-0.02em'
    }
  }, "نصب روی اندروید"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: BRAND.muted,
      marginTop: 1
    }
  }, "منبع دلخواه‌تان را انتخاب کنید")), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "بستن",
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      border: 'none',
      cursor: 'pointer',
      background: BRAND.blueTint,
      color: BRAND.muted,
      fontSize: 18,
      lineHeight: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 18
    }
  }, ANDROID_SOURCES.map(s => {
    const disabled = !!s.soon;
    const href = resolveHref(s);
    const showArchBadge = s.logo === 'apk' && detectedArch !== null;
    const archLabel = detectedArch === 'armeabi-v7a' ? 'armeabi-v7a' : 'arm64-v8a';
    return /*#__PURE__*/React.createElement("a", {
      key: s.id,
      href: disabled ? undefined : href,
      onClick: disabled ? e => e.preventDefault() : onClose,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        textDecoration: 'none',
        padding: '14px 16px',
        borderRadius: 16,
        border: s.tag ? `1.5px solid ${BRAND.blue}` : `1.5px solid ${BRAND.line}`,
        background: s.tag ? BRAND.blueTint : '#fff',
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? .6 : 1,
        transition: 'transform .12s ease, box-shadow .12s ease'
      },
      onMouseEnter: e => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow = '0 8px 22px -10px rgba(11,16,32,.35)';
        }
      },
      onMouseLeave: e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 40,
        height: 40,
        borderRadius: 11,
        background: '#F4F6FB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(PlatformLogo, {
      name: s.logo,
      size: 24
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15.5,
        fontWeight: 800,
        color: BRAND.ink,
        letterSpacing: '-0.01em'
      }
    }, s.name), s.tag && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10.5,
        fontWeight: 800,
        color: '#fff',
        background: BRAND.blue,
        borderRadius: 999,
        padding: '2px 8px'
      }
    }, s.tag), s.soon && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10.5,
        fontWeight: 800,
        color: BRAND.muted,
        background: BRAND.line,
        borderRadius: 999,
        padding: '2px 8px'
      }
    }, "بزودی"), showArchBadge && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 700,
        color: BRAND.blue,
        background: BRAND.blueTint,
        borderRadius: 999,
        padding: '2px 7px',
        direction: 'ltr',
        fontFamily: '"JetBrains Mono", ui-monospace, monospace'
      }
    }, archLabel)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: BRAND.muted,
        marginTop: 3
      }
    }, s.sub)), !disabled && /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: s.tag ? BRAND.blue : BRAND.muted,
      strokeWidth: "2.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: {
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M15 6l-6 6 6 6"
    })));
  })), (!window.SEED || !window.SEED.download_settings || window.SEED.download_settings.show_guide) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      fontSize: 11.5,
      color: BRAND.muted,
      textAlign: 'center',
      lineHeight: 1.7
    }
  }, "برای نصب مستقیم، اجازه‌ی نصب از «منابع نامطمئن» را در دستگاه فعال کنید.")));
};

// === DOWNLOAD BUTTONS ====================================================
// Used across all three variations but rendered with variation-aware styling.

const PRINTER_GUIDE_HREF = '/printer-guide';
const PREREQ_GUIDE_HREF = '/prereq-guide';
const DOWNLOAD_ITEMS = [{
  id: 'android',
  label: 'دانلود برای اندروید',
  sub: 'نسخه ۴٫۲٫۱ · APK',
  logo: 'android'
}, {
  id: 'windows',
  label: 'دانلود برای ویندوز',
  sub: 'نسخه ۴٫۲٫۰ · Setup',
  logo: 'windows',
  prereq: true
}, {
  id: 'printer',
  label: 'رابط پرینتر',
  sub: 'نسخه ۱٫۸٫۳ · Driver',
  logo: 'printer',
  guide: PRINTER_GUIDE_HREF
}, {
  id: 'ios',
  label: 'نسخه وب iOS',
  sub: 'در مرورگر Safari باز کنید',
  logo: 'apple'
}];
const updateDynamicDownloads = data => {
  if (!data || !data.downloads) return;
  const downloads = data.downloads;
  const dlSettings = data.download_settings || {
    android_source: 'direct',
    show_guide: true,
    top_message: 'مگراز روی اندروید، ویندوز و iOS (نسخهٔ وب) قابل استفاده است.'
  };

  // 1. Filter active Android downloads
  const activeAndroid = downloads.filter(d => d.platform === 'andro' && d.on);
  const dynamicAndroidSources = activeAndroid.map(d => {
    let logo = 'apk';
    const srcLower = d.source.toLowerCase();
    const nameLower = d.name.toLowerCase();
    if (srcLower.includes('bazaar') || nameLower.includes('bazaar') || nameLower.includes('بازار')) logo = 'bazaar';else if (srcLower.includes('play') || nameLower.includes('play') || nameLower.includes('پلی')) logo = 'play';
    const isRecommended = dlSettings.android_source === 'direct' && d.id === 'd1' || dlSettings.android_source === 'bazaar' && logo === 'bazaar' || dlSettings.android_source === 'play' && logo === 'play';
    return {
      id: d.id,
      logo: logo,
      name: d.name,
      sub: d.version === '—' ? d.source : `فایل APK · نسخه ${d.version} · ${d.size}`,
      soon: d.version === '—' || !d.url,
      tag: isRecommended ? 'پیشنهاد ما' : null,
      href: d.url || '#',
      href_arm32: d.url_arm32 || null
    };
  });
  ANDROID_SOURCES.length = 0;
  ANDROID_SOURCES.push(...dynamicAndroidSources);

  // 2. Map other platform downloads
  const winDl = downloads.find(d => d.platform === 'win' && d.id === 'd4' && d.on) || downloads.find(d => d.platform === 'win' && d.on);
  const printerDl = downloads.find(d => d.platform === 'win' && d.id === 'd5' && d.on) || downloads.find(d => d.platform === 'win' && d.name.includes('پرینتر') && d.on);
  const iosDl = downloads.find(d => d.platform === 'apple' && d.on);
  const dynamicDownloadItems = [];
  if (activeAndroid.length > 0) {
    const primaryAndro = activeAndroid.find(d => d.id === 'd1') || activeAndroid[0];
    dynamicDownloadItems.push({
      id: 'android',
      label: 'دانلود برای اندروید',
      sub: `نسخه ${primaryAndro.version} · APK`,
      logo: 'android'
    });
  }
  if (winDl) {
    dynamicDownloadItems.push({
      id: 'windows',
      label: 'دانلود برای ویندوز',
      sub: `نسخه ${winDl.version} · Setup`,
      logo: 'windows',
      prereq: true,
      href: winDl.url || '#'
    });
  }
  if (printerDl) {
    dynamicDownloadItems.push({
      id: 'printer',
      label: 'رابط پرینتر',
      sub: `نسخه ${printerDl.version} · Driver`,
      logo: 'printer',
      guide: PRINTER_GUIDE_HREF,
      href: printerDl.url || '#'
    });
  }
  if (iosDl) {
    dynamicDownloadItems.push({
      id: 'ios',
      label: 'نسخه وب iOS',
      sub: iosDl.version === 'وب اپ' ? 'در مرورگر Safari باز کنید' : `نسخه ${iosDl.version}`,
      logo: 'apple',
      href: iosDl.url || '#'
    });
  }
  DOWNLOAD_ITEMS.length = 0;
  DOWNLOAD_ITEMS.push(...dynamicDownloadItems);
};
const renderTitle = (title, color = BRAND.blue) => {
  if (!title) return null;
  const parts = title.split('مگراز');
  if (parts.length > 1) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, parts[0], /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'relative',
        color: color
      }
    }, "مگراز", /*#__PURE__*/React.createElement("svg", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -8,
        width: '100%',
        height: 13
      },
      viewBox: "0 0 200 14",
      preserveAspectRatio: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M2 8 Q 50 2 100 6 T 198 5",
      stroke: color,
      strokeWidth: "3",
      fill: "none",
      strokeLinecap: "round"
    }))), parts[1]);
  }
  return title;
};
// === SCROLL TO TOP BUTTON ==================================================
const ScrollToTopButton = () => {
  const [visible, setVisible] = React.useState(false);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [hovered, setHovered] = React.useState(false);
  const [isRtl, setIsRtl] = React.useState(true);
  React.useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const progress = scrolled / scrollHeight * 100;
        setScrollProgress(progress);
      }
      if (scrolled > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    // Run once on mount to handle initial state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  React.useEffect(() => {
    const checkRtl = () => {
      const rtl = document.documentElement.dir === 'rtl' || document.body?.dir === 'rtl' || document.documentElement.lang === 'fa';
      setIsRtl(rtl);
    };
    checkRtl();
    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(checkRtl);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['dir', 'lang']
      });
      return () => observer.disconnect();
    }
  }, []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = Math.min(Math.max(scrollProgress, 0), 100);
  const strokeDashoffset = circumference - progressPercent / 100 * circumference;
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    onClick: scrollToTop,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      position: 'fixed',
      bottom: 24,
      left: isRtl ? 24 : 'auto',
      right: isRtl ? 'auto' : 24,
      width: 48,
      height: 48,
      borderRadius: '50%',
      backgroundColor: hovered ? BRAND.blue : 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      border: `1.5px solid ${hovered ? 'transparent' : 'rgba(11, 16, 32, 0.08)'}`,
      boxShadow: hovered ? `0 12px 28px -4px ${BRAND.blue}66, 0 4px 12px -2px ${BRAND.blue}33` : '0 8px 24px -6px rgba(11, 16, 32, 0.12), 0 4px 12px -4px rgba(11, 16, 32, 0.06)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      zIndex: 99999,
      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      opacity: visible ? 1 : 0,
      transform: visible ? `scale(${hovered ? 1.08 : 1}) translateY(0)` : 'scale(0.8) translateY(20px)',
      pointerEvents: visible ? 'auto' : 'none'
    },
    title: "پرش به بالا"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "48",
    height: "48",
    viewBox: "0 0 48 48",
    style: {
      position: 'absolute',
      top: -1.5,
      left: -1.5,
      transform: 'rotate(-90deg)',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "24",
    cy: "24",
    r: radius,
    fill: "none",
    stroke: hovered ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 16, 32, 0.03)',
    strokeWidth: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "24",
    cy: "24",
    r: radius,
    fill: "none",
    stroke: hovered ? '#ffffff' : BRAND.blue,
    strokeWidth: "2.5",
    strokeDasharray: circumference,
    strokeDashoffset: strokeDashoffset,
    strokeLinecap: "round",
    style: {
      transition: 'stroke-dashoffset 0.08s linear'
    }
  })), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: hovered ? '#ffffff' : BRAND.blue,
    strokeWidth: "2.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
      transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "19",
    x2: "12",
    y2: "5"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "5 12 12 5 19 12"
  }))), document.body);
};

// Backward-compat alias
const LANGS = LANGS_STATIC;

// Export everything to window for use in other Babel scripts
Object.assign(window, {
  BRAND,
  LogoMark,
  Wordmark,
  LangPill,
  DesktopFrame,
  PhoneFrame,
  Icon,
  PlatformLogo,
  DOWNLOAD_ITEMS,
  LANGS,
  LANGS_STATIC,
  useMegrazLang,
  useTransReady,
  ANDROID_SOURCES,
  AndroidSourcePicker,
  PRINTER_GUIDE_HREF,
  PREREQ_GUIDE_HREF,
  renderTitle,
  updateDynamicDownloads,
  ScrollToTopButton
});

// Animations for the Android source picker
if (typeof document !== 'undefined' && !document.getElementById('apk-anim')) {
  const st = document.createElement('style');
  st.id = 'apk-anim';
  st.textContent = '@keyframes apk-fade{from{opacity:0}to{opacity:1}}@keyframes apk-pop{from{opacity:0;transform:scale(.96) translateY(8px)}to{opacity:1;transform:none}}@keyframes apk-up{from{transform:translateY(100%)}to{transform:none}}';
  document.head.appendChild(st);
}

// === MICRO-INTERACTIONS + SCROLL REVEAL ====================================
if (typeof document !== 'undefined' && !document.getElementById('mg-micro-style')) {
  const st = document.createElement('style');
  st.id = 'mg-micro-style';
  st.textContent = `
    /* CTA buttons */
    .mg-btn-primary{transition:transform .2s cubic-bezier(.16,1,.3,1),box-shadow .2s ease !important}
    .mg-btn-primary:hover{transform:translateY(-2px) !important;box-shadow:0 14px 30px -6px rgba(61,111,245,.5) !important}
    .mg-btn-secondary{transition:transform .2s cubic-bezier(.16,1,.3,1),box-shadow .2s ease !important}
    .mg-btn-secondary:hover{transform:translateY(-2px) !important;box-shadow:0 10px 24px -6px rgba(11,16,32,.16) !important}
    .mg-btn-dark{transition:transform .2s ease,box-shadow .2s ease,filter .15s ease !important}
    .mg-btn-dark:hover{transform:translateY(-2px) !important;box-shadow:0 12px 28px -8px rgba(11,16,32,.38) !important;filter:brightness(1.06) !important}
    .mg-btn-blue{transition:transform .18s ease,box-shadow .18s ease,filter .15s ease !important}
    .mg-btn-blue:hover{transform:translateY(-1px) !important;filter:brightness(1.1) !important;box-shadow:0 10px 22px -5px rgba(61,111,245,.55) !important}
    /* Nav */
    .mg-nav-link{transition:background .15s ease !important}
    .mg-nav-link:hover{background:rgba(255,255,255,.88) !important}
    .mg-login-link{transition:background .15s ease !important;border-radius:8px}
    .mg-login-link:hover{background:#F4F6FB !important}
    /* Platform badge */
    .mg-platform-badge{transition:box-shadow .2s ease,transform .2s ease !important}
    .mg-platform-badge:hover{box-shadow:0 10px 24px -6px rgba(11,16,32,.18) !important;transform:translateY(-1px) !important}
    /* Key-points */
    .mg-keypoint{transition:transform .2s cubic-bezier(.16,1,.3,1) !important;border-radius:14px}
    .mg-keypoint:hover{transform:translateY(-2px) !important}
    .mg-keypoint-icon{transition:background .2s ease,color .2s ease !important}
    .mg-keypoint:hover .mg-keypoint-icon{background:#3D6FF5 !important;color:#fff !important}
    /* Feature image */
    .mg-feature-img{transition:transform .38s cubic-bezier(.16,1,.3,1) !important}
    .mg-feature-img:hover{transform:scale(1.022) !important}
    /* Tools grid */
    .mg-tool-card{transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s ease,background .15s ease !important;position:relative}
    .mg-tool-card:hover{transform:translateY(-5px) !important;box-shadow:0 16px 32px -8px rgba(11,16,32,.13) !important;background:#FAFBFE !important;z-index:1}
    .mg-tool-icon{transition:background .2s ease,color .2s ease !important}
    .mg-tool-card:hover .mg-tool-icon{background:#3D6FF5 !important;color:#fff !important}
    /* Customer cards */
    .mg-customer-card{transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s ease !important}
    .mg-customer-card:hover{transform:translateY(-6px) !important;box-shadow:0 20px 40px -10px rgba(11,16,32,.18) !important}
    /* FAQ row hover */
    .mg-faq-row{transition:background .15s ease !important}
    .mg-faq-row:hover{background:#F9FAFB !important}
    /* Download cards on blue bg */
    .mg-dl-card{transition:transform .2s cubic-bezier(.16,1,.3,1),box-shadow .2s ease !important}
    .mg-dl-card:hover{transform:translateY(-3px) !important;box-shadow:0 18px 36px -10px rgba(11,16,32,.32) !important}
    /* Footer links */
    .mg-footer-link{transition:color .15s ease,opacity .15s ease !important}
    .mg-footer-link:hover{color:rgba(255,255,255,1) !important;opacity:1 !important}
    /* Floating toast animation */
    @keyframes mg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
    .mg-float{animation:mg-float 3.6s ease-in-out infinite}
    /* Pulse for online-order green dot */
    @keyframes mg-pulse{0%{box-shadow:0 0 0 0 rgba(14,158,92,.45)}70%{box-shadow:0 0 0 9px rgba(14,158,92,0)}100%{box-shadow:0 0 0 0 rgba(14,158,92,0)}}
    .mg-pulse{animation:mg-pulse 2.2s ease-out infinite}
    /* Scroll reveal */
    .sr{opacity:0;transform:translateY(22px);transition:opacity .62s cubic-bezier(.16,1,.3,1),transform .62s cubic-bezier(.16,1,.3,1);will-change:opacity,transform}
    .sr-v{opacity:1 !important;transform:none !important}
    .sr-d1{transition-delay:.07s}.sr-d2{transition-delay:.14s}.sr-d3{transition-delay:.21s}
    .sr-d4{transition-delay:.28s}.sr-d5{transition-delay:.35s}.sr-d6{transition-delay:.42s}
    /* Generic content cards (stats, values, team, contact info) */
    .mg-card{transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s ease !important}
    .mg-card:hover{transform:translateY(-4px) !important;box-shadow:0 14px 30px -8px rgba(11,16,32,.12) !important}
    /* Blog post cards */
    .mg-blog-card{transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s ease !important}
    .mg-blog-card:hover{transform:translateY(-5px) !important;box-shadow:0 18px 36px -10px rgba(11,16,32,.16) !important}
    /* Category filter pills in blog */
    .mg-cat-btn{transition:all .15s ease !important}
    .mg-cat-btn:not(.mg-cat-active):hover{background:#F4F6FB !important;border-color:rgba(11,16,32,.2) !important}
    /* Support category cards */
    .mg-support-cat{transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s ease,border-color .15s ease !important}
    .mg-support-cat:hover{transform:translateY(-4px) !important;box-shadow:0 12px 28px -6px rgba(61,111,245,.22) !important;border-color:rgba(61,111,245,.28) !important}
    .mg-support-cat-icon{transition:background .2s ease,color .2s ease !important}
    .mg-support-cat:hover .mg-support-cat-icon{background:#3D6FF5 !important;color:#fff !important}
    /* CTA buttons inside colored/gradient banners */
    .mg-cta-white{transition:transform .2s ease,box-shadow .2s ease,filter .15s ease !important}
    .mg-cta-white:hover{transform:translateY(-2px) !important;box-shadow:0 10px 22px -4px rgba(0,0,0,.18) !important;filter:brightness(.96) !important}
    .mg-cta-glass{transition:transform .2s ease,background .15s ease !important}
    .mg-cta-glass:hover{transform:translateY(-2px) !important;background:rgba(255,255,255,.22) !important}
    /* Form submit buttons */
    .mg-form-btn{transition:filter .15s ease,transform .18s ease !important}
    .mg-form-btn:hover{filter:brightness(1.09) !important;transform:translateY(-1px) !important}
  `;
  document.head.appendChild(st);
}

// Scroll-reveal IntersectionObserver — auto-wires to any .sr element React adds
(() => {
  if (typeof IntersectionObserver === 'undefined' || window._mgSrReady) return;
  window._mgSrReady = true;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('sr-v');
        io.unobserve(e.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });
  const sweep = () => {
    document.querySelectorAll('.sr:not(.sr-obs)').forEach(el => {
      el.classList.add('sr-obs');
      io.observe(el);
    });
  };
  const mo = new MutationObserver(sweep);
  const start = () => {
    sweep();
    mo.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  };
  if (document.readyState !== 'loading') {
    requestAnimationFrame(() => requestAnimationFrame(start));
  } else {
    document.addEventListener('DOMContentLoaded', start);
  }
})();

// ── SKELETON LOADERS ───────────────────────────────────────────────────────────
// Shared shimmer CSS — injected once, used by all page skeletons
if (typeof document !== 'undefined' && !document.getElementById('sk-shimmer-style')) {
  const st = document.createElement('style');
  st.id = 'sk-shimmer-style';
  st.textContent = `
    @keyframes sk-shimmer { 0%{background-position:-800px 0} 100%{background-position:800px 0} }
    .sk-bone { display:block; background:linear-gradient(90deg,#EEF0F5 25%,#E4E7EE 50%,#EEF0F5 75%); background-size:1600px 100%; animation:sk-shimmer 1.8s infinite linear; border-radius:8px; }
  `;
  document.head.appendChild(st);
}
const SkBone = ({
  w,
  h,
  r = 8,
  mb = 0,
  style = {}
}) => /*#__PURE__*/React.createElement("span", {
  className: "sk-bone",
  style: {
    display: 'block',
    width: w,
    height: h,
    borderRadius: r,
    marginBottom: mb,
    flexShrink: 0,
    ...style
  }
});
const _skIsMobile = () => typeof window !== 'undefined' && window.innerWidth < 760;

// Shared nav skeleton
const SkNav = ({
  m
}) => m ? /*#__PURE__*/React.createElement("div", {
  style: {
    height: 60,
    background: '#fff',
    borderBottom: '1px solid #E6E8EF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement(SkBone, {
  w: 110,
  h: 26
}), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 10
  }
}, /*#__PURE__*/React.createElement(SkBone, {
  w: 72,
  h: 36,
  r: 999
}), /*#__PURE__*/React.createElement(SkBone, {
  w: 42,
  h: 42,
  r: 12
}))) : /*#__PURE__*/React.createElement("div", {
  style: {
    height: 68,
    background: '#fff',
    borderBottom: '1px solid #E6E8EF',
    display: 'flex',
    alignItems: 'center',
    padding: '0 32px',
    gap: 16,
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement(SkBone, {
  w: 130,
  h: 28
}), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 6,
    padding: 4,
    background: '#F4F6FB',
    borderRadius: 999
  }
}, [70, 60, 76, 84, 76].map((w, i) => /*#__PURE__*/React.createElement(SkBone, {
  key: i,
  w: w,
  h: 36,
  r: 999
})))), /*#__PURE__*/React.createElement(SkBone, {
  w: 90,
  h: 36,
  r: 999
}), /*#__PURE__*/React.createElement(SkBone, {
  w: 100,
  h: 36,
  r: 999
}), /*#__PURE__*/React.createElement(SkBone, {
  w: 136,
  h: 44,
  r: 999
}));

// Shared hero skeleton (matches PageHero)
const SkHero = ({
  m
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: '#F5F7FF',
    borderBottom: '1px solid #E6E8EF',
    padding: m ? '52px 20px' : '88px 32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 14
  }
}, /*#__PURE__*/React.createElement(SkBone, {
  w: 110,
  h: 26,
  r: 999
}), /*#__PURE__*/React.createElement(SkBone, {
  w: m ? '80%' : 480,
  h: m ? 42 : 56,
  r: 10
}), /*#__PURE__*/React.createElement(SkBone, {
  w: m ? '62%' : 360,
  h: m ? 42 : 56,
  r: 10
}), /*#__PURE__*/React.createElement(SkBone, {
  w: m ? '75%' : 440,
  h: 18,
  style: {
    marginTop: 6
  }
}), /*#__PURE__*/React.createElement(SkBone, {
  w: m ? '55%' : 340,
  h: 18
}));

// BLOG skeleton
const BlogSkeleton = () => {
  const m = _skIsMobile();
  const wrap = {
    maxWidth: 1240,
    margin: '0 auto',
    padding: m ? '0 20px' : '0 32px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      direction: 'rtl',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      background: '#fff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(SkNav, {
    m: m
  }), /*#__PURE__*/React.createElement(SkHero, {
    m: m
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: m ? 28 : 44,
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      justifyContent: m ? 'flex-start' : 'center'
    }
  }, [58, 44, 76, 90, 62, 70].map((w, i) => /*#__PURE__*/React.createElement(SkBone, {
    key: i,
    w: w,
    h: 38,
    r: 999
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: m ? 24 : 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid #E6E8EF',
      borderRadius: 18,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '100%',
    h: m ? 200 : 300,
    r: 0
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: m ? '18px 20px' : '26px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '70%',
    h: m ? 22 : 30
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '50%',
    h: m ? 22 : 30
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '90%',
    h: 15
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '75%',
    h: 15
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 28,
    h: 28,
    r: 999
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: 80,
    h: 13
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: 60,
    h: 13
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: 24,
      paddingBottom: m ? 56 : 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: m ? '1fr' : 'repeat(3,1fr)',
      gap: m ? 16 : 24
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      border: '1px solid #E6E8EF',
      borderRadius: 18,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '100%',
    h: 170,
    r: 0
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '72%',
    h: 18
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '52%',
    h: 18
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '88%',
    h: 13
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '68%',
    h: 13
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 26,
    h: 26,
    r: 999
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: 75,
    h: 13
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: 55,
    h: 13
  }))))))));
};

// CONTACT skeleton
const ContactSkeleton = () => {
  const m = _skIsMobile();
  const wrap = {
    maxWidth: 1100,
    margin: '0 auto',
    padding: m ? '0 20px' : '0 32px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      direction: 'rtl',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      background: '#fff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(SkNav, {
    m: m
  }), /*#__PURE__*/React.createElement(SkHero, {
    m: m
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: m ? 44 : 80,
      paddingBottom: m ? 56 : 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: m ? '1fr' : '1fr 1.2fr',
      gap: m ? 32 : 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 14,
      padding: '18px',
      border: '1px solid #E6E8EF',
      borderRadius: 16
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 46,
    h: 46,
    r: 12
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '40%',
    h: 13
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '72%',
    h: 20
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '55%',
    h: 12
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px',
      background: '#EEF0F5',
      borderRadius: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '48%',
    h: 18
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '90%',
    h: 14
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '72%',
    h: 14
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#F9FAFB',
      borderRadius: 20,
      padding: m ? 24 : 36,
      display: 'flex',
      flexDirection: 'column',
      gap: 0
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '45%',
    h: 28,
    mb: 28
  }), [0, 1].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '35%',
    h: 14,
    mb: 8
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '100%',
    h: 46,
    r: 12
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '35%',
    h: 14,
    mb: 8
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '100%',
    h: 120,
    r: 12
  })), /*#__PURE__*/React.createElement(SkBone, {
    w: '100%',
    h: 50,
    r: 12
  })))));
};

// ABOUT skeleton
const AboutSkeleton = () => {
  const m = _skIsMobile();
  const wrap = {
    maxWidth: 1100,
    margin: '0 auto',
    padding: m ? '0 20px' : '0 32px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      direction: 'rtl',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      background: '#fff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(SkNav, {
    m: m
  }), /*#__PURE__*/React.createElement(SkHero, {
    m: m
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: m ? 48 : 88,
      paddingBottom: m ? 12 : 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: m ? '1fr' : '1fr 1fr',
      gap: m ? 28 : 60,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SkBone, {
    w: 90,
    h: 26,
    r: 999,
    mb: 18
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '78%',
    h: 36,
    r: 8,
    mb: 10
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '62%',
    h: 36,
    r: 8,
    mb: 22
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '95%',
    h: 16,
    mb: 8
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '88%',
    h: 16,
    mb: 8
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '75%',
    h: 16,
    mb: 8
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '60%',
    h: 16
  })), /*#__PURE__*/React.createElement(SkBone, {
    w: '100%',
    h: m ? 220 : 360,
    r: 24
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: m ? 44 : 72,
      paddingBottom: m ? 44 : 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: m ? 'repeat(2,1fr)' : 'repeat(4,1fr)',
      gap: m ? 12 : 20
    }
  }, [0, 1, 2, 3].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: '#F9FAFB',
      borderRadius: 16,
      padding: '24px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '55%',
    h: 40,
    r: 8
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '70%',
    h: 16,
    r: 6
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingBottom: m ? 56 : 96
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 140,
    h: 32,
    r: 8,
    mb: 28
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: m ? 'repeat(2,1fr)' : 'repeat(4,1fr)',
      gap: m ? 12 : 20
    }
  }, [0, 1, 2, 3].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      border: '1px solid #E6E8EF',
      borderRadius: 16,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 64,
    h: 64,
    r: 999,
    mb: 14
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '68%',
    h: 18,
    mb: 8
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '85%',
    h: 13,
    mb: 6
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '62%',
    h: 13
  }))))));
};

// SUPPORT skeleton
const SupportSkeleton = () => {
  const m = _skIsMobile();
  const wrap = {
    maxWidth: 1100,
    margin: '0 auto',
    padding: m ? '0 20px' : '0 32px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      direction: 'rtl',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      background: '#fff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(SkNav, {
    m: m
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#F5F7FF',
      borderBottom: '1px solid #E6E8EF',
      padding: m ? '52px 20px' : '88px 32px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 110,
    h: 26,
    r: 999
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: m ? '78%' : 460,
    h: m ? 40 : 54,
    r: 10
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: m ? '55%' : 340,
    h: m ? 40 : 54,
    r: 10
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 520,
      background: '#fff',
      border: '1px solid #E6E8EF',
      borderRadius: 14,
      padding: '6px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 18,
    h: 18,
    r: 999,
    style: {
      margin: '0 0 0 10px',
      flexShrink: 0,
      opacity: 0.35
    }
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '58%',
    h: 18
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: 82,
    h: 42,
    r: 10,
    style: {
      flexShrink: 0
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: m ? 44 : 80,
      paddingBottom: m ? 12 : 24
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 220,
    h: 32,
    r: 8,
    mb: 24
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: m ? '1fr' : 'repeat(3,1fr)',
      gap: m ? 14 : 20
    }
  }, [0, 1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 14,
      padding: m ? '18px' : '22px',
      border: '1px solid #E6E8EF',
      borderRadius: 18
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 44,
    h: 44,
    r: 12
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: '55%',
    h: 18
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: '82%',
    h: 13
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: 30,
    h: 22,
    r: 999
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: m ? 32 : 56,
      paddingBottom: m ? 56 : 96
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 180,
    h: 32,
    r: 8,
    mb: 24
  }), [0, 1, 2, 3].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderBottom: '1px solid #E6E8EF',
      padding: '20px 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: `${52 + i * 9}%`,
    h: 18
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: 22,
    h: 22,
    r: 4,
    style: {
      flexShrink: 0
    }
  })))));
};

// CHANGELOG skeleton
const ChangelogSkeleton = () => {
  const m = _skIsMobile();
  const wrap = {
    maxWidth: 820,
    margin: '0 auto',
    padding: m ? '0 20px' : '0 32px'
  };
  const entries = [{
    items: 4,
    badge: true
  }, {
    items: 4
  }, {
    items: 3
  }, {
    items: 3
  }, {
    items: 5
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      direction: 'rtl',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      background: '#fff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(SkNav, {
    m: m
  }), /*#__PURE__*/React.createElement(SkHero, {
    m: m
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: m ? 36 : 64,
      paddingBottom: m ? 56 : 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 44,
      flexWrap: 'wrap'
    }
  }, [55, 44, 70, 62].map((w, i) => /*#__PURE__*/React.createElement(SkBone, {
    key: i,
    w: w,
    h: 36,
    r: 999
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      insetInlineStart: 5,
      top: 8,
      bottom: 0,
      width: 2,
      background: '#E6E8EF',
      borderRadius: 2
    }
  }), entries.map((e, vi) => /*#__PURE__*/React.createElement("div", {
    key: vi,
    style: {
      position: 'relative',
      paddingInlineStart: 32,
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      insetInlineStart: 0,
      top: 7,
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: vi === 0 ? '#3D6FF5' : '#D0D4DF',
      border: '2.5px solid #fff',
      boxSizing: 'border-box'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 80,
    h: 28,
    r: 999
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: 160,
    h: 20
  }), e.badge && /*#__PURE__*/React.createElement(SkBone, {
    w: 54,
    h: 24,
    r: 999
  })), Array.from({
    length: e.items
  }).map((_, ii) => /*#__PURE__*/React.createElement("div", {
    key: ii,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(SkBone, {
    w: 60,
    h: 22,
    r: 999,
    style: {
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement(SkBone, {
    w: `${48 + ii * 11 % 32}%`,
    h: 16
  }))))))));
};
Object.assign(window, {
  SkBone,
  BlogSkeleton,
  ContactSkeleton,
  AboutSkeleton,
  SupportSkeleton,
  ChangelogSkeleton
});