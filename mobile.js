// VARIATION B — MOBILE
// Purpose-built, reflowed mobile layout (not a scaled-down desktop).
// Single column, sticky top bar + slide-down menu, stacked sections,
// full-width touch targets, device frames sized to the viewport.

const VarBMobile = () => {
  const [openFaq, setOpenFaq] = React.useState(0);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [androidOpen, setAndroidOpen] = React.useState(false);
  const lang = useMegrazLang();
  React.useEffect(() => {
    const id = 'cpm-credit-styles';
    if (document.getElementById(id)) return;
    const s = document.createElement('style');
    s.id = id;
    s.textContent = `
      @keyframes cpm-heartbeat {
        0%,100% { transform: scale(1); }
        14%      { transform: scale(1.45); }
        28%      { transform: scale(1); }
        42%      { transform: scale(1.25); }
        56%      { transform: scale(1); }
      }
      @keyframes cpm-pulse-glow {
        0%,100% { text-shadow: 0 0 0px rgba(255,77,109,0); }
        50%     { text-shadow: 0 0 8px rgba(255,77,109,.65); }
      }
      .cpm-credit-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        text-decoration: none;
        color: rgba(255,255,255,.45);
        font-size: 12px;
        border-radius: 20px;
        padding: 3px 10px 3px 8px;
        transition: color .3s, background .3s, box-shadow .3s, letter-spacing .3s;
        position: relative;
        overflow: hidden;
      }
      .cpm-credit-link::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(120deg, transparent 30%, rgba(255,77,109,.12) 50%, transparent 70%);
        transform: translateX(-100%);
        transition: transform .6s ease;
      }
      .cpm-credit-link:hover::before { transform: translateX(100%); }
      .cpm-credit-link:hover {
        color: rgba(255,255,255,.92);
        background: rgba(255,77,109,.1);
        box-shadow: 0 0 0 1px rgba(255,77,109,.25);
        letter-spacing: .4px;
      }
      .cpm-credit-heart {
        display: inline-block;
        color: #ff4d6d;
        font-style: normal;
        line-height: 1;
        animation: cpm-heartbeat 2.4s ease-in-out infinite, cpm-pulse-glow 2.4s ease-in-out infinite;
        transition: transform .2s;
        will-change: transform;
      }
      .cpm-credit-link:hover .cpm-credit-heart {
        animation: cpm-heartbeat .7s ease-in-out infinite, cpm-pulse-glow .7s ease-in-out infinite;
      }
    `;
    document.head.appendChild(s);
  }, []);
  const seed = window.SEED || {};
  const hero = seed.hero || {
    title: 'خیاطی‌ت رو با مگراز مدیریت کن.',
    subtitle: 'نرم‌افزار کامل خیاطی روی ویندوز، اندروید و وب iOS — اندازه‌گیری، سفارش‌گیری و حسابداری. به‌علاوه یک وب‌سایت اختصاصی با نام و برند خودتان که مشتری از همان‌جا سفارش آنلاین ثبت می‌کند.',
    ctaPrimary: 'دانلود برای ویندوز'
  };
  const sections = seed.sections || {
    hero: true,
    features: true,
    screenshots: true,
    testimonials: true,
    pricing: true,
    downloads: true,
    blogTeaser: true,
    footer: true
  };
  const dbFeatures = seed.features || [];
  const defaultFeatures = [{
    i: 'ruler',
    tag: 'اندازه‌گیری',
    t: 'دفتر اندازه‌های دیجیتال، با تاریخچه و عکس.',
    d: 'به‌جای دفترهای کاغذی، تمام اندازه‌ها در پروفایل هر مشتری ذخیره می‌شوند. تاریخچه‌ی تغییرات را ببینید، عکس بپیوندید و اعضای خانواده را اضافه کنید.',
    color: '#FFE8DC',
    bullets: ['ثبت نامحدود مشتری و اندازه', 'تاریخچه‌ی کامل تغییرات', 'پروفایل اعضای خانواده']
  }, {
    i: 'shop',
    tag: 'فروشگاه پارچه',
    t: 'فروش پارچه با کسر خودکار از موجودی.',
    d: 'مدیریت کامل فروشگاه پارچه و اکسسوری: ثبت رنگ‌بندی، متراژ و قیمت‌های متفاوت. کسر خودکار از انبار و گزارش سود ناخالص هر کالا.',
    color: '#DCE9FF',
    bullets: ['کسر خودکار از انبار', 'قیمت‌گذاری مشتری و عمده', 'گزارش سود ناخالص هر کالا']
  }, {
    i: 'wallet',
    tag: 'حسابداری',
    t: 'گزارش مالی بدون نیاز به دانش حسابداری.',
    d: 'گزارش کامل از درآمد، بدهی مشتریان، دستمزد کارکنان، فاکتورها و حساب کلی کارگاه. تنها چیزی که نیاز دارید، یک نگاه روزانه است.',
    color: '#FFF1C2',
    bullets: ['درآمد و بدهی مشتریان', 'محاسبه‌ی دستمزد کارکنان', 'صدور فاکتور حرفه‌ای']
  }, {
    i: 'track',
    tag: 'رهگیری',
    t: 'صفحه‌ی رهگیری اختصاصی هر کارگاه.',
    d: 'به هر کارگاه یک لندینگ پیج اختصاصی می‌دهیم. مشتری با یک لینک مراحل سفارشش را رهگیری می‌کند — بدون نصب اپ.',
    color: '#DDF3E0',
    bullets: ['دامنه‌ی اختصاصی برای هر کارگاه', 'بدون نیاز به نصب اپ', 'پیامک خودکار با لینک رهگیری']
  }, {
    i: 'sms',
    tag: 'پیامک خودکار',
    t: 'مشتری همیشه از وضعیت سفارش باخبر است.',
    d: 'با هر تغییر وضعیت سفارش، پیامک حرفه‌ای به مشتری ارسال می‌شود. ثبت، کارگاه، آماده، تحویل — هرکدام پیامک قابل‌سفارشی‌سازی دارند.',
    color: '#F0E1FF',
    bullets: ['متن پیامک قابل سفارشی‌سازی', 'ارسال در هر مرحله‌ی سفارش', 'گزارش تحویل پیامک']
  }, {
    i: 'cloud',
    tag: 'ابری و چندزبانه',
    t: 'همه‌جا، هر زبان، روی هر دستگاه.',
    d: 'داده‌های شما در سرورهای ابری امن ذخیره می‌شوند. در فارسی، انگلیسی، عربی، کوردی و بلوچی قابل استفاده است.',
    color: '#FFE0E8',
    bullets: ['۵ زبان پشتیبانی‌شده', 'بک‌آپ خودکار روزانه', 'دسترسی از هر دستگاه']
  }];
  const activeFeatures = dbFeatures.length > 0 ? dbFeatures.filter(f => f.on).map(f => ({
    i: f.icon,
    tag: f.tag || (f.icon === 'ruler' ? 'اندازه‌گیری' : f.icon === 'shop' ? 'فروشگاه پارچه' : f.icon === 'wallet' ? 'حسابداری' : f.icon === 'track' ? 'رهگیری' : f.icon === 'sms' ? 'پیامک خودکار' : 'ابری و چندزبانه'),
    t: f.t,
    d: f.d,
    color: f.color || '#F0F2F5',
    bullets: f.bullets || [],
    image: f.image || ''
  })) : defaultFeatures;

  // Track viewport width so we can branch on tablet vs phone within
  // the same reflowed component.
  const [vw, setVw] = React.useState(typeof window !== 'undefined' ? window.innerWidth : 360);
  React.useEffect(() => {
    const on = () => setVw(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const isTablet = vw >= 760; // iPad-portrait and up
  const isWideTablet = vw >= 900; // larger tablets, landscape

  // Phone frame sized to viewport so it never overflows on small screens.
  const phoneW = isTablet ? 300 : Math.min(264, (typeof window !== 'undefined' ? window.innerWidth : 360) - 80);
  const phoneH = Math.round(phoneW * (538 / 264));

  // Use the shared SITE_NAV for consistent translation
  const NAV = SITE_NAV;
  const wrap = {
    maxWidth: isWideTablet ? 960 : isTablet ? 720 : 520,
    margin: '0 auto',
    padding: isTablet ? '0 32px' : '0 20px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      background: '#fff',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      direction: window.getLangDir(lang),
      color: BRAND.ink,
      letterSpacing: '-0.01em',
      overflowX: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(255,255,255,.92)',
      backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${BRAND.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      height: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    size: 19
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#download",
    className: "mg-btn-blue",
    style: {
      background: BRAND.blue,
      color: '#fff',
      fontSize: 13,
      fontWeight: 700,
      textDecoration: 'none',
      padding: '9px 16px',
      borderRadius: 999
    }
  }, window.t('header.download_short')), /*#__PURE__*/React.createElement("button", {
    onClick: () => setMenuOpen(o => !o),
    "aria-label": "منو",
    style: {
      width: 42,
      height: 42,
      borderRadius: 12,
      border: `1px solid ${BRAND.line}`,
      background: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 2,
      borderRadius: 2,
      background: BRAND.ink,
      transition: 'transform .2s',
      transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 2,
      borderRadius: 2,
      background: BRAND.ink,
      opacity: menuOpen ? 0 : 1,
      transition: 'opacity .2s'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 2,
      borderRadius: 2,
      background: BRAND.ink,
      transition: 'transform .2s',
      transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none'
    }
  })))), menuOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingBottom: 16,
      paddingTop: 4,
      borderTop: `1px solid ${BRAND.line}`
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      paddingTop: 8
    }
  }, NAV.map(n => /*#__PURE__*/React.createElement("a", {
    key: n.key,
    href: n.href,
    onClick: () => setMenuOpen(false),
    className: "mg-nav-link",
    style: {
      color: BRAND.ink2,
      textDecoration: 'none',
      padding: '13px 12px',
      borderRadius: 10,
      fontSize: 15,
      fontWeight: 600
    }
  }, window.t(n.tKey)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://admin.megraz.com/manager/login",
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      flex: 1,
      textAlign: 'center',
      color: BRAND.ink,
      fontSize: 14,
      fontWeight: 700,
      textDecoration: 'none',
      padding: '12px 0',
      borderRadius: 12,
      border: `1.5px solid ${BRAND.line}`,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "login",
    size: 16
  }), " ", window.t('header.login')), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(LangPill, {
    variant: "b"
  }))))), sections.hero && /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      paddingTop: 28,
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -40,
      insetInlineStart: '50%',
      transform: 'translateX(50%)',
      width: 480,
      height: 460,
      background: `radial-gradient(closest-side, ${BRAND.blueSoft}, transparent)`,
      filter: 'blur(24px)',
      opacity: .9,
      pointerEvents: 'none',
      zIndex: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 9,
      padding: '7px 13px',
      borderRadius: 999,
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      boxShadow: '0 4px 14px -4px rgba(11,16,32,.08)',
      fontSize: 11.5,
      fontWeight: 600,
      color: BRAND.ink2,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(PlatformLogo, {
    name: "windows",
    size: 13
  }), " ویندوز"), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 12,
      background: BRAND.line
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(PlatformLogo, {
    name: "android",
    size: 13
  }), " اندروید"), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 12,
      background: BRAND.line
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(PlatformLogo, {
    name: "apple",
    size: 13
  }), " iOS وب")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: isWideTablet ? 60 : isTablet ? 52 : 42,
      lineHeight: 1.06,
      fontWeight: 800,
      letterSpacing: '-0.04em',
      margin: 0,
      color: BRAND.ink,
      textWrap: 'balance'
    }
  }, window.renderTitle ? window.renderTitle(hero.title) : hero.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.7,
      color: BRAND.ink2,
      margin: '22px 0 0',
      fontWeight: 400
    }
  }, hero.subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 26
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#download",
    className: "mg-btn-primary",
    style: {
      background: BRAND.ink,
      color: '#fff',
      fontSize: 15,
      fontWeight: 700,
      padding: '15px 0',
      borderRadius: 14,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement(PlatformLogo, {
    name: "windows",
    size: 18
  }), " ", hero.ctaPrimary || 'دانلود برای ویندوز'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: undefined,
    onClick: e => {
      e.preventDefault();
      setAndroidOpen(true);
    },
    style: {
      flex: 1,
      background: '#fff',
      color: BRAND.ink,
      fontSize: 14.5,
      fontWeight: 700,
      padding: '14px 0',
      borderRadius: 14,
      textDecoration: 'none',
      border: `1.5px solid ${BRAND.line}`,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(PlatformLogo, {
    name: "android",
    size: 17
  }), " اندروید"), /*#__PURE__*/React.createElement("a", {
    href: "#download",
    style: {
      flex: 1,
      background: '#fff',
      color: BRAND.ink,
      fontSize: 14.5,
      fontWeight: 700,
      padding: '14px 0',
      borderRadius: 14,
      textDecoration: 'none',
      border: `1.5px solid ${BRAND.line}`,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(PlatformLogo, {
    name: "apple",
    size: 17
  }), " وب iOS"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, ['#FFB39A', '#A6CCFF', '#FFD27A', '#B3F0C7', '#E5B3FF'].map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: c,
      marginInlineStart: i === 0 ? 0 : -10,
      border: '3px solid #fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 12,
      fontWeight: 700,
      color: BRAND.ink
    }
  }, ['م', 'ع', 'ف', 'ح', 'س'][i]))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      color: '#F2A93B'
    }
  }, [1, 2, 3, 4, 5].map(n => /*#__PURE__*/React.createElement("svg", {
    key: n,
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2l3 7h7l-5.5 4.5L18 22l-6-4-6 4 1.5-8.5L2 9h7z"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: BRAND.ink,
      marginInlineStart: 4
    }
  }, fa('۴٫۸'))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: BRAND.muted,
      marginTop: 2
    }
  }, fa('۲٬۴۰۰'), "+ خیاطی فعال در ۵ کشور"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      marginTop: 44,
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      filter: 'drop-shadow(0 30px 44px rgba(11,16,32,.22))'
    }
  }, /*#__PURE__*/React.createElement(PhoneFrame, {
    width: phoneW,
    height: phoneH
  }, hero.imageMobile ? /*#__PURE__*/React.createElement("img", {
    src: hero.imageMobile,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement(RealAppHome, null)), /*#__PURE__*/React.createElement("div", {
    className: "mg-float",
    style: {
      position: 'absolute',
      top: 60,
      insetInlineStart: -16,
      background: '#fff',
      borderRadius: 13,
      padding: '9px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      boxShadow: '0 14px 30px -10px rgba(11,16,32,.22)',
      zIndex: 6,
      minWidth: 168
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mg-pulse",
    style: {
      width: 30,
      height: 30,
      borderRadius: 9,
      background: '#0E9E5C22',
      color: '#0E9E5C',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700
    }
  }, "سفارش آنلاین جدید"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      color: BRAND.muted
    }
  }, "از وب‌سایت · ", fa(2450), " هزار ت"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      display: 'grid',
      gridTemplateColumns: isTablet ? 'repeat(2,1fr)' : '1fr',
      gap: 10
    }
  }, (seed.key_points || [{
    icon: 'tag',
    t: 'وب‌سایت اختصاصی',
    d: 'با نام و برند خودتان'
  }, {
    icon: 'arrow',
    t: 'ثبت سفارش آنلاین',
    d: 'هم‌اکنون فعال'
  }, {
    icon: 'track',
    t: 'رهگیری زنده سفارش',
    d: 'برای مشتریان شما'
  }, {
    icon: 'ruler',
    t: 'اندازه‌گیری گرافیکی',
    d: 'نقشه‌ی بدن دقیق'
  }]).map(it => {
    const i = it.icon || it.i;
    return /*#__PURE__*/React.createElement("div", {
      key: it.t,
      className: "mg-keypoint",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 13,
        padding: '12px 14px',
        background: '#fff',
        border: `1px solid ${BRAND.line}`,
        borderRadius: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "mg-keypoint-icon",
      style: {
        width: 42,
        height: 42,
        borderRadius: 12,
        background: BRAND.blueSoft,
        color: BRAND.blue,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: i,
      size: 20
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 800,
        color: BRAND.ink
      }
    }, it.t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: BRAND.muted,
        marginTop: 1
      }
    }, it.d)));
  })))), sections.features && /*#__PURE__*/React.createElement("section", {
    id: "features",
    style: {
      padding: '56px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-block',
      padding: '6px 13px',
      background: BRAND.blueSoft,
      color: BRAND.blue,
      fontSize: 12,
      fontWeight: 700,
      borderRadius: 999,
      marginBottom: 16
    }
  }, "امکانات کلیدی"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 32,
      fontWeight: 800,
      letterSpacing: '-0.035em',
      lineHeight: 1.12,
      margin: 0
    }
  }, window.SEED?.brand?.name || 'مگراز', " ابزار اصلی که کار شما را عوض می‌کنند.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 44
    }
  }, activeFeatures.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.t
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      background: f.color,
      borderRadius: 999,
      fontSize: 11.5,
      fontWeight: 700,
      color: BRAND.ink,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: f.i,
    size: 13
  }), " ", f.tag), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 25,
      fontWeight: 800,
      letterSpacing: '-0.025em',
      lineHeight: 1.18,
      margin: '0 0 12px'
    }
  }, f.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: BRAND.muted,
      lineHeight: 1.75,
      margin: 0
    }
  }, f.d), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, f.bullets.map(b => /*#__PURE__*/React.createElement("div", {
    key: b,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      fontSize: 14,
      fontWeight: 600,
      color: BRAND.ink2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 17,
    color: BRAND.blue
  }), " ", b))), /*#__PURE__*/React.createElement("div", {
    className: "mg-feature-img",
    style: {
      marginTop: 22,
      borderRadius: 22,
      background: f.color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative',
      padding: f.image ? '0' : '28px 0',
      border: `1px solid ${BRAND.line}`,
      height: f.image ? 340 : 'auto'
    }
  }, f.image ? /*#__PURE__*/React.createElement("img", {
    src: f.image,
    alt: f.t,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, f.i === 'ruler' && /*#__PURE__*/React.createElement(PhoneFrame, {
    width: 230,
    height: 470
  }, /*#__PURE__*/React.createElement(MobileMeasure, null)), f.i === 'track' && /*#__PURE__*/React.createElement(PhoneFrame, {
    width: 230,
    height: 470
  }, /*#__PURE__*/React.createElement(MobileTrackingPage, null)), f.i === 'sms' && /*#__PURE__*/React.createElement(PhoneFrame, {
    width: 230,
    height: 470
  }, /*#__PURE__*/React.createElement(RealAppHome, null)), f.i === 'shop' && /*#__PURE__*/React.createElement(PhoneFrame, {
    width: 230,
    height: 470
  }, /*#__PURE__*/React.createElement(MobileShop, null)), f.i === 'wallet' && /*#__PURE__*/React.createElement(PhoneFrame, {
    width: 230,
    height: 470
  }, /*#__PURE__*/React.createElement(MobileWallet, null)), f.i === 'cloud' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 10,
      justifyContent: 'center',
      padding: '0 24px'
    }
  }, LANGS.map((l, n) => /*#__PURE__*/React.createElement("div", {
    key: l.code,
    style: {
      background: '#fff',
      borderRadius: 13,
      padding: '11px 16px',
      fontSize: 14,
      fontWeight: 700,
      color: BRAND.ink,
      letterSpacing: '-0.01em',
      boxShadow: '0 10px 24px -10px rgba(11,16,32,.2)',
      transform: `rotate(${n % 2 === 0 ? -3 : 3}deg)`
    }
  }, l.label))), !['ruler', 'track', 'sms', 'shop', 'wallet', 'cloud'].includes(f.i) && /*#__PURE__*/React.createElement(PhoneFrame, {
    width: 230,
    height: 470
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '24px 18px',
      background: '#fff',
      direction: 'rtl',
      textAlign: 'right',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      borderBottom: '1px solid #F0F2F5',
      paddingBottom: 14,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: f.color || BRAND.blueSoft,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: BRAND.blue
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: f.i,
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: BRAND.ink
    }
  }, f.tag || 'امکانات'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: BRAND.muted,
      marginTop: 2
    }
  }, "مگراز سیستم"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      color: BRAND.ink,
      lineHeight: 1.45
    }
  }, f.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: BRAND.muted,
      lineHeight: 1.7
    }
  }, f.d), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 14
    }
  }, f.bullets && f.bullets.map(b => /*#__PURE__*/React.createElement("div", {
    key: b,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 12.5,
      fontWeight: 600,
      color: BRAND.ink2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 15,
    color: BRAND.blue
  }), " ", b)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: BRAND.blueSoft,
      borderRadius: 12,
      padding: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      color: BRAND.blue,
      fontSize: 12.5,
      fontWeight: 800
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: f.i,
    size: 15
  }), " شروع کار با ", f.tag || 'این بخش')))))))))), sections.toolsGrid !== false && /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '56px 0',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 29,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0,
      lineHeight: 1.15
    }
  }, seed.tools_section?.title || '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.'), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14.5,
      color: BRAND.muted,
      marginTop: 10
    }
  }, seed.tools_section?.subtitle || 'هرچه یک کارگاه خیاطی برای رشد نیاز دارد.')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isTablet ? 'repeat(3,1fr)' : 'repeat(2,1fr)',
      gap: 1,
      background: BRAND.line,
      borderRadius: 16,
      overflow: 'hidden',
      border: `1px solid ${BRAND.line}`
    }
  }, (seed.tools && seed.tools.length > 0 ? seed.tools.filter(t => t.on) : [{
    icon: 'ruler',
    title: 'دفتر ثبت اندازه‌ها'
  }, {
    icon: 'shop',
    title: 'مدیریت فروش و موجودی'
  }, {
    icon: 'users',
    title: 'ردیابی کارکرد کارکنان'
  }, {
    icon: 'archive',
    title: 'بایگانی هوشمند سفارش'
  }, {
    icon: 'tag',
    title: 'تگ‌گذاری حرفه‌ای سفارش'
  }, {
    icon: 'barcode',
    title: 'پردازش گروهی با بارکد'
  }, {
    icon: 'history',
    title: 'تاریخچه اندازه‌گیری'
  }, {
    icon: 'track',
    title: 'رهگیری مراحل سفارش'
  }, {
    icon: 'sms',
    title: 'ارسال پیامک خودکار'
  }, {
    icon: 'report',
    title: 'گزارش حسابداری مالی'
  }, {
    icon: 'calendar',
    title: 'مدیریت تاریخ تحویل'
  }, {
    icon: 'users',
    title: 'پروفایل اعضای خانواده'
  }, {
    icon: 'camera',
    title: 'ثبت عکس و یادداشت'
  }, {
    icon: 'invoice',
    title: 'گزارش‌گیری فروش کامل'
  }, {
    icon: 'handshake',
    title: 'تسویه حساب و تحویل'
  }, {
    icon: 'design',
    title: 'تعریف مدل سفارش'
  }]).map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "mg-tool-card",
    style: {
      background: '#fff',
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mg-tool-icon",
    style: {
      width: 34,
      height: 34,
      borderRadius: 9,
      background: BRAND.blueSoft,
      color: BRAND.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: f.icon,
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.3
    }
  }, f.title)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '56px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-block',
      padding: '6px 13px',
      background: BRAND.blueSoft,
      color: BRAND.blue,
      fontSize: 12,
      fontWeight: 700,
      borderRadius: 999,
      marginBottom: 16
    }
  }, "مشتریان ما"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 29,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0,
      lineHeight: 1.15
    }
  }, "هر کارگاه، یک سایت اختصاصی."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14.5,
      color: BRAND.muted,
      marginTop: 10,
      lineHeight: 1.7
    }
  }, "به هر مجموعه‌ی خیاطی یک لندینگ پیج و صفحه‌ی رهگیری اختصاصی می‌دهیم — برند شما، دامنه‌ی شما.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isWideTablet ? 'repeat(4,1fr)' : 'repeat(2,1fr)',
      gap: 12
    }
  }, (() => {
    const active = window.SEED && window.SEED.customers ? window.SEED.customers.filter(x => x.on) : [];
    return active.length > 0 ? active : [{
      id: 'demo1',
      n: 'مزون آرا',
      d: 'aram.megraz.com',
      city: 'تهران',
      c: '#FFE8DC',
      t: 'لباس‌های مجلسی'
    }, {
      id: 'demo2',
      n: 'خیاطی مجد',
      d: 'majd.megraz.com',
      city: 'سنندج',
      c: '#DCE9FF',
      t: 'لباس کوردی'
    }, {
      id: 'demo3',
      n: 'پوشاک کاسپین',
      d: 'caspian.megraz.com',
      city: 'رشت',
      c: '#DDF3E0',
      t: 'تخصص پارچه'
    }, {
      id: 'demo4',
      n: 'مزون بانو',
      d: 'banu.megraz.com',
      city: 'مشهد',
      c: '#FFF1C2',
      t: 'مانتو و شومیز'
    }];
  })().map(c => {
    const siteUrl = c.url || (c.d ? 'https://' + c.d : null);
    return /*#__PURE__*/React.createElement("a", {
      key: c.id || c.n,
      href: siteUrl || undefined,
      target: siteUrl ? "_blank" : undefined,
      rel: siteUrl ? "noopener noreferrer" : undefined,
      className: "mg-customer-card",
      style: {
        textDecoration: 'none',
        color: 'inherit',
        display: 'block',
        background: '#fff',
        border: `1px solid ${BRAND.line}`,
        borderRadius: 16,
        overflow: 'hidden',
        cursor: siteUrl ? 'pointer' : 'default'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 104,
        background: c.c,
        padding: '14px 14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 32,
        height: 32,
        borderRadius: 9,
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: 13,
        color: BRAND.ink
      }
    }, c.n.split(' ').pop()[0]), /*#__PURE__*/React.createElement(Icon, {
      name: "arrow",
      size: 15,
      color: BRAND.ink
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 800,
        letterSpacing: '-0.02em'
      }
    }, c.n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: BRAND.ink2,
        marginTop: 2,
        fontFamily: 'ui-monospace,monospace',
        direction: 'ltr',
        textAlign: 'right'
      }
    }, c.d))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '10px 14px',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 11,
        color: BRAND.muted
      }
    }, /*#__PURE__*/React.createElement("span", null, c.city), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 700,
        color: BRAND.ink2
      }
    }, c.t)));
  })), /*#__PURE__*/React.createElement("a", {
    href: "https://admin.megraz.com/register",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "mg-btn-dark",
    style: {
      marginTop: 18,
      background: BRAND.ink,
      color: '#fff',
      padding: '15px 0',
      borderRadius: 999,
      fontSize: 14.5,
      fontWeight: 700,
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, "درخواست وبسایت اختصاصی ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow",
    size: 16
  })))), /*#__PURE__*/React.createElement(BlogTeaser, {
    isMobile: true
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '52px 0',
      background: '#FAFBFD'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 29,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0
    }
  }, "سوالات متداول"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14.5,
      color: BRAND.muted,
      marginTop: 10
    }
  }, "پاسخ به پرتکرارترین سوال‌های شما.")), (window.SEED && window.SEED.faqs && window.SEED.faqs.length > 0 ? window.SEED.faqs.map(f => [f.q, f.a]) : [['آیا برای استفاده از مگراز نیاز به نصب نرم‌افزار خاصی هست؟', 'خیر. مگراز روی اندروید، ویندوز و نسخه‌ی وب iOS اجرا می‌شود. اطلاعات شما در فضای ابری ذخیره می‌شود و از هر دستگاهی قابل دسترسی است.'], ['آیا اطلاعات کارگاه من امن است؟', 'بله. تمام داده‌ها روی سرورهای ابری امن با رمزنگاری انتها به انتها ذخیره می‌شوند. بک‌آپ خودکار روزانه گرفته می‌شود.'], ['آیا می‌توانم با چند کارمند به‌طور همزمان استفاده کنم؟', 'بله. می‌توانید برای هر کارمند یک حساب با سطح دسترسی مشخص ایجاد کنید. عملکرد هر نفر در گزارش‌ها قابل پیگیری است.'], ['آیا از لباس‌های محلی مانند بلوچی و کوردی پشتیبانی می‌شود؟', 'بله. مگراز برای فرهنگ‌های مختلف ایران طراحی شده و قالب‌های اندازه‌گیری ویژه‌ی لباس‌های بلوچی، کوردی، عربی، ترکمن و سفارشی دارد.'], ['آیا می‌توانم پنل رهگیری مشتری اختصاصی داشته باشم؟', 'بله. به هر کارگاه یک زیردامنه و صفحه‌ی لندینگ اختصاصی می‌دهیم. مشتری شما با لینک پیامک‌شده می‌تواند مراحل سفارشش را پیگیری کند.'], ['روی آیفون چطور از مگراز استفاده کنم؟', 'نسخه‌ی وب iOS هم‌اکنون فعال است. کافی است وب‌اپ مگراز را در Safari باز کنید و آن را به صفحه‌ی اصلی اضافه کنید.']]).map(([q, a], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    onClick: () => setOpenFaq(openFaq === i ? -1 : i),
    style: {
      background: '#fff',
      borderRadius: 14,
      border: `1px solid ${BRAND.line}`,
      marginBottom: 10,
      cursor: 'pointer',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mg-faq-row",
    style: {
      padding: '16px 16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.4
    }
  }, q), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      background: openFaq === i ? BRAND.ink : BRAND.blueSoft,
      color: openFaq === i ? '#fff' : BRAND.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      transition: 'all .25s cubic-bezier(.16,1,.3,1)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      lineHeight: 1,
      transition: 'transform .25s ease',
      transform: openFaq === i ? 'rotate(180deg)' : 'none',
      display: 'inline-block'
    }
  }, openFaq === i ? '−' : '+'))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: openFaq === i ? '400px' : 0,
      overflow: 'hidden',
      transition: 'max-height 0.32s cubic-bezier(.16,1,.3,1), opacity 0.22s ease',
      opacity: openFaq === i ? 1 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 18px',
      fontSize: 13.5,
      color: BRAND.muted,
      lineHeight: 1.75
    }
  }, a)))))), sections.downloads && /*#__PURE__*/React.createElement("section", {
    id: "download",
    style: {
      padding: '52px 0',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: `linear-gradient(135deg, ${BRAND.blue} 0%, ${BRAND.blueDeep} 100%)`,
      borderRadius: 24,
      padding: '40px 22px',
      color: '#fff',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      top: -30,
      insetInlineStart: -30,
      opacity: .08
    },
    width: "180",
    height: "180",
    viewBox: "0 0 64 64"
  }, /*#__PURE__*/React.createElement(LogoMark, {
    size: 180,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      fontWeight: 700,
      opacity: .8,
      letterSpacing: '0.05em',
      marginBottom: 12
    }
  }, "دانلود مگراز"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 30,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0,
      lineHeight: 1.1,
      color: '#fff'
    }
  }, "روی هر دستگاهی، با یک کلیک."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14.5,
      opacity: .85,
      marginTop: 12,
      lineHeight: 1.7
    }
  }, window.SEED?.download_settings?.top_message || "اندروید، ویندوز، نسخه‌ی وب iOS و رابط پرینتر — همه آماده‌ی استفاده."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isTablet ? 'repeat(2,1fr)' : '1fr',
      gap: 12,
      marginTop: 22
    }
  }, DOWNLOAD_ITEMS.map(d => {
    const isAndroid = d.id === 'android';
    const isPrinter = d.id === 'printer';
    return /*#__PURE__*/React.createElement("div", {
      key: d.id,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: isAndroid ? undefined : d.href || (isPrinter ? d.guide : '#'),
      onClick: isAndroid ? e => {
        e.preventDefault();
        setAndroidOpen(true);
      } : undefined,
      target: isAndroid ? undefined : "_blank",
      rel: isAndroid ? undefined : "noopener noreferrer",
      className: d.soon ? '' : 'mg-dl-card',
      style: {
        background: d.soon ? 'rgba(255,255,255,.08)' : '#fff',
        color: d.soon ? '#fff' : BRAND.ink,
        border: d.soon ? '1px dashed rgba(255,255,255,.3)' : 'none',
        borderRadius: 14,
        padding: '14px 16px',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 13,
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 42,
        height: 42,
        borderRadius: 10,
        background: d.soon ? 'rgba(255,255,255,.1)' : '#F4F6FB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(PlatformLogo, {
      name: d.logo,
      size: 24
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        opacity: .65,
        fontWeight: 600,
        whiteSpace: 'nowrap'
      }
    }, d.soon ? 'بزودی در دسترس' : isAndroid ? 'مستقیم یا کافه‌بازار' : isPrinter ? 'راهنمای نصب' : 'دانلود برای'), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 800,
        marginTop: 1,
        letterSpacing: '-0.01em'
      }
    }, d.label.replace('دانلود برای ', '').replace(' · بزودی', '')), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        opacity: .6,
        marginTop: 1,
        direction: 'ltr',
        textAlign: 'right'
      }
    }, d.sub)), isAndroid && /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: BRAND.ink,
      strokeWidth: "2.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: {
        flexShrink: 0,
        opacity: .5
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M6 9l6 6 6-6"
    })), isPrinter && /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: BRAND.ink,
      strokeWidth: "2.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: {
        flexShrink: 0,
        opacity: .5
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9 6l6 6-6 6"
    }))), d.prereq && /*#__PURE__*/React.createElement("a", {
      href: PREREQ_GUIDE_HREF,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        fontSize: 11,
        color: 'rgba(255,255,255,.75)',
        textDecoration: 'none',
        padding: '0 3px'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "info",
      size: 12,
      color: "rgba(255,255,255,.75)"
    }), "پیش‌نیاز نصب دارد — مشاهده راهنما"), isPrinter && d.href && d.guide && /*#__PURE__*/React.createElement("a", {
      href: d.guide,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        fontSize: 11,
        color: 'rgba(255,255,255,.75)',
        textDecoration: 'none',
        padding: '0 3px'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "list",
      size: 12,
      color: "rgba(255,255,255,.75)"
    }), "مشاهده راهنمای نصب"));
  }))))), /*#__PURE__*/React.createElement(AndroidSourcePicker, {
    open: androidOpen,
    onClose: () => setAndroidOpen(false)
  })), (() => {
    const footerSettings = seed.footer_settings || {};
    const contactData = seed.contact || {};
    const description = footerSettings.description || "نرم‌افزار جامع مدیریت کارگاه‌های خیاطی. از اندازه‌گیری تا تحویل، با شما در هر مرحله.";
    const demoBtn = footerSettings.demo_btn || {
      text: "درخواست دموی رایگان",
      link: "/contact",
      show: true,
      new_tab: false
    };
    const defaultMenus = [{
      title: 'محصول',
      items: [['امکانات نرم‌افزار', '/#features'], ['دانلود', '/#download'], ['تغییرات نسخه‌ها', '/changelog'], ['نقشه‌ی راه', '/changelog#roadmap']].map(([label, link]) => ({
        label,
        link,
        new_tab: false
      }))
    }, {
      title: 'برای مشتریان',
      items: [['ورود به پنل', '#'], ['رهگیری سفارش', '#'], ['درخواست وبسایت', '/contact'], ['مرکز راهنما', '/support']].map(([label, link]) => ({
        label,
        link,
        new_tab: false
      }))
    }, {
      title: 'شرکت',
      items: [['درباره ما', '/about'], ['تماس با ما', '/contact'], ['بلاگ', '/blog'], ['فرصت‌های شغلی', '#']].map(([label, link]) => ({
        label,
        link,
        new_tab: false
      }))
    }, {
      title: 'پشتیبانی',
      items: [['مرکز راهنما', '/support'], ['آموزش‌های ویدئویی', '#'], ['وضعیت سرویس', '#'], ['تماس با ما', '/contact']].map(([label, link]) => ({
        label,
        link,
        new_tab: false
      }))
    }];
    const menus = footerSettings.menus || defaultMenus;
    const defaultChannels = [{
      key: 'phone',
      ic: 'phone',
      label: 'تلفن گویا',
      val: '۰۲۱ ۲۸۴۲ ۸۴۴۸',
      on: true
    }, {
      key: 'mail',
      ic: 'mail',
      label: 'ایمیل پشتیبانی',
      val: 'support@megraz.com',
      on: true
    }, {
      key: 'telegram',
      ic: 'chat',
      label: 'تلگرام',
      val: '@megraz_support',
      on: true
    }, {
      key: 'instagram',
      ic: 'chat',
      label: 'اینستاگرام',
      val: 'megraz_official',
      on: true
    }, {
      key: 'whatsapp',
      ic: 'chat',
      label: 'واتساپ',
      val: '+98 21 2842 8448',
      on: true
    }, {
      key: 'youtube',
      ic: 'video',
      label: 'یوتیوب',
      val: 'megraz_channel',
      on: true
    }];
    const channels = contactData.channels || defaultChannels;
    const socials = channels.filter(c => ['telegram', 'instagram', 'whatsapp', 'youtube', 'eitaa', 'bale'].includes(c.key) && c.on && c.val);
    const resolveSocialLink = (key, val) => {
      if (!val) return '#';
      if (val.startsWith('http://') || val.startsWith('https://')) return val;
      const clean = val.replace(/^@/, '');
      switch (key) {
        case 'telegram':
          return `https://t.me/${clean}`;
        case 'instagram':
          return `https://instagram.com/${clean}`;
        case 'whatsapp':
          return `https://wa.me/${clean.replace(/[\s\+]/g, '')}`;
        case 'youtube':
          return `https://youtube.com/${clean}`;
        case 'eitaa':
          return `https://eitaa.com/${clean}`;
        case 'bale':
          return `https://ble.ir/${clean}`;
        default:
          return '#';
      }
    };
    const phoneChannel = channels.find(c => c.key === 'phone') || {
      val: contactData.phone || "۰۲۱-۹۱۰۰۸۱۲۳",
      on: true
    };
    const mailChannel = channels.find(c => c.key === 'mail') || {
      val: contactData.email || "hello@megraz.com",
      on: true
    };
    const displayedMenus = menus.slice(0, isTablet ? 4 : 2);
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        background: BRAND.ink,
        color: 'rgba(255,255,255,.7)',
        padding: '44px 0 28px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement(LogoMark, {
      size: 30,
      color: BRAND.blue
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 22,
        fontWeight: 800,
        color: '#fff',
        letterSpacing: '-0.02em'
      }
    }, "مگراز")), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13.5,
        lineHeight: 1.75,
        margin: 0
      }
    }, description), socials.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18,
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }
    }, socials.map(s => /*#__PURE__*/React.createElement("a", {
      key: s.key,
      href: resolveSocialLink(s.key, s.val),
      target: "_blank",
      rel: "noopener noreferrer",
      style: {
        padding: '8px 14px',
        borderRadius: 999,
        background: 'rgba(255,255,255,.05)',
        fontSize: 12,
        fontWeight: 600,
        color: '#fff',
        textDecoration: 'none',
        display: 'inline-block'
      }
    }, s.label))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 28,
        display: 'grid',
        gridTemplateColumns: isTablet ? 'repeat(4,1fr)' : 'repeat(2,1fr)',
        gap: 24
      }
    }, displayedMenus.map((col, idx) => /*#__PURE__*/React.createElement("div", {
      key: idx
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        fontWeight: 700,
        color: '#fff',
        marginBottom: 14,
        letterSpacing: '-0.01em'
      }
    }, col.title), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 11
      }
    }, col.items.map((item, itemIdx) => /*#__PURE__*/React.createElement("li", {
      key: itemIdx,
      style: {
        fontSize: 13
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: item.link,
      target: item.new_tab ? "_blank" : "_self",
      rel: item.new_tab ? "noopener noreferrer" : undefined,
      className: "mg-footer-link",
      style: {
        color: 'inherit',
        textDecoration: 'none'
      }
    }, item.label))))))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 28,
        paddingTop: 22,
        borderTop: '1px solid rgba(255,255,255,.08)',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        fontSize: 13.5
      }
    }, phoneChannel.on && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 15,
      color: BRAND.blue
    }), " ", fa(phoneChannel.val)), mailChannel.on && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 15,
      color: BRAND.blue
    }), " ", mailChannel.val), demoBtn.show !== false && /*#__PURE__*/React.createElement("a", {
      href: demoBtn.link || "/contact",
      target: demoBtn.new_tab ? "_blank" : "_self",
      rel: demoBtn.new_tab ? "noopener noreferrer" : undefined,
      style: {
        marginTop: 4,
        padding: '13px 14px',
        background: BRAND.blue,
        color: '#fff',
        borderRadius: 12,
        fontSize: 14,
        fontWeight: 700,
        textDecoration: 'none',
        textAlign: 'center'
      }
    }, demoBtn.text || "درخواست دموی رایگان")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 24,
        fontSize: 12,
        opacity: .8,
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", null, footerSettings.copyright || "© ۱۴۰۴ مگراز — تمام حقوق محفوظ است."), lang === 'fa' && footerSettings.credit_show !== false && (footerSettings.credit_text || "شرکت چابک پرداز میران") && /*#__PURE__*/React.createElement("a", {
      href: footerSettings.credit_link || "https://cpmiran.ir",
      target: "_blank",
      rel: "noopener noreferrer",
      className: "cpm-credit-link",
      style: {
        alignSelf: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement("em", {
      className: "cpm-credit-heart"
    }, "♥"), footerSettings.credit_text || "شرکت چابک پرداز میران"))));
  })());
};
window.VarBMobile = VarBMobile;