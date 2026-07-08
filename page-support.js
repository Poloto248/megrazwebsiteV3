// SUPPORT PAGE — help categories, FAQ accordion, contact channels. Responsive.

const SupportPage = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const dir = window.getLangDir(lang);
  const [openFaq, setOpenFaq] = React.useState(0);
  const wrap = {
    maxWidth: 1100,
    margin: '0 auto',
    padding: isMobile ? '0 20px' : '0 32px'
  };
  const FALLBACK_CATS = [{
    i: 'cube',
    t: 'شروع به کار',
    d: 'نصب، ورود و اولین سفارش',
    n: fa(0),
    slug: 'getting-started'
  }, {
    i: 'ruler',
    t: 'اندازه‌گیری و مشتریان',
    d: 'ثبت اندازه، پروفایل و تاریخچه',
    n: fa(0),
    slug: 'measurement'
  }, {
    i: 'box',
    t: 'فروشگاه و موجودی',
    d: 'فروش پارچه و مدیریت انبار',
    n: fa(0),
    slug: 'inventory'
  }, {
    i: 'chart',
    t: 'حسابداری و گزارش‌ها',
    d: 'درآمد، بدهی و فاکتور',
    n: fa(0),
    slug: 'accounting'
  }, {
    i: 'globe',
    t: 'رهگیری و وب‌سایت',
    d: 'صفحه‌ی اختصاصی و سفارش آنلاین',
    n: fa(0),
    slug: 'website'
  }, {
    i: 'bell',
    t: 'پیامک و اعلان‌ها',
    d: 'تنظیم پیامک خودکار',
    n: fa(0),
    slug: 'notifications'
  }];
  const categories = window.SEED && window.SEED.help_categories && window.SEED.help_categories.length > 0 ? window.SEED.help_categories.filter(c => c.is_visible).sort((a, b) => (a.display_order || 0) - (b.display_order || 0)).map(c => ({
    i: c.icon || 'cube',
    t: c.title,
    d: c.description || '',
    n: fa(c.article_count || 0),
    slug: c.slug
  })) : FALLBACK_CATS;
  const faqs = window.SEED && window.SEED.faqs ? window.SEED.faqs.map(f => [f.q, f.a]) : [['چطور مگراز را نصب کنم؟', 'برای ویندوز فایل نصب را از صفحه‌ی دانلود دریافت و اجرا کنید. برای اندروید فایل APK را نصب کنید. روی iOS کافی است وب‌اپ را در Safari باز کرده و به صفحه‌ی اصلی اضافه کنید.'], ['اطلاعاتم را چطور پشتیبان‌گیری کنم؟', 'تمام داده‌ها به‌صورت خودکار و روزانه روی فضای ابری امن پشتیبان‌گیری می‌شوند. نیازی به اقدام دستی نیست؛ اما در صورت نیاز می‌توانید نسخه‌ی خروجی هم بگیرید.'], ['چطور برای کارمندانم حساب بسازم؟', 'از بخش تنظیمات > کاربران، می‌توانید برای هر کارمند یک حساب با سطح دسترسی مشخص بسازید و عملکرد او را در گزارش‌ها ببینید.'], ['وب‌سایت اختصاصی‌ام چطور فعال می‌شود؟', 'از صفحه‌ی تماس با ما درخواست خود را ثبت کنید. تیم ما ظرف چند روز کاری زیردامنه و صفحه‌ی اختصاصی کارگاه‌تان را راه‌اندازی می‌کند.'], ['اگر به مشکل فنی خوردم چه کنم؟', 'می‌توانید از طریق واتساپ، تلفن یا ایمیل با پشتیبانی تماس بگیرید. تیم ما در ساعات کاری پاسخ‌گوی شماست.']];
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
    active: "support"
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
      top: -60,
      insetInlineStart: '50%',
      transform: 'translateX(50%)',
      width: 600,
      height: 420,
      background: `radial-gradient(closest-side, ${BRAND.blueSoft}, transparent)`,
      filter: 'blur(30px)',
      opacity: .85
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      padding: isMobile ? '52px 20px' : '88px 32px',
      position: 'relative',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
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
  }, window.t('support.eyebrow')), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: isMobile ? 36 : 56,
      fontWeight: 800,
      letterSpacing: '-0.04em',
      lineHeight: 1.08,
      margin: 0,
      color: BRAND.ink,
      textWrap: 'balance'
    }
  }, window.t('support.hero.title')), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 14,
      padding: '6px 6px 6px 16px',
      boxShadow: '0 12px 30px -16px rgba(11,16,32,.18)',
      maxWidth: 520,
      margin: '28px auto 0'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: BRAND.muted,
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 16l4 4"
  })), /*#__PURE__*/React.createElement("input", {
    placeholder: window.t('support.search.placeholder'),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      fontFamily: 'inherit',
      fontSize: 15,
      background: 'transparent',
      color: BRAND.ink
    }
  }), /*#__PURE__*/React.createElement("button", {
    style: {
      background: BRAND.blue,
      color: '#fff',
      border: 'none',
      borderRadius: 10,
      padding: '11px 20px',
      fontSize: 14,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, window.t('support.search.btn'))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 44 : 80,
      paddingBottom: isMobile ? 12 : 24
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 24 : 32,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: '0 0 24px'
    }
  }, window.t('support.cats.heading')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)',
      gap: isMobile ? 14 : 20
    }
  }, categories.map(c => /*#__PURE__*/React.createElement("a", {
    key: c.t,
    href: '/help?cat=' + (c.slug || ''),
    className: "mg-support-cat",
    style: {
      display: 'flex',
      gap: 14,
      padding: isMobile ? '18px 18px' : '22px 22px',
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 18,
      textDecoration: 'none',
      color: BRAND.ink,
      boxShadow: '0 1px 3px rgba(11,16,32,.04)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mg-support-cat-icon",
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
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16.5,
      fontWeight: 800,
      letterSpacing: '-0.01em',
      margin: 0
    }
  }, c.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: BRAND.muted,
      margin: '5px 0 6px',
      lineHeight: 1.6
    }
  }, c.d), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: BRAND.blue,
      fontWeight: 700
    }
  }, c.n, " مقاله")))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 44 : 80,
      paddingBottom: isMobile ? 44 : 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 24 : 32,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: '0 0 24px',
      textAlign: 'center'
    }
  }, window.t('support.faq.heading')), faqs.map(([q, a], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "mg-faq-row",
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
    style: {
      padding: isMobile ? '16px' : '20px 22px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: isMobile ? 14.5 : 16,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.4
    }
  }, q), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      background: openFaq === i ? BRAND.ink : BRAND.blueSoft,
      color: openFaq === i ? '#fff' : BRAND.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      transition: 'all .2s'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      lineHeight: 1
    }
  }, openFaq === i ? '−' : '+'))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: openFaq === i ? '400px' : 0,
      opacity: openFaq === i ? 1 : 0,
      overflow: 'hidden',
      transition: 'max-height .38s cubic-bezier(.16,1,.3,1), opacity .28s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: isMobile ? '0 16px 16px' : '0 22px 22px',
      fontSize: 14.5,
      color: BRAND.muted,
      lineHeight: 1.8
    }
  }, a)))))), /*#__PURE__*/React.createElement("section", {
    style: {
      borderTop: `1px solid ${BRAND.line}`,
      padding: isMobile ? '48px 0' : '80px 0',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement(UserTicketSystem, null))), /*#__PURE__*/React.createElement(SiteFooter, null));
};

// ---------------------------------------------------------------------
// USER TICKETING SYSTEM COMPONENT
// ---------------------------------------------------------------------
const UserTicketSystem = () => {
  const isMobile = useIsMobileSite();
  const [tickets, setTickets] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [showNewForm, setShowNewForm] = React.useState(false);
  const [name, setName] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [priority, setPriority] = React.useState('متوسط');
  const [message, setMessage] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [activeTicketId, setActiveTicketId] = React.useState(null);
  const [replyMessage, setReplyMessage] = React.useState('');
  const [replying, setReplying] = React.useState(false);
  const tStatusColors = {
    'باز': {
      bg: '#FFEBEA',
      text: '#FF4D4D'
    },
    'در حال بررسی': {
      bg: '#FFF5E5',
      text: '#FF9900'
    },
    'پاسخ داده شد': {
      bg: '#EBF3FF',
      text: '#2F6BFF'
    },
    'بسته شده': {
      bg: '#F1F3F5',
      text: '#868E96'
    }
  };
  const loadUserTickets = async () => {
    try {
      const savedIds = JSON.parse(localStorage.getItem('megraz_user_tickets') || '[]');
      if (savedIds.length === 0) {
        setTickets([]);
        setLoading(false);
        return;
      }
      const res = await fetch('/api/data');
      if (res.ok) {
        const data = await res.json();
        window.SEED = data;
        const allTickets = data.tickets || [];
        const userTickets = allTickets.filter(t => savedIds.includes(t.id));
        setTickets(userTickets);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };
  React.useEffect(() => {
    loadUserTickets();
  }, []);
  const handleCreateTicket = async e => {
    e.preventDefault();
    if (!name.trim() || !subject.trim() || !message.trim()) {
      alert('لطفاً تمام فیلدها را پر کنید.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          subject,
          user: name,
          priority,
          message
        })
      });
      if (res.ok) {
        const newTicket = await res.json();
        const savedIds = JSON.parse(localStorage.getItem('megraz_user_tickets') || '[]');
        savedIds.push(newTicket.id);
        localStorage.setItem('megraz_user_tickets', JSON.stringify(savedIds));
        setName('');
        setSubject('');
        setMessage('');
        setShowNewForm(false);
        await loadUserTickets();
      } else {
        alert('خطا در ثبت تیکت.');
      }
    } catch (e) {
      console.error(e);
      alert('خطا در برقراری ارتباط با سرور.');
    } finally {
      setSubmitting(false);
    }
  };
  const handleSendReply = async e => {
    e.preventDefault();
    if (!replyMessage.trim() || !activeTicketId) return;
    setReplying(true);
    const activeTicket = tickets.find(t => t.id === activeTicketId);
    try {
      const res = await fetch(`/api/tickets/${encodeURIComponent(activeTicketId)}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          sender_name: activeTicket ? activeTicket.user : 'کاربر',
          sender_role: 'user',
          message: replyMessage
        })
      });
      if (res.ok) {
        setReplyMessage('');
        await loadUserTickets();
      } else {
        alert('خطا در ارسال پیام.');
      }
    } catch (e) {
      console.error(e);
      alert('خطا در ارتباط با سرور.');
    } finally {
      setReplying(false);
    }
  };
  const activeTicket = tickets.find(t => t.id === activeTicketId);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820,
      margin: '0 auto',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 24 : 32,
      fontWeight: 800,
      margin: 0
    }
  }, "سیستم تیکت پشتیبانی مگراز"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: BRAND.muted,
      marginTop: 10
    }
  }, "سوالات فنی و درخواست‌های خود را ارسال و پیگیری کنید.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 12,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setShowNewForm(true);
      setActiveTicketId(null);
    },
    style: {
      background: BRAND.blue,
      color: '#fff',
      border: 'none',
      borderRadius: 10,
      padding: '12px 24px',
      fontSize: 14,
      fontWeight: 700,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 16
  }), " ثبت تیکت جدید"), tickets.length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setShowNewForm(false);
    },
    style: {
      background: '#FAFBFD',
      border: `1px solid ${BRAND.line}`,
      color: BRAND.ink,
      borderRadius: 10,
      padding: '12px 24px',
      fontSize: 14,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, "تیکت‌های من (", tickets.length, ")")), showNewForm ? /*#__PURE__*/React.createElement("form", {
    onSubmit: handleCreateTicket,
    style: {
      background: '#FAFBFD',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 18,
      padding: isMobile ? 20 : 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 800,
      margin: 0
    }
  }, "ثبت تیکت پشتیبانی جدید"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowNewForm(false),
    style: {
      background: 'transparent',
      border: 'none',
      color: BRAND.muted,
      fontSize: 20,
      cursor: 'pointer'
    }
  }, "×")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "نام و نام خانوادگی ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'red'
    }
  }, "*")), /*#__PURE__*/React.createElement("input", {
    required: true,
    placeholder: "مثال: فرشید رحیمی",
    value: name,
    onChange: e => setName(e.target.value),
    style: {
      border: `1px solid ${BRAND.line}`,
      borderRadius: 10,
      padding: '10px 14px',
      outline: 'none',
      fontSize: 14
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "اولویت تیکت"), /*#__PURE__*/React.createElement("select", {
    value: priority,
    onChange: e => setPriority(e.target.value),
    style: {
      border: `1px solid ${BRAND.line}`,
      borderRadius: 10,
      padding: '10px 14px',
      outline: 'none',
      fontSize: 14,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "پایین"
  }, "پایین"), /*#__PURE__*/React.createElement("option", {
    value: "متوسط"
  }, "متوسط"), /*#__PURE__*/React.createElement("option", {
    value: "بالا"
  }, "بالا")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "موضوع تیکت ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'red'
    }
  }, "*")), /*#__PURE__*/React.createElement("input", {
    required: true,
    placeholder: "خلاصه مشکل یا سوال شما",
    value: subject,
    onChange: e => setSubject(e.target.value),
    style: {
      border: `1px solid ${BRAND.line}`,
      borderRadius: 10,
      padding: '10px 14px',
      outline: 'none',
      fontSize: 14
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "شرح پیام ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'red'
    }
  }, "*")), /*#__PURE__*/React.createElement("textarea", {
    required: true,
    rows: 4,
    placeholder: "توضیحات دقیق مشکل خود را در اینجا بنویسید...",
    value: message,
    onChange: e => setMessage(e.target.value),
    style: {
      border: `1px solid ${BRAND.line}`,
      borderRadius: 10,
      padding: '12px 14px',
      outline: 'none',
      fontSize: 14,
      resize: 'vertical',
      lineHeight: 1.6
    }
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: submitting,
    className: "mg-btn-dark",
    style: {
      background: BRAND.ink,
      color: '#fff',
      border: 'none',
      borderRadius: 10,
      padding: '12px 24px',
      fontSize: 14,
      fontWeight: 700,
      cursor: submitting ? 'not-allowed' : 'pointer',
      alignSelf: 'flex-start'
    }
  }, submitting ? 'در حال ثبت...' : 'ثبت و ارسال تیکت')) : activeTicket ?
  /*#__PURE__*/
  /* Chat View */
  React.createElement("div", {
    style: {
      background: '#FAFBFD',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 18,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 20px',
      borderBottom: `1px solid ${BRAND.line}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    onClick: () => setActiveTicketId(null),
    style: {
      background: 'transparent',
      border: 'none',
      color: BRAND.blue,
      cursor: 'pointer',
      fontSize: 13,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: 0,
      marginBottom: 4
    }
  }, "← بازگشت به لیست"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      margin: 0
    }
  }, activeTicket.subject)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontFamily: 'monospace',
      fontSize: 12,
      color: BRAND.muted
    }
  }, activeTicket.id), /*#__PURE__*/React.createElement("span", {
    style: {
      background: (tStatusColors[activeTicket.status] || tStatusColors['باز']).bg,
      color: (tStatusColors[activeTicket.status] || tStatusColors['باز']).text,
      fontSize: 11.5,
      fontWeight: 800,
      padding: '4px 10px',
      borderRadius: 99
    }
  }, activeTicket.status))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      height: 320,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      background: '#F8F9FB'
    }
  }, !activeTicket.messages || activeTicket.messages.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      color: BRAND.muted,
      padding: 48,
      fontSize: 13.5
    }
  }, "پیامی وجود ندارد.") : activeTicket.messages.map((m, i) => {
    const isUser = m.sender_role === 'user';
    return /*#__PURE__*/React.createElement("div", {
      key: m.id || i,
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: isUser ? 'flex-start' : 'flex-end',
        maxWidth: '80%',
        alignSelf: isUser ? 'flex-start' : 'flex-end'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '10px 14px',
        borderRadius: 14,
        borderTopRightRadius: isUser ? 14 : 4,
        borderTopLeftRadius: isUser ? 4 : 14,
        background: isUser ? '#fff' : BRAND.blue,
        color: isUser ? BRAND.ink : '#fff',
        border: isUser ? `1px solid ${BRAND.line}` : 'none',
        fontSize: 13,
        lineHeight: 1.8,
        boxShadow: '0 2px 6px -2px rgba(0,0,0,0.05)',
        whiteSpace: 'pre-wrap'
      }
    }, m.message), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: BRAND.muted,
        marginTop: 4,
        padding: '0 4px',
        fontWeight: 600
      }
    }, m.sender_name, " • ", /*#__PURE__*/React.createElement("span", {
      className: "num"
    }, m.created_at ? new Date(m.created_at).toLocaleTimeString('fa-IR', {
      hour: '2-digit',
      minute: '2-digit'
    }) : 'همین الان')));
  })), activeTicket.status !== 'بسته شده' ? /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSendReply,
    style: {
      padding: 16,
      borderTop: `1px solid ${BRAND.line}`,
      background: '#fff',
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("input", {
    required: true,
    placeholder: "پاسخ خود را بنویسید...",
    value: replyMessage,
    onChange: e => setReplyMessage(e.target.value),
    style: {
      flex: 1,
      border: `1px solid ${BRAND.line}`,
      borderRadius: 10,
      padding: '10px 14px',
      outline: 'none',
      fontSize: 13.5
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: replying,
    style: {
      background: BRAND.ink,
      color: '#fff',
      border: 'none',
      borderRadius: 10,
      padding: '10px 20px',
      fontSize: 13.5,
      fontWeight: 700,
      cursor: replying ? 'not-allowed' : 'pointer'
    }
  }, "ارسال")) : /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      textAlign: 'center',
      background: '#F1F3F5',
      fontSize: 12.5,
      color: BRAND.muted,
      fontWeight: 700
    }
  }, "این تیکت پشتیبانی بسته شده است و امکان ارسال پاسخ وجود ندارد.")) :
  /*#__PURE__*/
  /* Ticket List */
  React.createElement("div", {
    style: {
      border: `1px solid ${BRAND.line}`,
      borderRadius: 18,
      overflow: 'hidden'
    }
  }, tickets.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: 48,
      background: '#FAFBFD',
      color: BRAND.muted
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 32,
    style: {
      marginBottom: 12,
      opacity: 0.5
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      color: BRAND.ink
    }
  }, "شما تیکت پشتیبانی فعالی ندارید."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      marginTop: 4
    }
  }, "در صورت وجود مشکل، از دکمه بالا برای ثبت تیکت استفاده کنید.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff'
    }
  }, tickets.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    onClick: () => setActiveTicketId(t.id),
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 20px',
      borderTop: i === 0 ? 'none' : `1px solid ${BRAND.line}`,
      cursor: 'pointer',
      transition: 'background .1s'
    },
    onMouseEnter: e => e.currentTarget.style.background = '#FAFBFD',
    onMouseLeave: e => e.currentTarget.style.background = '#fff'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      paddingEnd: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontFamily: 'monospace',
      fontSize: 11,
      color: BRAND.muted,
      background: BRAND.blueSoft,
      padding: '3px 6px',
      borderRadius: 4
    }
  }, t.id), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 14.5,
      fontWeight: 800,
      margin: 0,
      color: BRAND.ink,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, t.subject)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: BRAND.muted
    }
  }, "آخرین به روز رسانی: ", t.ago)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: (tStatusColors[t.status] || tStatusColors['باز']).bg,
      color: (tStatusColors[t.status] || tStatusColors['باز']).text,
      fontSize: 11,
      fontWeight: 800,
      padding: '3px 8px',
      borderRadius: 99
    }
  }, t.status), /*#__PURE__*/React.createElement("span", {
    style: {
      color: BRAND.blue,
      fontSize: 13,
      fontWeight: 700
    }
  }, "مشاهده")))))));
};
window.SupportPage = SupportPage;
window.SupportPage = SupportPage;