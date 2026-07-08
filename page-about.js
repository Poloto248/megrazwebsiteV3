// ABOUT PAGE — story, values, stats, team placeholders. Responsive.

const AboutPage = () => {
  const isMobile = useIsMobileSite();
  const wrap = {
    maxWidth: 1100,
    margin: '0 auto',
    padding: isMobile ? '0 20px' : '0 32px'
  };

  // Load dynamic data from window.SEED
  const aboutData = window.SEED && window.SEED.page_about || {
    heroTitle: 'ساخته‌شده برای خیاط‌ها، در کنار خیاط‌ها',
    heroDesc: 'مگراز با یک هدف ساده شروع شد: کاری کنیم که مدیریت یک کارگاه خیاطی به‌اندازه‌ی دوختن یک لباس، لذت‌بخش و دقیق باشد.',
    story: 'مگراز در سال ۱۴۰۰ با هدف ساده‌سازی روند کاری کارگاه‌های خیاطی متولد شد. تیم ما متشکل از طراحان، توسعه‌دهندگان و خیاطان حرفه‌ای است که سال‌ها در این صنعت فعالیت کرده‌اند. تصمیم گرفتیم ابزاری بسازیم که خیاط‌ها واقعاً دوستش داشته باشند — ساده، سریع و متناسب با فرهنگ و زبان‌های مختلف ایران. امروز مگراز در کنار هزاران کارگاه در پنج کشور است.',
    team: [{
      id: 't1',
      name: 'علی محمدی',
      role: 'هم‌بنیان‌گذار و مدیرعامل',
      bio: 'با ۱۲ سال تجربه در توسعهٔ نرم‌افزار B2B'
    }, {
      id: 't2',
      name: 'سحر کریمی',
      role: 'هم‌بنیان‌گذار و سرپرست محصول',
      bio: 'طراح محصول؛ پیش از مگراز در دو استارت‌آپ پوشاک کار کرده.'
    }, {
      id: 't3',
      name: 'حسین قاسمی',
      role: 'سرپرست تیم پشتیبانی',
      bio: 'سال‌ها صاحب کارگاه خیاطی در مشهد بوده.'
    }, {
      id: 't4',
      name: 'مریم احمدی',
      role: 'نویسندهٔ ارشد محتوا',
      bio: 'تخصص در آموزش‌های گام‌به‌گام نرم‌افزاری'
    }],
    values: [{
      id: 'v1',
      t: 'سادگی',
      d: 'پیچیدگی را پشت پرده نگه می‌داریم.'
    }, {
      id: 'v2',
      t: 'احترام به وقت کاربر',
      d: 'هر کلیک باید ارزش داشته باشد.'
    }, {
      id: 'v3',
      t: 'پشتیبانی واقعی',
      d: 'تیکت‌های شما کمتر از ۱ ساعت پاسخ داده می‌شود.'
    }]
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      background: '#fff',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      direction: 'rtl',
      color: BRAND.ink,
      letterSpacing: '-0.01em',
      overflowX: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    active: "about"
  }), /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "درباره مگراز",
    title: aboutData.heroTitle,
    subtitle: aboutData.heroDesc,
    isMobile: isMobile
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 48 : 88,
      paddingBottom: isMobile ? 12 : 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: isMobile ? 28 : 60,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-block',
      padding: '6px 14px',
      background: BRAND.blueSoft,
      color: BRAND.blue,
      fontSize: 12.5,
      fontWeight: 700,
      borderRadius: 999,
      marginBottom: 18
    }
  }, "داستان ما"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 28 : 40,
      fontWeight: 800,
      letterSpacing: '-0.035em',
      lineHeight: 1.15,
      margin: '0 0 18px'
    }
  }, "از یک دفتر کاغذی تا یک پلتفرم کامل"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: isMobile ? 15.5 : 17,
      color: BRAND.muted,
      lineHeight: 1.85,
      margin: 0,
      whiteSpace: 'pre-line'
    }
  }, aboutData.story)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: isMobile ? 240 : 360,
      borderRadius: 24,
      background: BRAND.blueTint,
      border: `1px solid ${BRAND.line}`,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      bottom: -40,
      insetInlineStart: -30,
      opacity: .12
    },
    width: "280",
    height: "280",
    viewBox: "0 0 64 64"
  }, /*#__PURE__*/React.createElement(LogoMark, {
    size: 280,
    color: BRAND.blue
  })), /*#__PURE__*/React.createElement(LogoMark, {
    size: isMobile ? 90 : 130,
    color: BRAND.blue
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 44 : 72,
      paddingBottom: isMobile ? 44 : 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)',
      gap: isMobile ? 12 : 20
    }
  }, (aboutData.stats || [{
    id: 'as1',
    value: fa('۲٬۴۰۰') + '+',
    label: 'کارگاه فعال'
  }, {
    id: 'as2',
    value: fa('۵'),
    label: 'کشور'
  }, {
    id: 'as3',
    value: fa('۵'),
    label: 'زبان پشتیبانی'
  }, {
    id: 'as4',
    value: fa('۴٫۸'),
    label: 'امتیاز کاربران'
  }]).map(s => /*#__PURE__*/React.createElement("div", {
    key: s.id || s.label,
    className: "mg-card sr",
    style: {
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 18,
      padding: isMobile ? '20px 16px' : '28px 24px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: isMobile ? 30 : 44,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      color: BRAND.blue
    }
  }, s.value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: isMobile ? 12.5 : 14,
      color: BRAND.muted,
      marginTop: 6,
      fontWeight: 600
    }
  }, s.label))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: '#FAFBFD',
      borderBlock: `1px solid ${BRAND.line}`,
      padding: isMobile ? '48px 0' : '88px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: isMobile ? 28 : 48
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 28 : 40,
      fontWeight: 800,
      letterSpacing: '-0.035em',
      margin: 0
    }
  }, "به چه چیزهایی باور داریم")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)',
      gap: isMobile ? 14 : 24
    }
  }, aboutData.values && aboutData.values.map(v => /*#__PURE__*/React.createElement("div", {
    key: v.t || v.id,
    className: "mg-tool-card sr",
    style: {
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 18,
      padding: isMobile ? '22px 20px' : '30px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mg-tool-icon",
    style: {
      width: 48,
      height: 48,
      borderRadius: 13,
      background: BRAND.blueSoft,
      color: BRAND.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: v.i || 'spark',
    size: 24
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 19,
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: '0 0 10px'
    }
  }, v.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14.5,
      color: BRAND.muted,
      lineHeight: 1.75,
      margin: 0
    }
  }, v.d)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 48 : 88,
      paddingBottom: isMobile ? 48 : 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: isMobile ? 28 : 48
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 28 : 40,
      fontWeight: 800,
      letterSpacing: '-0.035em',
      margin: 0
    }
  }, "اعضای تیم ما")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(4,1fr)',
      gap: 20
    }
  }, aboutData.team && aboutData.team.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.id,
    className: "mg-card sr",
    style: {
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 18,
      padding: '28px 20px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: '50%',
      background: BRAND.blueSoft,
      color: BRAND.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 18,
      fontWeight: 800,
      marginBottom: 14
    }
  }, m.name ? m.name.charAt(0) : 'م'), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      margin: '0 0 4px',
      color: BRAND.ink
    }
  }, m.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: BRAND.blue,
      fontWeight: 700,
      marginBottom: 10
    }
  }, m.role), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: BRAND.muted,
      lineHeight: 1.7,
      margin: 0
    }
  }, m.bio))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingBottom: isMobile ? 48 : 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.blueDeep})`,
      borderRadius: 24,
      padding: isMobile ? '34px 24px' : '56px 56px',
      color: '#fff',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 26 : 38,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0
    }
  }, "به جمع هزاران خیاط بپیوندید"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15.5,
      opacity: .9,
      margin: '14px 0 24px',
      lineHeight: 1.7
    }
  }, "همین امروز کارگاه‌تان را با مگراز دیجیتال کنید."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "/#download",
    className: "mg-cta-white",
    style: {
      background: '#fff',
      color: BRAND.blue,
      fontSize: 15,
      fontWeight: 800,
      padding: '14px 28px',
      borderRadius: 13,
      textDecoration: 'none'
    }
  }, "دانلود رایگان"), /*#__PURE__*/React.createElement("a", {
    href: "/contact",
    className: "mg-cta-glass",
    style: {
      background: 'rgba(255,255,255,.12)',
      color: '#fff',
      fontSize: 15,
      fontWeight: 700,
      padding: '14px 28px',
      borderRadius: 13,
      textDecoration: 'none',
      border: '1px solid rgba(255,255,255,.25)'
    }
  }, "تماس با ما")))), /*#__PURE__*/React.createElement(SiteFooter, null));
};
window.AboutPage = AboutPage;