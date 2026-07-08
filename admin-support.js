// admin-support.jsx — Support FAQ editor, ticket inbox, contact-message inbox

// ---------------------------------------------------------------------
// SUPPORT / FAQ editor
// ---------------------------------------------------------------------
const AdminSupport = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const [faqs, setFaqs] = React.useState(SEED.faqs);
  const [openIdx, setOpenIdx] = React.useState(0);
  const handleSave = () => {
    fetch('/api/faqs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(faqs)
    }).then(res => res.json()).then(data => {
      if (data.success) {
        window.SEED.faqs = faqs;
        alert('تغییرات با موفقیت ذخیره شدند.');
      } else {
        alert('خطا در ذخیره سوالات متداول: ' + (data.error || 'خطای ناشناخته'));
      }
    }).catch(err => {
      console.error("Error saving FAQs:", err);
      alert('خطای برقراری ارتباط با سرور.');
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 340px',
      gap: 18,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Card, {
    header: "هیرو صفحهٔ پشتیبانی"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "تیتر صفحه",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: "چطور می‌توانیم کمک کنیم؟"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: "پاسخ سوالات متداول، مرکز کمک و راه‌های ارتباط مستقیم"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "جستجوی پیش‌فرض"
  }, /*#__PURE__*/React.createElement(Input, {
    value: "چطور پشتیبان بگیرم؟"
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "سوالات متداول",
    headerExtra: /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "primary",
      icon: "plus",
      onClick: () => setFaqs([...faqs, {
        q: 'سوال جدید',
        a: 'پاسخ سوال…'
      }])
    }, "سوال جدید"),
    padding: 6
  }, faqs.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpenIdx(openIdx === i ? -1 : i),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      width: '100%',
      padding: '14px 16px',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      textAlign: 'start'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "drag",
    color: A.faint,
    size: 16
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: A.ink,
      letterSpacing: '-0.01em'
    }
  }, f.q), openIdx !== i && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 3,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, f.a)), /*#__PURE__*/React.createElement("span", {
    style: {
      transform: openIdx === i ? 'rotate(180deg)' : 'none',
      transition: 'transform .14s',
      color: A.muted
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 16
  }))), openIdx === i && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 16px 16px'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "سوال"
  }, /*#__PURE__*/React.createElement(Input, {
    value: f.q,
    onChange: v => setFaqs(faqs.map((x, j) => j === i ? {
      ...x,
      q: v
    } : x))
  })), /*#__PURE__*/React.createElement(Field, {
    label: "پاسخ"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 4,
    value: f.a,
    onChange: v => setFaqs(faqs.map((x, j) => j === i ? {
      ...x,
      a: v
    } : x))
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "primary",
    icon: "check",
    onClick: handleSave
  }, "ذخیره"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    danger: true,
    icon: "trash",
    onClick: () => setFaqs(faqs.filter((_, j) => j !== i))
  }, "حذف")))))), /*#__PURE__*/React.createElement(Card, {
    header: "دسته‌بندی‌های مرکز کمک"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(3, 1fr)',
      gap: 12
    }
  }, [{
    ic: 'cube',
    t: 'شروع به کار',
    n: 12
  }, {
    ic: 'page',
    t: 'مدیریت مشتری',
    n: 8
  }, {
    ic: 'box',
    t: 'فروشگاه پارچه',
    n: 14
  }, {
    ic: 'box',
    t: 'حسابداری',
    n: 9
  }, {
    ic: 'globe',
    t: 'وب‌سایت اختصاصی',
    n: 6
  }, {
    ic: 'gear',
    t: 'تنظیمات و پشتیبانی',
    n: 11
  }].map(c => /*#__PURE__*/React.createElement("div", {
    key: c.t,
    style: {
      padding: 14,
      borderRadius: 12,
      background: A.blueTnt,
      border: `1px solid ${A.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      background: A.blue,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: c.ic,
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontSize: 11,
      color: A.muted,
      fontWeight: 700
    }
  }, c.n, " مقاله")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: A.ink
    }
  }, c.t)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 18
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    full: true,
    icon: "check",
    onClick: handleSave
  }, "ذخیرهٔ تغییرات"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    full: true,
    icon: "eye"
  }, "پیش‌نمایش صفحه")), /*#__PURE__*/React.createElement(Card, {
    header: "آمار جستجوهای اخیر",
    padding: 6
  }, [{
    t: 'فاکتور چاپی',
    n: 142
  }, {
    t: 'پشتیبان‌گیری',
    n: 89
  }, {
    t: 'ثبت سفارش جدید',
    n: 76
  }, {
    t: 'ارسال پیامک گروهی',
    n: 64
  }, {
    t: 'تمدید اشتراک',
    n: 41
  }].map((r, i, arr) => /*#__PURE__*/React.createElement("div", {
    key: r.t,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '11px 16px',
      borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: A.ink2,
      fontWeight: 600
    }
  }, r.t), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontSize: 12,
      color: A.muted,
      fontWeight: 700
    }
  }, r.n))))));
};

// ---------------------------------------------------------------------
// TICKETS
// ---------------------------------------------------------------------
const AdminTickets = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const [tickets, setTickets] = React.useState(window.SEED.tickets || []);
  const [activeId, setActiveId] = React.useState(null);
  const [reply, setReply] = React.useState('');
  const [sf, setSf] = React.useState('همه');
  const [search, setSearch] = React.useState('');
  const tStatus = {
    'باز': 'red',
    'در حال بررسی': 'amber',
    'پاسخ داده شد': 'blue',
    'بسته شده': 'gray'
  };
  const tPrio = {
    'بالا': 'red',
    'متوسط': 'amber',
    'پایین': 'gray'
  };
  const STATUSES = ['همه', 'باز', 'در حال بررسی', 'پاسخ داده شد', 'بسته شده'];

  // Sync tickets with global seed
  React.useEffect(() => {
    setTickets(window.SEED.tickets || []);
  }, [window.SEED.tickets]);

  // Filter tickets
  const filtered = tickets.filter(t => {
    const matchStatus = sf === 'همه' || t.status === sf;
    const matchSearch = !search || t.subject && t.subject.toLowerCase().includes(search.toLowerCase()) || t.user && t.user.toLowerCase().includes(search.toLowerCase()) || t.id && t.id.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });
  const cur = tickets.find(t => t.id === activeId);

  // Send reply handler
  const handleSendReply = async () => {
    if (!reply.trim() || !activeId) return;
    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(activeId)}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          sender_name: 'حسین قاسمی',
          // active admin user
          sender_role: 'admin',
          message: reply
        })
      });
      if (response.ok) {
        const newMsg = await response.json();
        const updated = tickets.map(t => {
          if (t.id === activeId) {
            return {
              ...t,
              status: 'پاسخ داده شد',
              messages: [...(t.messages || []), newMsg]
            };
          }
          return t;
        });
        setTickets(updated);
        window.SEED.tickets = updated;
        setReply('');
      } else {
        alert('خطا در ارسال پاسخ');
      }
    } catch (e) {
      console.error(e);
      alert('خطا در ارتباط با سرور');
    }
  };

  // Update metadata
  const handleMetadataChange = async (newStatus, newPriority) => {
    if (!activeId || !cur) return;
    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(activeId)}/metadata`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: newStatus || cur.status,
          priority: newPriority || cur.priority
        })
      });
      if (response.ok) {
        const updatedTicket = await response.json();
        const updated = tickets.map(t => {
          if (t.id === activeId) {
            return {
              ...t,
              status: updatedTicket.status,
              priority: updatedTicket.priority
            };
          }
          return t;
        });
        setTickets(updated);
        window.SEED.tickets = updated;
      }
    } catch (e) {
      console.error(e);
    }
  };
  const [showDetailMobile, setShowDetailMobile] = React.useState(false);
  return /*#__PURE__*/React.createElement(Card, {
    padding: 0,
    style: {
      height: isMobile ? 'auto' : 'calc(100vh - 140px)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? '320px 1fr' : '380px 1fr',
      flex: 1,
      minHeight: 0
    }
  }, (!isMobile || !showDetailMobile) && /*#__PURE__*/React.createElement("aside", {
    style: {
      borderInlineEnd: isMobile ? 'none' : `1px solid ${A.line2}`,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0,
      background: '#FAFBFD'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      borderBottom: `1px solid ${A.line2}`,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, STATUSES.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onClick: () => setSf(s),
    style: {
      padding: '4px 10px',
      borderRadius: 999,
      border: sf === s ? `1px solid ${A.blue}` : `1px solid ${A.line}`,
      background: sf === s ? A.blueSft : '#fff',
      color: sf === s ? A.blue : A.body,
      fontSize: 11.5,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, s))), /*#__PURE__*/React.createElement(Input, {
    placeholder: "جستجو در تیکت‌ها…",
    value: search,
    onChange: val => setSearch(val)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1
    }
  }, filtered.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "تیکتی یافت نشد.") : filtered.map(t => {
    const isActive = t.id === activeId;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => {
        setActiveId(t.id);
        setShowDetailMobile(true);
      },
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        width: '100%',
        padding: '14px 16px',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        fontFamily: 'inherit',
        textAlign: 'start',
        borderBottom: `1px solid ${A.line2}`,
        borderInlineStart: isActive ? `3px solid ${A.blue}` : '3px solid transparent',
        backgroundColor: isActive ? A.blueTnt : 'transparent',
        transition: 'background-color .1s'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "num",
      style: {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 11,
        color: A.muted,
        fontWeight: 700,
        background: A.bg,
        padding: '3px 6px',
        borderRadius: 4
      }
    }, t.id), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Pill, {
      tone: tStatus[t.status]
    }, t.status), /*#__PURE__*/React.createElement(Pill, {
      tone: tPrio[t.priority]
    }, t.priority))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: A.ink,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        width: '100%'
      }
    }, t.subject), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        fontSize: 11,
        color: A.muted
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: t.user,
      size: 20
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600
      }
    }, t.user)), /*#__PURE__*/React.createElement("span", null, t.ago)));
  }))), (!isMobile || showDetailMobile) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0,
      background: '#fff'
    }
  }, cur ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      padding: '16px 20px',
      borderBottom: `1px solid ${A.line2}`,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minWidth: 0
    }
  }, isMobile && /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowDetailMobile(false),
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-r",
    size: 14
  })), /*#__PURE__*/React.createElement(Avatar, {
    name: cur.user,
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, cur.user), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: 11,
      color: A.muted
    }
  }, cur.id)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 2
    }
  }, "موضوع: ", cur.subject))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 9.5,
      color: A.muted,
      fontWeight: 700
    }
  }, "وضعیت"), /*#__PURE__*/React.createElement("select", {
    value: cur.status,
    onChange: e => handleMetadataChange(e.target.value, null),
    style: {
      padding: '4px 8px',
      borderRadius: 8,
      border: `1px solid ${A.line}`,
      fontSize: 11.5,
      fontWeight: 700,
      outline: 'none',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "باز"
  }, "🔴 باز"), /*#__PURE__*/React.createElement("option", {
    value: "در حال بررسی"
  }, "🟡 در حال بررسی"), /*#__PURE__*/React.createElement("option", {
    value: "پاسخ داده شد"
  }, "🔵 پاسخ داده شد"), /*#__PURE__*/React.createElement("option", {
    value: "بسته شده"
  }, "⚫ بسته شده"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 9.5,
      color: A.muted,
      fontWeight: 700
    }
  }, "اولویت"), /*#__PURE__*/React.createElement("select", {
    value: cur.priority,
    onChange: e => handleMetadataChange(null, e.target.value),
    style: {
      padding: '4px 8px',
      borderRadius: 8,
      border: `1px solid ${A.line}`,
      fontSize: 11.5,
      fontWeight: 700,
      outline: 'none',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "بالا"
  }, "🔴 بالا"), /*#__PURE__*/React.createElement("option", {
    value: "متوسط"
  }, "🟡 متوسط"), /*#__PURE__*/React.createElement("option", {
    value: "پایین"
  }, "🟢 پایین"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px',
      overflowY: 'auto',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      background: '#F8F9FC'
    }
  }, !cur.messages || cur.messages.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 48,
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "پیامی در این تیکت وجود ندارد.") : cur.messages.map((m, idx) => {
    const isAdmin = m.sender_role === 'admin';
    return /*#__PURE__*/React.createElement("div", {
      key: m.id || idx,
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: isAdmin ? 'flex-start' : 'flex-end',
        maxWidth: '75%',
        alignSelf: isAdmin ? 'flex-start' : 'flex-end'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '12px 16px',
        borderRadius: 16,
        borderTopRightRadius: isAdmin ? 16 : 4,
        borderTopLeftRadius: isAdmin ? 4 : 16,
        background: isAdmin ? A.blue : '#fff',
        color: isAdmin ? '#fff' : A.ink,
        boxShadow: '0 2px 8px -2px rgba(11,16,32,.08)',
        border: isAdmin ? 'none' : `1px solid ${A.line}`,
        fontSize: 13,
        lineHeight: 1.85,
        whiteSpace: 'pre-wrap'
      }
    }, m.message), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
        fontSize: 10.5,
        color: A.muted
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 700
      }
    }, m.sender_name), /*#__PURE__*/React.createElement("span", null, "•"), /*#__PURE__*/React.createElement("span", {
      className: "num"
    }, m.created_at ? new Date(m.created_at).toLocaleTimeString('fa-IR', {
      hour: '2-digit',
      minute: '2-digit'
    }) : 'همین الان')));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 18,
      borderTop: `1px solid ${A.line2}`,
      background: A.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: `1px solid ${A.line}`,
      borderRadius: 12,
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    value: reply,
    onChange: e => setReply(e.target.value),
    rows: 3,
    placeholder: `پاسخ سریع به ${cur.user}…`,
    style: {
      width: '100%',
      border: 'none',
      outline: 'none',
      resize: 'vertical',
      fontFamily: 'inherit',
      fontSize: 13.5,
      lineHeight: 1.8,
      color: A.ink
    },
    onKeyDown: e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendReply();
      }
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "send",
    onClick: handleSendReply
  }, "ارسال پاسخ"))))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flex: 1,
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 48,
      color: A.muted,
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      borderRadius: '50%',
      background: A.blueTnt,
      color: A.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "help",
    size: 28
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: A.ink
    }
  }, "مشاهده جزئیات تیکت پشتیبانی"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12
    }
  }, "برای شروع گفتگو و پاسخ به تیکت، یکی از موارد لیست سمت راست را انتخاب کنید.")))));
};

// ---------------------------------------------------------------------
// MESSAGES (contact form submissions) — inbox view
// ---------------------------------------------------------------------
const AdminMessages = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const messages = window.SEED?.messages || [];
  const [active, setActive] = React.useState(messages[0]?.id);
  const cur = messages.find(m => m.id === active);
  const [reply, setReply] = React.useState('');

  // On mobile we show either list OR detail; on desktop both side-by-side.
  const [showDetailMobile, setShowDetailMobile] = React.useState(false);
  React.useEffect(() => {
    if (cur && cur.unread) {
      fetch(`/api/messages/${cur.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          unread: false
        })
      }).then(res => res.json()).then(data => {
        if (data.success) {
          cur.unread = false;
          window.dispatchEvent(new Event('seed-updated'));
        }
      }).catch(err => console.error("Error marking message as read:", err));
    }
  }, [active, cur]);
  return /*#__PURE__*/React.createElement(Card, {
    padding: 0,
    style: {
      height: isMobile ? 'auto' : 'calc(100vh - 140px)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? '300px 1fr' : '340px 1fr',
      flex: 1,
      minHeight: 0
    }
  }, (!isMobile || !showDetailMobile) && /*#__PURE__*/React.createElement("aside", {
    style: {
      borderInlineEnd: isMobile ? 'none' : `1px solid ${A.line2}`,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      borderBottom: `1px solid ${A.line2}`,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "جستجو در پیام‌ها…"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1
    }
  }, messages.map(m => {
    const isActive = m.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: m.id,
      onClick: () => {
        setActive(m.id);
        setShowDetailMobile(true);
      },
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        width: '100%',
        padding: '14px 16px',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        fontFamily: 'inherit',
        textAlign: 'start',
        borderBottom: `1px solid ${A.line2}`,
        borderInlineStart: isActive ? `3px solid ${A.blue}` : '3px solid transparent',
        backgroundColor: isActive ? A.blueTnt : 'transparent'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%'
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: m.name,
      size: 32
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, m.unread && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: A.blue,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: m.unread ? 800 : 700,
        color: A.ink,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, m.name)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: A.muted,
        marginTop: 1
      }
    }, m.ago))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        fontWeight: m.unread ? 700 : 600,
        color: A.ink2,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        width: '100%'
      }
    }, m.subject), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11.5,
        color: A.muted,
        lineHeight: 1.6,
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical'
      }
    }, m.preview));
  }))), (!isMobile || showDetailMobile) && cur && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      padding: '16px 20px',
      borderBottom: `1px solid ${A.line2}`,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minWidth: 0
    }
  }, isMobile && /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowDetailMobile(false),
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-r",
    size: 14
  })), /*#__PURE__*/React.createElement(Avatar, {
    name: cur.name,
    size: 40
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, cur.name), /*#__PURE__*/React.createElement("div", {
    dir: "ltr",
    style: {
      fontSize: 11,
      color: A.muted,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      marginTop: 2
    }
  }, cur.email))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "بایگانی",
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: "inbox",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "ستاره",
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: "star",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    style: window.AdminIconRowBtn(A.red)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0',
      overflowY: 'auto',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      flexWrap: 'wrap',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 800,
      color: A.ink,
      letterSpacing: '-0.02em'
    }
  }, cur.subject), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: "blue"
  }, "پیام تماس"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: A.muted
    }
  }, cur.ago))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      borderRadius: 12,
      background: A.bg,
      border: `1px solid ${A.line}`,
      fontSize: 13.5,
      color: A.ink2,
      lineHeight: 1.9
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, cur.preview, " متن کامل پیام در این بخش نمایش داده می‌شود؛ شامل سوالات، اطلاعات تماس و درخواست‌های دقیق کاربر. می‌توانید مستقیماً از همین صفحه به کاربر پاسخ بدهید.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(InfoKV, {
    k: "نام",
    v: cur.name
  }), /*#__PURE__*/React.createElement(InfoKV, {
    k: "ایمیل",
    v: cur.email,
    mono: true
  }), /*#__PURE__*/React.createElement(InfoKV, {
    k: "تلفن",
    v: cur.phone,
    mono: true
  }), /*#__PURE__*/React.createElement(InfoKV, {
    k: "موضوع",
    v: cur.subject
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 18,
      borderTop: `1px solid ${A.line2}`,
      background: A.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: `1px solid ${A.line}`,
      borderRadius: 12,
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    value: reply,
    onChange: e => setReply(e.target.value),
    rows: 3,
    placeholder: `پاسخ سریع به ${cur.name}…`,
    style: {
      width: '100%',
      border: 'none',
      outline: 'none',
      resize: 'vertical',
      fontFamily: 'inherit',
      fontSize: 13.5,
      lineHeight: 1.8,
      color: A.ink
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4
    }
  }, ['image', 'link', 'doc'].map(i => /*#__PURE__*/React.createElement("button", {
    key: i,
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: i,
    size: 14
  })))), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "send"
  }, "ارسال پاسخ")))))));
};
const InfoKV = ({
  k,
  v,
  mono
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    padding: 10,
    borderRadius: 10,
    background: A.bg,
    border: `1px solid ${A.line}`
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10.5,
    color: A.muted,
    fontWeight: 700,
    marginBottom: 4
  }
}, k), /*#__PURE__*/React.createElement("div", {
  dir: mono ? 'ltr' : 'rtl',
  style: {
    fontSize: 12.5,
    color: A.ink,
    fontWeight: 700,
    fontFamily: mono ? '"JetBrains Mono", ui-monospace, monospace' : 'inherit',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  }
}, v));
window.AdminSupport = AdminSupport;
window.AdminTickets = AdminTickets;
window.AdminMessages = AdminMessages;