// CONTACT PAGE — contact methods + form. Responsive.

const ContactPage = () => {
  const isMobile = useIsMobileSite();
  const [sent, setSent] = React.useState(false);
  const wrap = {
    maxWidth: 1100,
    margin: '0 auto',
    padding: isMobile ? '0 20px' : '0 32px'
  };
  const field = {
    width: '100%',
    padding: '13px 15px',
    borderRadius: 12,
    border: `1px solid ${BRAND.line}`,
    fontFamily: 'inherit',
    fontSize: 14.5,
    background: '#fff',
    color: BRAND.ink,
    boxSizing: 'border-box'
  };
  const label = {
    display: 'block',
    fontSize: 13.5,
    fontWeight: 700,
    color: BRAND.ink2,
    marginBottom: 8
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
    active: "contact"
  }), /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "تماس با ما",
    title: "هر سوالی دارید، ما اینجاییم",
    subtitle: "چه برای مشاوره‌ی خرید، چه درخواست وب‌سایت اختصاصی یا هر پرسش دیگری — تیم ما آماده‌ی پاسخ‌گویی است.",
    isMobile: isMobile
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 44 : 80,
      paddingBottom: isMobile ? 56 : 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr',
      gap: isMobile ? 32 : 56,
      alignItems: 'start'
    }
  }, (() => {
    const contactData = window.SEED?.contact || {};
    const phone = contactData.phone || "۰۲۱-۹۱۰۰۸۱۲۳";
    const email = contactData.email || "hello@megraz.com";
    const whatsapp = contactData.whatsapp || "۰۹۱۲۰۰۰۰۰۰۰";
    const hours = contactData.hours || "شنبه تا پنجشنبه، ۹ تا ۱۸";
    const address = contactData.address || "تهران، خیابان ولیعصر، نرسیده به پارک‌وی، برج نگار، طبقه ۸";
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, [{
      i: 'phone',
      t: 'تلفن پشتیبانی',
      v: fa(phone),
      d: hours
    }, {
      i: 'mail',
      t: 'ایمیل',
      v: email,
      d: 'پاسخ در کمتر از ۲۴ ساعت'
    }, {
      i: 'sms',
      t: 'پشتیبانی واتساپ',
      v: fa(whatsapp),
      d: 'پاسخ سریع در ساعات کاری'
    }].map(c => /*#__PURE__*/React.createElement("div", {
      key: c.t,
      className: "mg-card",
      style: {
        display: 'flex',
        gap: 14,
        padding: '18px 18px',
        background: '#fff',
        border: `1px solid ${BRAND.line}`,
        borderRadius: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 46,
        height: 46,
        borderRadius: 12,
        background: BRAND.blueSoft,
        color: BRAND.blue,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: c.i,
      size: 22
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: BRAND.muted,
        fontWeight: 600
      }
    }, c.t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16.5,
        fontWeight: 800,
        marginTop: 3,
        letterSpacing: '-0.01em',
        direction: c.i === 'mail' ? 'ltr' : 'rtl',
        textAlign: 'right'
      }
    }, c.v), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: BRAND.muted,
        marginTop: 4
      }
    }, c.d)))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '18px 18px',
        background: BRAND.ink,
        borderRadius: 16,
        color: '#fff'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 800,
        marginBottom: 6
      }
    }, "دفتر مرکزی"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: 'rgba(255,255,255,.7)',
        lineHeight: 1.8
      }
    }, address)));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 22,
      padding: isMobile ? '24px 20px' : '36px 36px',
      boxShadow: '0 18px 50px -28px rgba(11,16,32,.18)'
    }
  }, (() => {
    const formCfg = window.SEED?.contact?.form || {};
    const formHeading = formCfg.title || 'فرم تماس';
    const formSubjects = formCfg.subjects || ['مشاوره و خرید', 'درخواست وب‌سایت اختصاصی', 'پشتیبانی فنی', 'همکاری و نمایندگی', 'سایر'];
    return sent ? /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center',
        padding: '40px 10px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 64,
        height: 64,
        borderRadius: '50%',
        background: '#DDF3E0',
        color: '#0E9E5C',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 18px'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 34
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: 24,
        fontWeight: 800,
        margin: '0 0 8px'
      }
    }, "پیام شما ارسال شد"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 15,
        color: BRAND.muted,
        margin: 0,
        lineHeight: 1.7
      }
    }, "به‌زودی همکاران ما با شما تماس می‌گیرند.")) : /*#__PURE__*/React.createElement("form", {
      onSubmit: e => {
        e.preventDefault();
        const form = e.target;
        const name = form.elements[0].value;
        const phone = form.elements[1].value;
        const email = form.elements[2].value;
        const subject = form.elements[3].value;
        const preview = form.elements[4].value;
        fetch('/api/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            subject,
            preview
          })
        }).then(res => res.json()).then(() => setSent(true)).catch(err => {
          console.error("Error sending message:", err);
          setSent(true);
        });
      }
    }, /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: isMobile ? 22 : 26,
        fontWeight: 800,
        letterSpacing: '-0.02em',
        margin: '0 0 22px'
      }
    }, formHeading), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: 16,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: label
    }, "نام و نام خانوادگی"), /*#__PURE__*/React.createElement("input", {
      required: true,
      style: field,
      placeholder: "مثلاً نوید رضایی"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: label
    }, "شماره تماس"), /*#__PURE__*/React.createElement("input", {
      required: true,
      style: {
        ...field,
        direction: 'ltr',
        textAlign: 'right'
      },
      placeholder: "۰۹۱۲ ..."
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: 16,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: label
    }, "پست الکترونیک (ایمیل)"), /*#__PURE__*/React.createElement("input", {
      type: "email",
      required: true,
      style: {
        ...field,
        direction: 'ltr',
        textAlign: 'right'
      },
      placeholder: "name@domain.com"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      style: label
    }, "موضوع"), /*#__PURE__*/React.createElement("select", {
      style: field
    }, formSubjects.map((s, i) => /*#__PURE__*/React.createElement("option", {
      key: i
    }, s))))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 22
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: label
    }, "پیام شما"), /*#__PURE__*/React.createElement("textarea", {
      required: true,
      rows: isMobile ? 4 : 5,
      style: {
        ...field,
        resize: 'vertical'
      },
      placeholder: "پیام‌تان را بنویسید..."
    })), /*#__PURE__*/React.createElement("button", {
      type: "submit",
      className: "mg-form-btn",
      style: {
        width: '100%',
        background: BRAND.blue,
        color: '#fff',
        border: 'none',
        borderRadius: 13,
        padding: '15px 0',
        fontSize: 15.5,
        fontWeight: 800,
        fontFamily: 'inherit',
        cursor: 'pointer'
      }
    }, "ارسال پیام"));
  })()))), /*#__PURE__*/React.createElement(SiteFooter, null));
};
window.ContactPage = ContactPage;