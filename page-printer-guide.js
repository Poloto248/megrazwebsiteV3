// PRINTER INTERFACE INSTALL GUIDE — walks the user through the .NET
// prerequisite, downloading the driver, and running it with admin rights
// (both per-launch and set permanently via file Properties).

const GuideStep = ({
  n,
  title,
  children,
  isMobile
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: isMobile ? 14 : 20,
    padding: isMobile ? '22px 0' : '30px 0',
    borderBottom: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: isMobile ? 34 : 40,
    height: isMobile ? 34 : 40,
    borderRadius: 12,
    background: BRAND.ink,
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: isMobile ? 15 : 17,
    fontWeight: 800,
    flexShrink: 0
  }
}, n), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("h2", {
  style: {
    fontSize: isMobile ? 19 : 23,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    margin: '4px 0 12px'
  }
}, title), children));
const GuideOrderedList = ({
  items
}) => /*#__PURE__*/React.createElement("ol", {
  style: {
    margin: 0,
    padding: 0,
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  }
}, items.map((it, i) => /*#__PURE__*/React.createElement("li", {
  key: i,
  style: {
    display: 'flex',
    gap: 10,
    fontSize: 14.5,
    color: BRAND.ink2,
    lineHeight: 1.75
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    flexShrink: 0,
    width: 22,
    height: 22,
    borderRadius: 999,
    background: BRAND.blueSoft,
    color: BRAND.blue,
    fontSize: 12,
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2
  }
}, fa(i + 1)), /*#__PURE__*/React.createElement("span", null, it))));
const PrinterGuidePage = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const wrap = {
    maxWidth: 760,
    margin: '0 auto',
    padding: isMobile ? '0 20px' : '0 32px'
  };
  const data = window.SEED && window.SEED.printer_guide && window.SEED.printer_guide.steps && window.SEED.printer_guide.steps.length > 0 ? window.SEED.printer_guide : {
    eyebrow: "راهنمای نصب",
    title: "نصب و اجرای رابط پرینتر حرارتی",
    subtitle: "رابط پرینتر برای اتصال به پرینترهای حرارتی فیش، به یک پیش‌نیاز و اجرای همیشگی با دسترسی مدیر نیاز دارد. این ۴ مرحله را یک‌بار انجام دهید.",
    steps: [{
      title: "نصب پیش‌نیاز",
      description: "",
      alertText: "رابط پرینتر و نسخه‌ی ویندوز مگراز روی «Microsoft .NET Desktop Runtime ۶» اجرا می‌شوند. اگر هنگام باز کردن برنامه با خطا مواجه شدید، این راهنما را ببینید.",
      alertLinkText: "این راهنما",
      alertLinkUrl: `${PREREQ_GUIDE_HREF}`,
      btnText: "دانلود پیش‌نیاز (.NET Desktop Runtime ۶)",
      btnLink: "#"
    }, {
      title: "دانلود رابط پرینتر",
      description: "پس از نصب پیش‌نیاز، فایل رابط پرینتر را دانلود و اجرا کنید.",
      btnText: "دانلود رابط پرینتر — نسخه ۱٫۸٫۳",
      btnLink: "#"
    }, {
      title: "اجرا با دسترسی مدیر",
      description: "رابط پرینتر برای دسترسی به درگاه پرینتر حرارتی حتماً باید با «دسترسی مدیر» (Run as administrator) اجرا شود؛ در غیر این‌صورت چاپ فیش انجام نمی‌شود.",
      list: ["روی فایل اجرایی رابط پرینتر راست‌کلیک کنید.", "گزینه‌ی «Run as administrator» را انتخاب کنید."]
    }, {
      title: "تنظیم اجرای همیشگی با دسترسی مدیر",
      description: "برای این‌که مجبور نباشید هر بار این کار را تکرار کنید، می‌توانید اجرای همیشگی با دسترسی مدیر را یک‌بار برای همیشه تنظیم کنید:",
      list: ["روی فایل اجرایی رابط پرینتر راست‌کلیک کرده و «Properties» را باز کنید.", "به تب «Compatibility» بروید.", "گزینه‌ی «Run this program as administrator» را فعال کنید.", "روی «Apply» و سپس «OK» بزنید."],
      noteText: "پس از این تنظیم، رابط پرینتر همیشه به‌صورت خودکار با دسترسی مدیر اجرا می‌شود و دیگر نیازی به راست‌کلیک در هر بار اجرا نیست."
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
    active: "support"
  }), /*#__PURE__*/React.createElement(PageHero, {
    isMobile: isMobile,
    eyebrow: data.eyebrow,
    title: data.title,
    subtitle: data.subtitle
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 8 : 16,
      paddingBottom: isMobile ? 48 : 80
    }
  }, (data.steps || []).map((step, idx) => /*#__PURE__*/React.createElement(GuideStep, {
    key: idx,
    n: fa(idx + 1),
    title: step.title,
    isMobile: isMobile
  }, step.description && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14.5,
      color: BRAND.ink2,
      lineHeight: 1.8,
      margin: '0 0 16px'
    }
  }, step.description), step.alertText && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      background: '#FFF8ED',
      border: '1px solid #F3DDA8',
      borderRadius: 14,
      padding: '16px 18px',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 19,
    color: "#B87B14"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 14,
      color: '#8A5A0E',
      lineHeight: 1.8
    }
  }, step.alertLinkText && step.alertText.includes(step.alertLinkText) ? step.alertText.split(step.alertLinkText).map((chunk, cIdx, arr) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: cIdx
  }, chunk, cIdx < arr.length - 1 && /*#__PURE__*/React.createElement("a", {
    href: step.alertLinkUrl || '#',
    style: {
      color: '#8A5A0E',
      fontWeight: 700,
      textDecoration: 'underline'
    }
  }, step.alertLinkText))) : step.alertText)), step.btnText && /*#__PURE__*/React.createElement("a", {
    href: step.btnLink || '#',
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: idx % 2 === 1 ? BRAND.blue : '#fff',
      color: idx % 2 === 1 ? '#fff' : BRAND.ink,
      border: idx % 2 === 1 ? 'none' : `1.5px solid ${BRAND.line}`,
      borderRadius: 12,
      padding: idx % 2 === 1 ? '12px 22px' : '12px 20px',
      fontSize: 14,
      fontWeight: 700,
      textDecoration: 'none',
      boxShadow: idx % 2 === 1 ? `0 8px 20px -8px ${BRAND.blue}80` : 'none',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "download",
    size: 16,
    color: idx % 2 === 1 ? '#fff' : BRAND.ink
  }), step.btnText), step.list && step.list.length > 0 && /*#__PURE__*/React.createElement(GuideOrderedList, {
    items: step.list
  }), step.noteText && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      background: BRAND.blueTint,
      borderRadius: 14,
      padding: '16px 18px',
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 19,
    color: BRAND.blue
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 13.5,
      color: BRAND.ink2,
      lineHeight: 1.8
    }
  }, step.noteText))))), /*#__PURE__*/React.createElement(SiteFooter, null));
};
window.PrinterGuidePage = PrinterGuidePage;