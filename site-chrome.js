// SHARED SITE CHROME — responsive header + footer reused across all
// secondary pages (about / contact / support / blog / article).
// Mirrors the look of the "Bold Product" landing variation.

const SITE_MOBILE_BP = 760;
const useIsMobileSite = () => {
  const get = () => typeof window !== 'undefined' ? window.innerWidth < SITE_MOBILE_BP : false;
  const [m, setM] = React.useState(get);
  React.useEffect(() => {
    const on = () => setM(get());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return m;
};

// Canonical navigation — labels resolved via t() at render time
const SITE_NAV = [{
  key: 'features',
  tKey: 'nav.features',
  href: '/#features'
}, {
  key: 'blog',
  tKey: 'nav.blog',
  href: '/blog'
}, {
  key: 'about',
  tKey: 'nav.about',
  href: '/about'
}, {
  key: 'support',
  tKey: 'nav.support',
  href: '/support'
}, {
  key: 'contact',
  tKey: 'nav.contact',
  href: '/contact'
}];

// === HEADER ================================================================
const SiteHeader = ({
  active
}) => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const [menuOpen, setMenuOpen] = React.useState(false);
  if (isMobile) {
    return /*#__PURE__*/React.createElement("header", {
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
        maxWidth: 520,
        margin: '0 auto',
        padding: '0 20px',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "/",
      style: {
        textDecoration: 'none'
      }
    }, /*#__PURE__*/React.createElement(Wordmark, {
      size: 19
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "/#download",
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
        maxWidth: 520,
        margin: '0 auto',
        padding: '4px 20px 16px',
        borderTop: `1px solid ${BRAND.line}`
      }
    }, /*#__PURE__*/React.createElement("nav", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        paddingTop: 8
      }
    }, SITE_NAV.map(n => /*#__PURE__*/React.createElement("a", {
      key: n.key,
      href: n.href,
      style: {
        color: n.key === active ? BRAND.blue : BRAND.ink2,
        textDecoration: 'none',
        padding: '13px 12px',
        borderRadius: 10,
        fontSize: 15,
        fontWeight: n.key === active ? 800 : 600,
        background: n.key === active ? BRAND.blueSoft : 'transparent'
      }
    }, window.t(n.tKey)))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        marginTop: 10
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#",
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
    })))));
  }
  return /*#__PURE__*/React.createElement("header", {
    style: {
      padding: '18px 0',
      background: '#fff',
      borderBottom: `1px solid ${BRAND.line}`,
      position: 'sticky',
      top: 0,
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1340,
      margin: '0 auto',
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "/",
    style: {
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 2,
      padding: 4,
      background: '#F4F6FB',
      borderRadius: 999,
      fontSize: 13.5,
      fontWeight: 600
    }
  }, SITE_NAV.map(n => /*#__PURE__*/React.createElement("a", {
    key: n.key,
    href: n.href,
    style: {
      color: n.key === active ? BRAND.ink : BRAND.ink2,
      textDecoration: 'none',
      padding: '10px 18px',
      borderRadius: 999,
      background: n.key === active ? '#fff' : 'transparent',
      boxShadow: n.key === active ? '0 1px 3px rgba(11,16,32,.06)' : 'none'
    }
  }, window.t(n.tKey))))), /*#__PURE__*/React.createElement(LangPill, {
    variant: "b"
  }), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: BRAND.ink2,
      fontSize: 13.5,
      fontWeight: 600,
      textDecoration: 'none',
      padding: '10px 16px',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "login",
    size: 16
  }), " ", window.t('header.login')), /*#__PURE__*/React.createElement("a", {
    href: "/#download",
    style: {
      background: BRAND.blue,
      color: '#fff',
      fontSize: 14,
      fontWeight: 700,
      textDecoration: 'none',
      padding: '12px 22px',
      borderRadius: 999,
      boxShadow: `0 6px 14px -4px ${BRAND.blue}80`
    }
  }, window.t('header.download'))));
};

// === FOOTER ================================================================
const SiteFooter = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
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
  const footerSettings = seed.footer_settings || {};
  const contactData = seed.contact || {};
  const description = footerSettings.description || "نرم‌افزار جامع مدیریت کارگاه‌های خیاطی. از اندازه‌گیری تا تحویل، با شما در هر مرحله.";
  const demoBtn = footerSettings.demo_btn || {
    text: "درخواست دموی رایگان",
    link: "/contact",
    show: true,
    new_tab: false
  };
  const copyright = footerSettings.copyright || "© ۱۴۰۴ مگراز — تمام حقوق محفوظ است.";
  const creditText = footerSettings.credit_text || "شرکت چابک پرداز میران";
  const creditLink = footerSettings.credit_link || "https://cpmiran.ir";
  const creditShow = footerSettings.credit_show !== false;
  const defaultMenus = [{
    title: 'محصول',
    items: [['امکانات نرم‌افزار', '/#features'], ['دانلود', '/#download'], ['تغییرات نسخه‌ها', '/changelog'], ['بلاگ', '/blog'], ['نقشه‌ی راه', '/changelog#roadmap']].map(([label, link]) => ({
      label,
      link,
      new_tab: false
    }))
  }, {
    title: 'برای مشتریان',
    items: [['ورود به پنل', '#'], ['صفحه‌ی رهگیری سفارش', '#'], ['درخواست وبسایت', '/contact'], ['مرکز راهنما', '/support']].map(([label, link]) => ({
      label,
      link,
      new_tab: false
    }))
  }, {
    title: 'شرکت',
    items: [['درباره ما', '/about'], ['تماس با ما', '/contact'], ['بلاگ', '/blog'], ['پشتیبانی', '/support']].map(([label, link]) => ({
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
  if (isMobile) {
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        background: BRAND.ink,
        color: 'rgba(255,255,255,.7)',
        padding: '44px 0 28px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 520,
        margin: '0 auto',
        padding: '0 20px'
      }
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
        gridTemplateColumns: 'repeat(2,1fr)',
        gap: 24
      }
    }, menus.map((col, idx) => /*#__PURE__*/React.createElement("div", {
      key: idx
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        fontWeight: 700,
        color: '#fff',
        marginBottom: 14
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
      key: itemIdx
    }, /*#__PURE__*/React.createElement("a", {
      href: item.link,
      target: item.new_tab ? "_blank" : "_self",
      rel: item.new_tab ? "noopener noreferrer" : undefined,
      style: {
        color: 'rgba(255,255,255,.7)',
        textDecoration: 'none',
        fontSize: 13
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
    }), " ", mailChannel.val)), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 24,
        fontSize: 12,
        opacity: .8,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", null, copyright), creditShow && creditText && /*#__PURE__*/React.createElement("a", {
      href: creditLink,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "cpm-credit-link"
    }, /*#__PURE__*/React.createElement("em", {
      className: "cpm-credit-heart"
    }, "♥"), creditText))));
  }

  // Grid system dynamically adjusts template columns depending on the number of menus
  const gridColumns = `1.6fr ${'1fr '.repeat(menus.length)}1.4fr`;
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: BRAND.ink,
      color: 'rgba(255,255,255,.7)',
      padding: '80px 0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: '0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridColumns,
      gap: 50,
      paddingBottom: 56,
      borderBottom: '1px solid rgba(255,255,255,.08)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(LogoMark, {
    size: 32,
    color: BRAND.blue
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 800,
      color: '#fff',
      letterSpacing: '-0.02em'
    }
  }, "مگراز")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.75,
      margin: 0,
      maxWidth: 320
    }
  }, description), socials.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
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
      transition: 'all 0.2s',
      display: 'inline-block'
    },
    onMouseEnter: e => {
      e.currentTarget.style.background = 'rgba(255,255,255,.15)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = 'rgba(255,255,255,.05)';
    }
  }, s.label)))), menus.map((col, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: '#fff',
      marginBottom: 16,
      letterSpacing: '-0.01em'
    }
  }, col.title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, col.items.map((item, itemIdx) => /*#__PURE__*/React.createElement("li", {
    key: itemIdx
  }, /*#__PURE__*/React.createElement("a", {
    href: item.link,
    target: item.new_tab ? "_blank" : "_self",
    rel: item.new_tab ? "noopener noreferrer" : undefined,
    style: {
      color: 'rgba(255,255,255,.7)',
      textDecoration: 'none',
      fontSize: 13.5
    }
  }, item.label)))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: '#fff',
      marginBottom: 16
    }
  }, window.t('footer.contact')), /*#__PURE__*/React.createElement("div", {
    style: {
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
      marginTop: 6,
      padding: '10px 14px',
      background: BRAND.blue,
      color: '#fff',
      borderRadius: 10,
      fontSize: 13,
      fontWeight: 700,
      textDecoration: 'none',
      textAlign: 'center',
      transition: 'all 0.2s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.filter = 'brightness(1.1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.filter = 'none';
    }
  }, demoBtn.text || "درخواست دموی رایگان")))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 28,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: 12.5,
      flexWrap: 'wrap',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", null, copyright), creditShow && creditText && /*#__PURE__*/React.createElement("a", {
    href: creditLink,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "cpm-credit-link"
  }, /*#__PURE__*/React.createElement("em", {
    className: "cpm-credit-heart"
  }, "♥"), creditText))));
};

// === PAGE HERO (shared header band for secondary pages) ====================
const PageHero = ({
  eyebrow,
  title,
  subtitle,
  isMobile
}) => /*#__PURE__*/React.createElement("section", {
  style: {
    background: BRAND.blueTint,
    borderBottom: `1px solid ${BRAND.line}`,
    position: 'relative',
    overflow: 'hidden'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    top: -60,
    insetInlineStart: '50%',
    transform: 'translateX(50%)',
    width: 600,
    height: 420,
    background: `radial-gradient(closest-side, ${BRAND.blueSoft}, transparent)`,
    filter: 'blur(30px)',
    opacity: .85,
    pointerEvents: 'none'
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 820,
    margin: '0 auto',
    padding: isMobile ? '52px 20px' : '88px 32px',
    position: 'relative',
    textAlign: 'center'
  }
}, eyebrow && /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'inline-block',
    padding: '6px 14px',
    background: '#fff',
    border: `1px solid ${BRAND.line}`,
    color: BRAND.blue,
    fontSize: 12.5,
    fontWeight: 700,
    borderRadius: 999,
    marginBottom: 20
  }
}, eyebrow), /*#__PURE__*/React.createElement("h1", {
  style: {
    fontSize: isMobile ? 38 : 60,
    fontWeight: 800,
    letterSpacing: '-0.04em',
    lineHeight: 1.05,
    margin: 0,
    color: BRAND.ink,
    textWrap: 'balance'
  }
}, title), subtitle && /*#__PURE__*/React.createElement("p", {
  style: {
    fontSize: isMobile ? 16 : 19,
    color: BRAND.muted,
    lineHeight: 1.7,
    margin: '20px auto 0',
    maxWidth: 580
  }
}, subtitle)));
Object.assign(window, {
  useIsMobileSite,
  SITE_NAV,
  SiteHeader,
  SiteFooter,
  PageHero,
  SITE_MOBILE_BP
});