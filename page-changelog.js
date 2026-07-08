// CHANGELOG PAGE — version history without dates.
// Goal: convey that the product is shipping constantly, with a sense of
// momentum. No calendar dates anywhere — versions stand alone.

const DEFAULT_CHANGELOG = [{
  version: '۴٫۲٫۱',
  latest: true,
  title: 'بهبودهای سرعت و پایداری',
  items: [{
    t: 'feature',
    x: 'افزودن چند عکس به اندازه‌گیری هر مشتری'
  }, {
    t: 'improvement',
    x: 'سرعت بارگذاری لیست سفارش‌ها ۴۰٪ افزایش یافت'
  }, {
    t: 'improvement',
    x: 'بهینه‌سازی مصرف حافظه در نسخه‌ی اندروید'
  }, {
    t: 'fix',
    x: 'رفع مشکل ارسال پیامک به شماره‌های با کد اپراتور جدید'
  }]
}, {
  version: '۴٫۲٫۰',
  title: 'گزارش‌های مالی و قالب سفارش',
  items: [{
    t: 'feature',
    x: 'گزارش سود ناخالص برای هر کالا در فروشگاه پارچه'
  }, {
    t: 'feature',
    x: 'تعریف مدل سفارش با تصویر مرجع و یادداشت'
  }, {
    t: 'improvement',
    x: 'طراحی جدید برای صفحه‌ی رهگیری مشتری'
  }, {
    t: 'fix',
    x: 'رفع خطای محاسبه‌ی مالیات در فاکتورهای چندردیفی'
  }]
}, {
  version: '۴٫۱٫۵',
  title: 'تجربه‌ی کاربری اندروید',
  items: [{
    t: 'improvement',
    x: 'بهبود کلی تجربه‌ی کاربری در نسخه‌ی اندروید'
  }, {
    t: 'improvement',
    x: 'کیبورد عددی فارسی در فرم اندازه‌گیری'
  }, {
    t: 'fix',
    x: 'رفع اشکال در ذخیره‌ی خودکار فرم اندازه‌گیری'
  }]
}, {
  version: '۴٫۱٫۴',
  title: 'پشتیبانی از لباس بلوچی',
  items: [{
    t: 'feature',
    x: 'افزودن قالب اندازه‌گیری اختصاصی لباس بلوچی'
  }, {
    t: 'feature',
    x: 'فیلتر لیست مشتریان بر اساس شهر و منطقه'
  }, {
    t: 'improvement',
    x: 'نمایش پیش‌نمایش رنگ‌بندی پارچه در لیست'
  }]
}, {
  version: '۴٫۱٫۳',
  title: 'بهبودهای چاپ و پرینت',
  items: [{
    t: 'fix',
    x: 'رفع مشکل نمایش فونت در پرینت فاکتور'
  }, {
    t: 'fix',
    x: 'رفع چاپ بارکد روی پرینترهای حرارتی مدل قدیمی'
  }, {
    t: 'improvement',
    x: 'افزودن لوگو به سربرگ فاکتور چاپی'
  }]
}, {
  version: '۴٫۱٫۲',
  title: 'گزارش‌گیری PDF',
  items: [{
    t: 'feature',
    x: 'گزارش ماهانه‌ی درآمد به‌صورت PDF قابل ذخیره'
  }, {
    t: 'feature',
    x: 'خروجی Excel از لیست مشتریان'
  }, {
    t: 'fix',
    x: 'رفع خطای محاسبه‌ی دستمزد در حالت کار قطعه‌ای'
  }]
}, {
  version: '۴٫۱٫۱',
  title: 'سرعت همگام‌سازی ابری',
  items: [{
    t: 'improvement',
    x: 'سرعت همگام‌سازی ابری دو برابر شد'
  }, {
    t: 'improvement',
    x: 'کاهش مصرف اینترنت در ارسال عکس‌ها'
  }, {
    t: 'fix',
    x: 'رفع مشکل ورود همزمان چند کاربر روی یک حساب'
  }]
}, {
  version: '۴٫۱٫۰',
  title: 'زبان کوردی سورانی',
  items: [{
    t: 'feature',
    x: 'پشتیبانی کامل از زبان کوردی سورانی'
  }, {
    t: 'feature',
    x: 'ارسال پیامک گروهی به گروه‌های مشتری'
  }, {
    t: 'improvement',
    x: 'طراحی جدید داشبورد اصلی'
  }, {
    t: 'improvement',
    x: 'بهبود سرعت جستجو در پایگاه مشتریان'
  }]
}, {
  version: '۴٫۰٫۳',
  title: 'پشتیبان‌گیری امن‌تر',
  items: [{
    t: 'improvement',
    x: 'افزودن رمزنگاری به فایل‌های بک‌آپ'
  }, {
    t: 'fix',
    x: 'رفع اشکال در بک‌آپ خودکار شبانه'
  }]
}, {
  version: '۴٫۰٫۲',
  title: 'حجم سبک‌تر',
  items: [{
    t: 'improvement',
    x: 'کاهش ۲۵٪ حجم نصب اپلیکیشن اندروید'
  }, {
    t: 'fix',
    x: 'رفع چند مشکل جزئی در صفحه‌ی تنظیمات'
  }]
}, {
  version: '۴٫۰٫۱',
  title: 'پایداری اولیه',
  items: [{
    t: 'fix',
    x: 'رفع چند اشکال جزئی پایداری پس از انتشار نسخه‌ی ۴٫۰'
  }]
}, {
  version: '۴٫۰٫۰',
  major: true,
  title: 'بازنویسی کامل + نسخه‌ی iOS',
  items: [{
    t: 'feature',
    x: 'انتشار نسخه‌ی وب iOS — مگراز روی آیفون'
  }, {
    t: 'feature',
    x: 'بازطراحی کامل داشبورد مدیریت'
  }, {
    t: 'feature',
    x: 'سیستم تگ‌گذاری حرفه‌ای برای سفارش‌ها'
  }, {
    t: 'feature',
    x: 'پروفایل اعضای خانواده در هر مشتری'
  }, {
    t: 'improvement',
    x: 'بازنویسی ساختار داده‌ها برای مقیاس‌پذیری بهتر'
  }]
}, {
  version: '۳٫۹٫۴',
  title: 'جستجو سریع‌تر',
  items: [{
    t: 'improvement',
    x: 'سرعت جستجو در لیست مشتریان'
  }, {
    t: 'improvement',
    x: 'افزودن میانبر صفحه‌کلید برای ثبت سریع سفارش'
  }]
}, {
  version: '۳٫۹٫۳',
  title: 'پایداری شبکه',
  items: [{
    t: 'fix',
    x: 'رفع مشکل ارسال پیامک از طریق اپراتور همراه اول'
  }, {
    t: 'fix',
    x: 'رفع اشکال در بارگذاری عکس‌ها در شبکه‌های کند'
  }]
}];
const ROADMAP = [{
  t: 'یادداشت صوتی برای هر سفارش',
  d: 'ضبط مستقیم در پروفایل مشتری'
}, {
  t: 'اپلیکیشن iOS بومی',
  d: 'جایگزین نسخه‌ی وب فعلی'
}, {
  t: 'هوش مصنوعی پیشنهاد قیمت',
  d: 'بر اساس تاریخچه و نوع لباس'
}];
const ChangelogPage = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const dir = window.getLangDir(lang);
  const [filter, setFilter] = React.useState('all'); // all | feature | improvement | fix
  const wrap = {
    maxWidth: 1100,
    margin: '0 auto',
    padding: isMobile ? '0 20px' : '0 32px'
  };
  const TYPE_META = {
    feature: {
      label: window.t('changelog.tag.feature'),
      color: '#0E9E5C',
      bg: '#E6F6EE'
    },
    improvement: {
      label: window.t('changelog.tag.improvement'),
      color: BRAND.blue,
      bg: BRAND.blueSoft
    },
    fix: {
      label: window.t('changelog.tag.fix'),
      color: '#D97706',
      bg: '#FFF2DE'
    }
  };

  // Load dynamic data from window.SEED and normalize keys/items
  const changelogList = React.useMemo(() => {
    const raw = window.SEED && window.SEED.changelog || DEFAULT_CHANGELOG;
    return raw.map(item => ({
      ...item,
      version: item.version || item.v,
      items: (item.items || []).map(subItem => ({
        ...subItem,
        t: subItem.t || subItem.type,
        x: subItem.x || subItem.text
      }))
    }));
  }, []);

  // Aggregate stats for the hero band — computed, not faked.
  const totalChanges = changelogList.reduce((s, v) => s + v.items.length, 0);
  const featureCount = changelogList.reduce((s, v) => s + v.items.filter(i => i.t === 'feature').length, 0);

  // Filter chips visible counts
  const filtered = changelogList.map(v => ({
    ...v,
    items: filter === 'all' ? v.items : v.items.filter(i => i.t === filter)
  })).filter(v => v.items.length > 0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      background: '#fff',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      direction: dir,
      color: BRAND.ink,
      letterSpacing: '-0.01em',
      overflowX: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    active: "changelog"
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      background: BRAND.blueTint,
      borderBottom: `1px solid ${BRAND.line}`,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -80,
      insetInlineStart: '50%',
      transform: 'translateX(50%)',
      width: 700,
      height: 460,
      background: `radial-gradient(closest-side, ${BRAND.blueSoft}, transparent)`,
      filter: 'blur(30px)',
      opacity: .9
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 52 : 88,
      paddingBottom: isMobile ? 36 : 64,
      position: 'relative',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '7px 14px 7px 12px',
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 999,
      marginBottom: 22,
      boxShadow: '0 6px 18px -10px rgba(11,16,32,.18)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 9,
      height: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: '#0E9E5C'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: -3,
      borderRadius: '50%',
      background: '#0E9E5C',
      opacity: .35,
      animation: 'pulse-dot 1.6s ease-out infinite'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: BRAND.ink
    }
  }, "در حال توسعه — مگراز هر هفته به‌روز می‌شود")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: isMobile ? 36 : 56,
      fontWeight: 800,
      letterSpacing: '-0.04em',
      lineHeight: 1.08,
      margin: 0,
      color: BRAND.ink,
      textWrap: 'balance'
    }
  }, "تغییرات هر نسخه،", /*#__PURE__*/React.createElement("br", null), "یکجا."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: isMobile ? 15 : 17,
      color: BRAND.ink2,
      lineHeight: 1.75,
      margin: '18px auto 0',
      maxWidth: 600
    }
  }, "تاریخ نسخه‌ها مهم نیست — مهم این است که محصول جلو می‌رود. هر آنچه در هر نسخه‌ی مگراز اضافه، بهتر یا تعمیر شده را اینجا می‌بینید."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: isMobile ? 28 : 40,
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(3,1fr)' : 'repeat(3,auto)',
      gap: isMobile ? 10 : 28,
      justifyContent: 'center',
      alignItems: 'stretch'
    }
  }, [[fa(changelogList.length) + '+', 'نسخه‌ی منتشرشده'], [fa(totalChanges) + '+', 'تغییر ثبت‌شده'], [fa(featureCount) + '+', 'ویژگی جدید']].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 14,
      padding: isMobile ? '14px 10px' : '18px 28px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: isMobile ? 22 : 28,
      fontWeight: 800,
      color: BRAND.ink,
      letterSpacing: '-0.02em',
      fontVariantNumeric: 'tabular-nums'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: isMobile ? 11.5 : 12.5,
      color: BRAND.muted,
      marginTop: 4,
      fontWeight: 600
    }
  }, l)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      borderBottom: `1px solid ${BRAND.line}`,
      background: '#fff',
      position: 'sticky',
      top: 0,
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      padding: isMobile ? '14px 20px' : '18px 32px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap',
      justifyContent: isMobile ? 'flex-start' : 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: BRAND.muted,
      fontWeight: 600
    }
  }, "نمایش:"), [{
    id: 'all',
    label: window.t('changelog.filter.all'),
    color: BRAND.ink,
    bg: BRAND.blueTint
  }, {
    id: 'feature',
    label: window.t('changelog.filter.feature'),
    color: TYPE_META.feature.color,
    bg: TYPE_META.feature.bg
  }, {
    id: 'improvement',
    label: window.t('changelog.filter.improvement'),
    color: TYPE_META.improvement.color,
    bg: TYPE_META.improvement.bg
  }, {
    id: 'fix',
    label: window.t('changelog.filter.fix'),
    color: TYPE_META.fix.color,
    bg: TYPE_META.fix.bg
  }].map(c => {
    const active = filter === c.id;
    return /*#__PURE__*/React.createElement("button", {
      key: c.id,
      onClick: () => setFilter(c.id),
      style: {
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'inherit',
        padding: '8px 14px',
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 700,
        background: active ? c.color : c.bg,
        color: active ? '#fff' : c.color,
        transition: 'all .15s ease'
      }
    }, c.label);
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 36 : 64,
      paddingBottom: isMobile ? 48 : 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 860,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      bottom: 12,
      insetInlineStart: isMobile ? 18 : 28,
      width: 2,
      background: `linear-gradient(to bottom, ${BRAND.line} 0%, ${BRAND.line} 80%, transparent 100%)`
    }
  }), filtered.map((v, i) => /*#__PURE__*/React.createElement("div", {
    key: v.version,
    style: {
      position: 'relative',
      paddingInlineStart: isMobile ? 50 : 76,
      paddingBottom: i === filtered.length - 1 ? 0 : isMobile ? 28 : 38
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      insetInlineStart: isMobile ? 11 : 21,
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: '#fff',
      border: `3px solid ${v.major ? '#D97706' : v.latest ? BRAND.blue : BRAND.muted}`,
      boxShadow: v.latest ? `0 0 0 6px ${BRAND.blueSoft}` : 'none',
      zIndex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: v.latest ? `linear-gradient(180deg, ${BRAND.blueTint} 0%, #fff 100%)` : '#fff',
      border: `1px solid ${v.latest ? BRAND.blue + '55' : BRAND.line}`,
      borderRadius: 18,
      padding: isMobile ? '18px 18px' : '24px 26px',
      boxShadow: v.latest ? '0 14px 40px -20px rgba(61,111,245,.35)' : '0 4px 14px -8px rgba(11,16,32,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 12px 6px 12px',
      borderRadius: 10,
      background: v.major ? '#FFF2DE' : v.latest ? BRAND.blue : BRAND.ink,
      color: v.major ? '#92400E' : '#fff',
      fontFamily: 'ui-monospace, "SF Mono", monospace',
      fontSize: isMobile ? 14 : 15,
      fontWeight: 800,
      letterSpacing: '-0.01em',
      direction: 'ltr'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: .7,
      fontWeight: 600
    }
  }, "v"), v.version), v.latest && /*#__PURE__*/React.createElement("span", {
    style: {
      background: '#0E9E5C',
      color: '#fff',
      fontSize: 11,
      fontWeight: 800,
      padding: '4px 9px',
      borderRadius: 999,
      letterSpacing: '0.02em'
    }
  }, "آخرین نسخه"), v.major && /*#__PURE__*/React.createElement("span", {
    style: {
      background: '#FFF2DE',
      color: '#92400E',
      border: '1px solid #FCD9A6',
      fontSize: 11,
      fontWeight: 800,
      padding: '4px 9px',
      borderRadius: 999
    }
  }, "به‌روزرسانی بزرگ"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      fontSize: isMobile ? 15 : 17,
      fontWeight: 800,
      color: BRAND.ink,
      letterSpacing: '-0.015em'
    }
  }, v.title)), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, v.items.map((it, idx) => {
    const meta = TYPE_META[it.t];
    return /*#__PURE__*/React.createElement("li", {
      key: idx,
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flexShrink: 0,
        marginTop: 4,
        padding: '3px 9px',
        borderRadius: 999,
        background: meta.bg,
        color: meta.color,
        fontSize: 10.5,
        fontWeight: 800,
        minWidth: isMobile ? 60 : 70,
        textAlign: 'center'
      }
    }, meta.label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: isMobile ? 14 : 15,
        lineHeight: 1.7,
        color: BRAND.ink2
      }
    }, it.x));
  })))))), filtered.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '48px 20px',
      color: BRAND.muted,
      fontSize: 14
    }
  }, "تغییری از این نوع در تاریخچه ثبت نشده است.")), /*#__PURE__*/React.createElement("section", {
    style: {
      background: '#FAFBFD',
      borderTop: `1px solid ${BRAND.line}`,
      padding: isMobile ? '48px 0' : '80px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: isMobile ? 28 : 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-block',
      padding: '6px 14px',
      background: BRAND.blueSoft,
      color: BRAND.blue,
      fontSize: 12,
      fontWeight: 700,
      borderRadius: 999,
      marginBottom: 16
    }
  }, "در راه است"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 26 : 36,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0,
      lineHeight: 1.15
    }
  }, "چیزهایی که به‌زودی منتشر می‌شوند"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: isMobile ? 14 : 15,
      color: BRAND.muted,
      marginTop: 10,
      lineHeight: 1.7
    }
  }, "یک نگاه به نسخه‌های بعدی — ممکن است در حین توسعه تغییر کنند.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)',
      gap: isMobile ? 12 : 18,
      maxWidth: 920,
      margin: '0 auto'
    }
  }, ROADMAP.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: r.t,
    style: {
      background: '#fff',
      border: `1.5px dashed ${BRAND.line}`,
      borderRadius: 16,
      padding: isMobile ? '18px 18px' : '22px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 9,
      background: BRAND.blueSoft,
      color: BRAND.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 13,
      fontWeight: 800,
      fontFamily: 'ui-monospace, monospace'
    }
  }, fa(i + 1).padStart(2, '۰')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: BRAND.muted,
      letterSpacing: '0.04em'
    }
  }, "در حال توسعه")), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      margin: '0 0 6px',
      letterSpacing: '-0.015em'
    }
  }, r.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: BRAND.muted,
      margin: 0,
      lineHeight: 1.7
    }
  }, r.d)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: isMobile ? 28 : 44,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: BRAND.muted,
      margin: '0 0 14px'
    }
  }, "پیشنهاد یا درخواست ویژگی دارید؟"), /*#__PURE__*/React.createElement("a", {
    href: "/contact",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: BRAND.ink,
      color: '#fff',
      padding: '13px 24px',
      borderRadius: 12,
      fontSize: 14,
      fontWeight: 700,
      textDecoration: 'none'
    }
  }, "ارسال پیشنهاد", /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 6l-6 6 6 6"
  })))))), /*#__PURE__*/React.createElement(SiteFooter, null), /*#__PURE__*/React.createElement("style", null, `
        @keyframes pulse-dot {
          0%   { transform: scale(.6); opacity: .55; }
          70%  { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `));
};
window.ChangelogPage = ChangelogPage;