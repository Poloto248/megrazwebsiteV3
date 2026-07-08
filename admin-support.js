// admin-support.jsx — Support FAQ editor, ticket inbox, contact-message inbox

// ---------------------------------------------------------------------
// SUPPORT / FAQ editor
// ---------------------------------------------------------------------
const AdminSupport = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const [faqs, setFaqs] = React.useState(window.SEED.faqs || []);
  const [openIdx, setOpenIdx] = React.useState(0);
  const [saving, setSaving] = React.useState(false);
  const sp = window.SEED.support_page || {};
  const [heroTitle, setHeroTitle] = React.useState(sp.heroTitle || 'چطور می‌توانیم کمک‌تان کنیم؟');
  const [heroDesc, setHeroDesc] = React.useState(sp.heroDesc || 'پاسخ سوالات متداول، مرکز کمک و راه‌های ارتباط مستقیم');
  const [searchPlaceholder, setSearchPlaceholder] = React.useState(sp.searchPlaceholder || 'جستجو در راهنماها...');
  const handleSaveHero = () => {
    setSaving(true);
    fetch('/api/pages/support', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        heroTitle,
        heroDesc,
        searchPlaceholder
      })
    }).then(r => r.json()).then(d => {
      setSaving(false);
      if (d.success) {
        window.SEED.support_page = {
          heroTitle,
          heroDesc,
          searchPlaceholder
        };
        alert('هیرو صفحه ذخیره شد.');
      } else {
        alert('خطا: ' + (d.error || 'ناشناخته'));
      }
    }).catch(() => {
      setSaving(false);
      alert('خطای ارتباط با سرور.');
    });
  };
  const handleSaveFaqs = () => {
    setSaving(true);
    fetch('/api/faqs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(faqs)
    }).then(res => res.json()).then(data => {
      setSaving(false);
      if (data.success) {
        window.SEED.faqs = faqs;
        alert('سوالات متداول ذخیره شدند.');
      } else {
        alert('خطا در ذخیره سوالات متداول: ' + (data.error || 'خطای ناشناخته'));
      }
    }).catch(err => {
      setSaving(false);
      console.error("Error saving FAQs:", err);
      alert('خطای برقراری ارتباط با سرور.');
    });
  };
  const handleDeleteFaq = i => {
    if (!confirm('این سوال حذف شود؟')) return;
    const updated = faqs.filter((_, j) => j !== i);
    setFaqs(updated);
    setOpenIdx(-1);
    fetch('/api/faqs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updated)
    }).then(r => r.json()).then(d => {
      if (d.success) window.SEED.faqs = updated;
    }).catch(() => {});
  };
  const handleSaveAll = () => {
    setSaving(true);
    Promise.all([fetch('/api/pages/support', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        heroTitle,
        heroDesc,
        searchPlaceholder
      })
    }).then(r => r.json()), fetch('/api/faqs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(faqs)
    }).then(r => r.json())]).then(([heroRes, faqRes]) => {
      setSaving(false);
      if (heroRes.success && faqRes.success) {
        window.SEED.support_page = {
          heroTitle,
          heroDesc,
          searchPlaceholder
        };
        window.SEED.faqs = faqs;
        alert('تمام تغییرات با موفقیت ذخیره شدند.');
      } else {
        alert('خطا در ذخیره‌سازی. لطفاً دوباره تلاش کنید.');
      }
    }).catch(() => {
      setSaving(false);
      alert('خطای ارتباط با سرور.');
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
    value: heroTitle,
    onChange: setHeroTitle
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: heroDesc,
    onChange: setHeroDesc
  })), /*#__PURE__*/React.createElement(Field, {
    label: "متن پیش‌فرض جستجو"
  }, /*#__PURE__*/React.createElement(Input, {
    value: searchPlaceholder,
    onChange: setSearchPlaceholder
  })), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "primary",
    icon: "check",
    onClick: handleSaveHero,
    disabled: saving
  }, "ذخیره هیرو")), /*#__PURE__*/React.createElement(Card, {
    header: "سوالات متداول",
    headerExtra: /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "primary",
      icon: "plus",
      onClick: () => {
        setFaqs([...faqs, {
          q: 'سوال جدید',
          a: 'پاسخ سوال…'
        }]);
        setOpenIdx(faqs.length);
      }
    }, "سوال جدید"),
    padding: 6
  }, faqs.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "هنوز سوالی ثبت نشده."), faqs.map((f, i) => /*#__PURE__*/React.createElement("div", {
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
    onClick: handleSaveFaqs,
    disabled: saving
  }, "ذخیره"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    danger: true,
    icon: "trash",
    onClick: () => handleDeleteFaq(i)
  }, "حذف"))))))), /*#__PURE__*/React.createElement("div", {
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
    onClick: handleSaveAll,
    disabled: saving
  }, saving ? 'در حال ذخیره…' : 'ذخیرهٔ همه تغییرات'), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    full: true,
    icon: "eye",
    onClick: () => window.open('/support', '_blank')
  }, "پیش‌نمایش صفحه")), /*#__PURE__*/React.createElement(Card, {
    header: "خلاصه سوالات",
    padding: 6
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: A.ink2,
      fontWeight: 600
    }
  }, "تعداد سوالات متداول"), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontSize: 14,
      color: A.blue,
      fontWeight: 800
    }
  }, faqs.length))), faqs.slice(0, 5).map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 16px',
      borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: A.ink2,
      fontWeight: 600,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      maxWidth: 200
    }
  }, f.q), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setOpenIdx(i);
      window.scrollTo({
        top: 0
      });
    },
    style: {
      fontSize: 11,
      color: A.blue,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontWeight: 700
    }
  }, "ویرایش"))))));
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

  // Delete ticket
  const handleDeleteTicket = async ticketId => {
    if (!confirm('این تیکت و تمام پیام‌های آن حذف شود؟')) return;
    try {
      const r = await fetch(`/api/tickets/${encodeURIComponent(ticketId)}`, {
        method: 'DELETE'
      });
      if (r.ok) {
        const updated = tickets.filter(t => t.id !== ticketId);
        setTickets(updated);
        window.SEED.tickets = updated;
        if (activeId === ticketId) {
          setActiveId(null);
          setShowDetailMobile(false);
        }
      } else {
        alert('خطا در حذف تیکت');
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

  // Auto-scroll messages to bottom when ticket changes or new message arrives
  const msgEndRef = React.useRef(null);
  React.useEffect(() => {
    if (msgEndRef.current) msgEndRef.current.scrollIntoView({
      behavior: 'smooth'
    });
  }, [activeId, cur?.messages?.length]);
  return /*#__PURE__*/React.createElement(Card, {
    padding: 0,
    bodyFill: true,
    style: {
      height: isMobile ? 'auto' : 'calc(100vh - 140px)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? '320px 1fr' : '380px 1fr',
      gridTemplateRows: '1fr',
      flex: 1,
      minHeight: 0,
      overflow: 'hidden'
    }
  }, (!isMobile || !showDetailMobile) && /*#__PURE__*/React.createElement("aside", {
    style: {
      borderInlineEnd: isMobile ? 'none' : `1px solid ${A.line2}`,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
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
      overflow: 'hidden',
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
      gap: 10,
      flexWrap: 'wrap'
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
  }, "🟢 پایین"))), /*#__PURE__*/React.createElement("div", {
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
  }, "عملیات"), /*#__PURE__*/React.createElement("button", {
    title: "حذف تیکت",
    onClick: () => handleDeleteTicket(cur.id),
    style: {
      padding: '4px 10px',
      borderRadius: 8,
      border: `1px solid ${A.red}`,
      fontSize: 11.5,
      fontWeight: 700,
      outline: 'none',
      cursor: 'pointer',
      background: A.redSft,
      color: A.red,
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 13,
    color: A.red
  }), " حذف")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px',
      overflowY: 'auto',
      flex: 1,
      minHeight: 0,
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
  }), /*#__PURE__*/React.createElement("div", {
    ref: msgEndRef
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px',
      borderTop: `2px solid ${A.line2}`,
      background: '#fff',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: A.bg,
      border: `1.5px solid ${reply.trim() ? A.blue : A.line}`,
      borderRadius: 14,
      padding: '10px 14px',
      transition: 'border-color .15s',
      boxShadow: reply.trim() ? `0 0 0 3px ${A.blueTnt}` : 'none'
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    value: reply,
    onChange: e => {
      setReply(e.target.value);
      e.target.style.height = 'auto';
      e.target.style.height = Math.min(e.target.scrollHeight, 180) + 'px';
    },
    rows: 2,
    placeholder: `پاسخ به ${cur.user}… (Enter برای ارسال، Shift+Enter برای خط جدید)`,
    style: {
      width: '100%',
      border: 'none',
      outline: 'none',
      resize: 'none',
      fontFamily: 'inherit',
      fontSize: 13.5,
      lineHeight: 1.8,
      color: A.ink,
      background: 'transparent',
      minHeight: 44,
      maxHeight: 180,
      display: 'block'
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
      justifyContent: 'space-between',
      gap: 8,
      marginTop: 8,
      paddingTop: 8,
      borderTop: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: A.faint
    }
  }, reply.length > 0 && /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      color: reply.length > 1000 ? A.red : A.muted
    }
  }, reply.length)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, reply.trim() && /*#__PURE__*/React.createElement("button", {
    onClick: () => setReply(''),
    style: {
      fontSize: 11.5,
      color: A.muted,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit'
    }
  }, "پاک کردن"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "send",
    onClick: handleSendReply,
    disabled: !reply.trim()
  }, "ارسال پاسخ")))))) : /*#__PURE__*/React.createElement("div", {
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
  const [messages, setMessages] = React.useState(window.SEED?.messages || []);
  const [active, setActive] = React.useState((window.SEED?.messages || [])[0]?.id);
  const cur = messages.find(m => m.id === active);
  const [reply, setReply] = React.useState('');
  const handleDeleteMessage = async msgId => {
    if (!confirm('این پیام حذف شود؟')) return;
    try {
      const r = await fetch(`/api/messages/${msgId}`, {
        method: 'DELETE'
      });
      if (r.ok) {
        const updated = messages.filter(m => m.id !== msgId);
        setMessages(updated);
        window.SEED.messages = updated;
        if (active === msgId) {
          setActive(updated[0]?.id || null);
          setShowDetailMobile(false);
        }
      } else {
        alert('خطا در حذف پیام');
      }
    } catch (e) {
      console.error(e);
      alert('خطا در ارتباط با سرور');
    }
  };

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
          setMessages(prev => prev.map(m => m.id === cur.id ? {
            ...m,
            unread: false
          } : m));
          window.SEED.messages = (window.SEED.messages || []).map(m => m.id === cur.id ? {
            ...m,
            unread: false
          } : m);
        }
      }).catch(err => console.error("Error marking message as read:", err));
    }
  }, [active]);
  return /*#__PURE__*/React.createElement(Card, {
    padding: 0,
    bodyFill: true,
    style: {
      height: isMobile ? 'auto' : 'calc(100vh - 140px)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? '300px 1fr' : '340px 1fr',
      gridTemplateRows: '1fr',
      flex: 1,
      minHeight: 0,
      overflow: 'hidden'
    }
  }, (!isMobile || !showDetailMobile) && /*#__PURE__*/React.createElement("aside", {
    style: {
      borderInlineEnd: isMobile ? 'none' : `1px solid ${A.line2}`,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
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
      overflow: 'hidden',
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
    title: "حذف پیام",
    style: window.AdminIconRowBtn(A.red),
    onClick: () => handleDeleteMessage(cur.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0',
      overflowY: 'auto',
      flex: 1,
      minHeight: 0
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
      padding: '12px 16px',
      borderTop: `2px solid ${A.line2}`,
      background: '#fff',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: A.bg,
      border: `1.5px solid ${reply.trim() ? A.blue : A.line}`,
      borderRadius: 14,
      padding: '10px 14px',
      transition: 'border-color .15s',
      boxShadow: reply.trim() ? `0 0 0 3px ${A.blueTnt}` : 'none'
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    value: reply,
    onChange: e => {
      setReply(e.target.value);
      e.target.style.height = 'auto';
      e.target.style.height = Math.min(e.target.scrollHeight, 180) + 'px';
    },
    rows: 2,
    placeholder: `پاسخ به ${cur.name}… (Enter برای ارسال، Shift+Enter برای خط جدید)`,
    style: {
      width: '100%',
      border: 'none',
      outline: 'none',
      resize: 'none',
      fontFamily: 'inherit',
      fontSize: 13.5,
      lineHeight: 1.8,
      color: A.ink,
      background: 'transparent',
      minHeight: 44,
      maxHeight: 180,
      display: 'block'
    },
    onKeyDown: e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
      }
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      marginTop: 8,
      paddingTop: 8,
      borderTop: `1px solid ${A.line2}`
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
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, reply.trim() && /*#__PURE__*/React.createElement("button", {
    onClick: () => setReply(''),
    style: {
      fontSize: 11.5,
      color: A.muted,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit'
    }
  }, "پاک کردن"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "send",
    disabled: !reply.trim()
  }, "ارسال پاسخ"))))))));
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

// =====================================================================
// HELP CENTER — CATEGORY MANAGER
// =====================================================================
const HELP_ICONS = ['cube', 'ruler', 'box', 'chart', 'globe', 'bell', 'gear', 'page'];
const AdminHelpCategories = () => {
  const {
    isMobile
  } = window.useAdminViewport();
  const [cats, setCats] = React.useState(window.SEED.help_categories || []);
  const [modal, setModal] = React.useState(null); // null | 'new' | category object

  // form state
  const [fId, setFId] = React.useState('');
  const [fIcon, setFIcon] = React.useState('cube');
  const [fSlug, setFSlug] = React.useState('');
  const [fOrder, setFOrder] = React.useState(0);
  const [fVisible, setFVisible] = React.useState(true);
  const [fTitles, setFTitles] = React.useState({});
  const [fDescs, setFDescs] = React.useState({});
  const [fLangTab, setFLangTab] = React.useState('fa');
  const [saving, setSaving] = React.useState(false);
  const langs = window.SEED.languages || [{
    code: 'fa',
    name: 'فارسی'
  }];
  const openNew = () => {
    setFId('');
    setFIcon('cube');
    setFSlug('');
    setFOrder(cats.length);
    setFVisible(true);
    setFTitles({});
    setFDescs({});
    setFLangTab('fa');
    setModal('new');
  };
  const openEdit = cat => {
    setFId(cat.id);
    setFIcon(cat.icon || 'cube');
    setFSlug(cat.slug || '');
    setFOrder(cat.display_order || 0);
    setFVisible(cat.is_visible !== false);
    setFTitles({
      fa: cat.title,
      ...(cat.titles || {})
    });
    setFDescs({
      fa: cat.description,
      ...(cat.descriptions || {})
    });
    setFLangTab('fa');
    setModal(cat);
  };
  const handleSave = () => {
    const title = fTitles['fa'] || '';
    if (!title.trim()) {
      alert('عنوان فارسی را وارد کنید.');
      return;
    }
    setSaving(true);
    const payload = {
      id: fId || undefined,
      icon: fIcon,
      slug: fSlug,
      title,
      description: fDescs['fa'] || '',
      titles: fTitles,
      descriptions: fDescs,
      display_order: fOrder,
      is_visible: fVisible
    };
    fetch('/api/help-categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    }).then(r => r.json()).then(d => {
      setSaving(false);
      if (d.success) {
        // refresh list
        fetch('/api/help-categories').then(r => r.json()).then(list => {
          setCats(list);
          window.SEED.help_categories = list;
          window.dispatchEvent(new Event('seed-updated'));
        });
        setModal(null);
      } else {
        alert('خطا: ' + (d.error || 'نامشخص'));
      }
    }).catch(() => {
      setSaving(false);
      alert('خطای ارتباط.');
    });
  };
  const handleDelete = id => {
    if (!confirm('این دسته‌بندی حذف شود؟ مقالات آن بدون دسته‌بندی باقی می‌مانند.')) return;
    fetch('/api/help-categories/' + encodeURIComponent(id), {
      method: 'DELETE'
    }).then(r => r.json()).then(d => {
      if (d.success) {
        const updated = cats.filter(c => c.id !== id);
        setCats(updated);
        window.SEED.help_categories = updated;
      } else {
        alert('خطا در حذف.');
      }
    }).catch(() => alert('خطای ارتباط.'));
  };
  const handleToggleVisible = cat => {
    fetch('/api/help-categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...cat,
        is_visible: !cat.is_visible
      })
    }).then(r => r.json()).then(d => {
      if (d.success) {
        const updated = cats.map(c => c.id === cat.id ? {
          ...c,
          is_visible: !cat.is_visible
        } : c);
        setCats(updated);
        window.SEED.help_categories = updated;
      }
    }).catch(() => {});
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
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
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: A.muted,
      fontWeight: 600
    }
  }, cats.length, " دسته‌بندی")), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus",
    onClick: openNew
  }, "دسته‌بندی جدید")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: 16
    }
  }, cats.map(cat => /*#__PURE__*/React.createElement(Card, {
    key: cat.id,
    padding: 18,
    style: {
      opacity: cat.is_visible ? 1 : 0.6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: A.blueSft,
      color: A.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: cat.icon || 'cube',
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 800,
      color: A.ink,
      letterSpacing: '-0.01em'
    }
  }, cat.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: A.muted,
      marginTop: 3,
      lineHeight: 1.5
    }
  }, cat.description)), /*#__PURE__*/React.createElement("span", {
    style: {
      background: A.blueSft,
      color: A.blue,
      fontSize: 11,
      fontWeight: 800,
      padding: '2px 8px',
      borderRadius: 999,
      flexShrink: 0
    }
  }, cat.article_count || 0)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    value: cat.is_visible,
    onChange: () => handleToggleVisible(cat),
    label: "نمایش"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "ویرایش",
    onClick: () => openEdit(cat),
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    onClick: () => handleDelete(cat.id),
    style: window.AdminIconRowBtn(A.red)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  })))))), cats.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      padding: 48,
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "هنوز دسته‌بندی‌ای ایجاد نشده.")), modal && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      background: 'rgba(11,16,32,.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      width: '100%',
      maxWidth: 560,
      maxHeight: '90vh',
      overflow: 'auto',
      padding: 28,
      boxShadow: '0 24px 48px -8px rgba(11,16,32,.22)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 800,
      color: A.ink
    }
  }, fId ? 'ویرایش دسته‌بندی' : 'دسته‌بندی جدید'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setModal(null),
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: A.muted
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "close",
    size: 20
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "آیکون"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, HELP_ICONS.map(ic => /*#__PURE__*/React.createElement("button", {
    key: ic,
    onClick: () => setFIcon(ic),
    style: {
      width: 44,
      height: 44,
      borderRadius: 10,
      border: fIcon === ic ? `2px solid ${A.blue}` : `1px solid ${A.line}`,
      background: fIcon === ic ? A.blueSft : '#fff',
      color: fIcon === ic ? A.blue : A.body,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: ic,
    size: 20
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginBottom: 12,
      borderBottom: `1px solid ${A.line}`,
      paddingBottom: 10
    }
  }, langs.map(l => /*#__PURE__*/React.createElement("button", {
    key: l.code,
    onClick: () => setFLangTab(l.code),
    style: {
      padding: '5px 12px',
      borderRadius: 8,
      border: fLangTab === l.code ? `1px solid ${A.blue}` : `1px solid ${A.line}`,
      background: fLangTab === l.code ? A.blueSft : '#fff',
      color: fLangTab === l.code ? A.blue : A.body,
      fontSize: 12,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, l.name || l.code))), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: fTitles[fLangTab] || '',
    onChange: v => setFTitles({
      ...fTitles,
      [fLangTab]: v
    }),
    placeholder: "عنوان دسته‌بندی"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 2,
    value: fDescs[fLangTab] || '',
    onChange: v => setFDescs({
      ...fDescs,
      [fLangTab]: v
    }),
    placeholder: "توضیح کوتاه"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "اسلاگ (لاتین)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: fSlug,
    onChange: setFSlug,
    dir: "ltr",
    style: {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: 13
    },
    placeholder: "getting-started"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "ترتیب نمایش"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: fOrder,
    onChange: e => setFOrder(parseInt(e.target.value) || 0),
    style: {
      width: 80,
      border: `1px solid ${A.line}`,
      borderRadius: 8,
      padding: '8px 10px',
      fontFamily: 'inherit',
      fontSize: 13
    }
  })), /*#__PURE__*/React.createElement(Field, {
    label: ""
  }, /*#__PURE__*/React.createElement(Toggle, {
    value: fVisible,
    onChange: setFVisible,
    label: "نمایش در وب‌سایت"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "check",
    onClick: handleSave,
    disabled: saving
  }, saving ? 'در حال ذخیره…' : 'ذخیره'), /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    onClick: () => setModal(null)
  }, "انصراف")))));
};

// =====================================================================
// HELP CENTER — ARTICLES LIST
// =====================================================================
const AdminHelpArticles = ({
  go
}) => {
  const {
    isMobile
  } = window.useAdminViewport();
  const [articles, setArticles] = React.useState(window.SEED.help_articles_summary || []);
  const [statusFilter, setStatusFilter] = React.useState('همه');
  const [catFilter, setCatFilter] = React.useState('همه');
  const [q, setQ] = React.useState('');
  React.useEffect(() => {
    fetch('/api/help-articles').then(r => r.json()).then(data => {
      if (Array.isArray(data)) {
        setArticles(data);
        window.SEED.help_articles_summary = data;
      }
    }).catch(() => {});
  }, []);
  const cats = window.SEED.help_categories || [];
  const filtered = articles.filter(a => {
    if (statusFilter !== 'همه' && a.status !== statusFilter) return false;
    if (catFilter !== 'همه' && a.category_id !== catFilter) return false;
    if (q && !(a.title || '').includes(q)) return false;
    return true;
  });
  const handleDelete = id => {
    if (!confirm('این مقاله حذف شود؟')) return;
    fetch('/api/help-articles/' + id, {
      method: 'DELETE'
    }).then(r => r.json()).then(d => {
      if (d.success) {
        const updated = articles.filter(a => a.id !== id);
        setArticles(updated);
        window.SEED.help_articles_summary = updated;
      } else {
        alert('خطا در حذف.');
      }
    }).catch(() => alert('خطای ارتباط.'));
  };
  const COUNTS = {
    همه: articles.length,
    'منتشر شده': articles.filter(a => a.status === 'منتشر شده').length,
    'پیش‌نویس': articles.filter(a => a.status === 'پیش‌نویس').length
  };
  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: 13
  };
  const thStyle = {
    padding: '12px 14px',
    textAlign: 'start',
    fontWeight: 700,
    fontSize: 11.5,
    color: A.muted,
    background: A.bg,
    whiteSpace: 'nowrap'
  };
  const tdStyle = {
    padding: '14px 14px',
    verticalAlign: 'middle'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      gap: 12,
      flexWrap: 'wrap',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, Object.entries(COUNTS).map(([k, v]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setStatusFilter(k),
    style: {
      padding: '7px 14px',
      borderRadius: 999,
      border: statusFilter === k ? `1px solid ${A.blue}` : `1px solid ${A.line}`,
      background: statusFilter === k ? A.blueSft : '#fff',
      color: statusFilter === k ? A.blue : A.body,
      fontSize: 12.5,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, k, /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      background: statusFilter === k ? A.blue : A.line2,
      color: statusFilter === k ? '#fff' : A.muted,
      padding: '0 6px',
      borderRadius: 999,
      fontSize: 10.5,
      fontWeight: 800
    }
  }, v)))), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus",
    onClick: () => go('help-article-editor')
  }, "راهنمای جدید")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      padding: '14px 20px',
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      minWidth: 220,
      maxWidth: 360
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      insetInlineEnd: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      color: A.muted
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "search",
    size: 16
  })), /*#__PURE__*/React.createElement(Input, {
    value: q,
    onChange: setQ,
    placeholder: "جستجو در عنوان…"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 200
    }
  }, /*#__PURE__*/React.createElement(Select, {
    value: catFilter,
    onChange: setCatFilter,
    options: ['همه', ...cats.map(c => ({
      label: c.title,
      value: c.id
    }))]
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginInlineStart: 'auto'
    }
  }, filtered.length, " مقاله"))), /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, isMobile ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 0
    }
  }, filtered.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.id,
    style: {
      padding: '14px 16px',
      borderBottom: `1px solid ${A.line2}`,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: a.status === 'منتشر شده' ? 'green' : 'gray'
  }, a.status), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: A.muted
    }
  }, a.category_title || '—')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: A.ink
    }
  }, a.title || '(بدون عنوان)'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "outline",
    icon: "pen",
    onClick: () => go('help-article-editor', {
      id: a.id
    })
  }, "ویرایش"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    danger: true,
    icon: "trash",
    onClick: () => handleDelete(a.id)
  })))), filtered.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 48,
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "مقاله‌ای یافت نشد.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: tableStyle
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "عنوان"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "دسته‌بندی"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "وضعیت"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "بازدید"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "تاریخ"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...thStyle,
      textAlign: 'end',
      paddingInlineEnd: 20
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, filtered.map(a => /*#__PURE__*/React.createElement("tr", {
    key: a.id,
    style: {
      borderTop: `1px solid ${A.line2}`
    },
    onMouseEnter: e => e.currentTarget.style.background = '#FAFBFE',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent'
  }, /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => go('help-article-editor', {
      id: a.id
    }),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      textAlign: 'start',
      padding: 0,
      fontSize: 13.5,
      fontWeight: 700,
      color: A.ink
    }
  }, a.title || '(بدون عنوان)')), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: "gray"
  }, a.category_title || '—')), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: a.status === 'منتشر شده' ? 'green' : 'gray'
  }, a.status)), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      color: A.muted,
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, (a.views || 0).toLocaleString('fa-IR'))), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      color: A.muted,
      fontSize: 12.5
    }
  }, a.created_at ? new Date(a.created_at).toLocaleDateString('fa-IR') : '—'), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      paddingInlineEnd: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "ویرایش",
    onClick: () => go('help-article-editor', {
      id: a.id
    }),
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    onClick: () => handleDelete(a.id),
    style: window.AdminIconRowBtn(A.red)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  })))))), filtered.length === 0 && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 6,
    style: {
      padding: 48,
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "مقاله‌ای یافت نشد.")))))));
};

// =====================================================================
// HELP CENTER — ARTICLE EDITOR
// =====================================================================
const BLOCK_TYPES = [{
  t: 'p',
  label: 'پاراگراف'
}, {
  t: 'h2',
  label: 'عنوان ۲'
}, {
  t: 'h3',
  label: 'عنوان ۳'
}, {
  t: 'tip',
  label: 'نکته'
}, {
  t: 'warning',
  label: 'هشدار'
}, {
  t: 'code',
  label: 'کد'
}, {
  t: 'steps',
  label: 'مراحل'
}, {
  t: 'image',
  label: 'تصویر'
}];
const BlockEditor = ({
  blocks,
  onChange
}) => {
  const [showPicker, setShowPicker] = React.useState(false);
  const addBlock = type => {
    let newBlock;
    if (type === 'steps') newBlock = {
      type,
      items: ['مرحله اول']
    };else if (type === 'image') newBlock = {
      type,
      src: '',
      alt: ''
    };else newBlock = {
      type,
      text: ''
    };
    onChange([...blocks, newBlock]);
    setShowPicker(false);
  };
  const updateBlock = (i, patch) => {
    onChange(blocks.map((b, j) => j === i ? {
      ...b,
      ...patch
    } : b));
  };
  const removeBlock = i => onChange(blocks.filter((_, j) => j !== i));
  const moveBlock = (i, dir) => {
    const arr = [...blocks];
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    onChange(arr);
  };
  const blockStyle = {
    border: `1px solid ${A.line}`,
    borderRadius: 10,
    padding: 12,
    background: '#fff',
    marginBottom: 8
  };
  const areaStyle = {
    width: '100%',
    border: 'none',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'inherit',
    fontSize: 13.5,
    lineHeight: 1.85,
    color: A.ink,
    background: 'transparent',
    minHeight: 38
  };
  const renderBlock = (b, i) => {
    const controls = /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 4,
        marginInlineStart: 'auto'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => moveBlock(i, -1),
      disabled: i === 0,
      style: {
        ...window.AdminIconRowBtn(),
        padding: 4
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: "chev-d",
      size: 13,
      style: {
        transform: 'rotate(180deg)'
      }
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => moveBlock(i, 1),
      disabled: i === blocks.length - 1,
      style: {
        ...window.AdminIconRowBtn(),
        padding: 4
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: "chev-d",
      size: 13
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => removeBlock(i),
      style: {
        ...window.AdminIconRowBtn(A.red),
        padding: 4
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: "trash",
      size: 13
    })));
    if (b.type === 'steps') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: blockStyle
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 10
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 700,
          color: A.muted,
          background: A.bg,
          padding: '2px 8px',
          borderRadius: 999
        }
      }, "مراحل"), controls), (b.items || []).map((item, si) => /*#__PURE__*/React.createElement("div", {
        key: si,
        style: {
          display: 'flex',
          gap: 8,
          marginBottom: 6,
          alignItems: 'center'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 22,
          height: 22,
          borderRadius: '50%',
          background: A.blue,
          color: '#fff',
          fontSize: 11,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }
      }, si + 1), /*#__PURE__*/React.createElement("input", {
        value: item,
        onChange: e => {
          const items = [...(b.items || [])];
          items[si] = e.target.value;
          updateBlock(i, {
            items
          });
        },
        style: {
          flex: 1,
          border: `1px solid ${A.line}`,
          borderRadius: 8,
          padding: '6px 10px',
          fontFamily: 'inherit',
          fontSize: 13
        }
      }), /*#__PURE__*/React.createElement("button", {
        onClick: () => {
          const items = (b.items || []).filter((_, k) => k !== si);
          updateBlock(i, {
            items
          });
        },
        style: {
          ...window.AdminIconRowBtn(A.red),
          padding: 4
        }
      }, /*#__PURE__*/React.createElement(AI, {
        n: "close",
        size: 12
      })))), /*#__PURE__*/React.createElement("button", {
        onClick: () => updateBlock(i, {
          items: [...(b.items || []), 'مرحله جدید']
        }),
        style: {
          fontSize: 12,
          color: A.blue,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontWeight: 700,
          marginTop: 4
        }
      }, "+ افزودن مرحله"));
    }
    if (b.type === 'image') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: blockStyle
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 10
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 700,
          color: A.muted,
          background: A.bg,
          padding: '2px 8px',
          borderRadius: 999
        }
      }, "تصویر"), controls), /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: 8
        }
      }, /*#__PURE__*/React.createElement("input", {
        dir: "ltr",
        value: b.src || '',
        onChange: e => updateBlock(i, {
          src: e.target.value
        }),
        placeholder: "آدرس تصویر (URL یا /uploads/...)",
        style: {
          border: `1px solid ${A.line}`,
          borderRadius: 8,
          padding: '8px 10px',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 12
        }
      }), /*#__PURE__*/React.createElement("input", {
        value: b.alt || '',
        onChange: e => updateBlock(i, {
          alt: e.target.value
        }),
        placeholder: "متن جایگزین (alt)",
        style: {
          border: `1px solid ${A.line}`,
          borderRadius: 8,
          padding: '8px 10px',
          fontFamily: 'inherit',
          fontSize: 13
        }
      }), b.src && /*#__PURE__*/React.createElement("img", {
        src: b.src,
        alt: b.alt || '',
        style: {
          maxHeight: 120,
          borderRadius: 8,
          objectFit: 'cover',
          border: `1px solid ${A.line}`
        }
      })));
    }
    const typeLabel = BLOCK_TYPES.find(bt => bt.t === b.type)?.label || b.type;
    const isCode = b.type === 'code';
    const isTip = b.type === 'tip';
    const isWarn = b.type === 'warning';
    const bg = isTip ? '#EEF7FF' : isWarn ? '#FFF8E6' : '#fff';
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        ...blockStyle,
        background: bg
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        color: isTip ? '#1A6FBF' : isWarn ? '#A07000' : A.muted,
        background: isTip ? '#D8EDFF' : isWarn ? '#FFF0C0' : A.bg,
        padding: '2px 8px',
        borderRadius: 999
      }
    }, isTip ? '💡 ' : isWarn ? '⚠️ ' : '', typeLabel), controls), /*#__PURE__*/React.createElement("textarea", {
      value: b.text || '',
      onChange: e => updateBlock(i, {
        text: e.target.value
      }),
      style: {
        ...areaStyle,
        fontFamily: isCode ? '"JetBrains Mono", monospace' : 'inherit',
        fontSize: isCode ? 12 : 13.5,
        background: isCode ? '#1E2332' : 'transparent',
        color: isCode ? '#A8D0FF' : A.ink,
        borderRadius: isCode ? 8 : 0,
        padding: isCode ? '12px 14px' : 0
      },
      rows: b.type === 'p' ? 3 : 2,
      placeholder: b.type === 'p' ? 'متن پاراگراف…' : b.type === 'h2' ? 'عنوان بخش…' : b.type === 'h3' ? 'زیرعنوان…' : 'محتوا…'
    }));
  };
  return /*#__PURE__*/React.createElement("div", null, blocks.map((b, i) => renderBlock(b, i)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowPicker(p => !p),
    style: {
      width: '100%',
      padding: '10px',
      border: `2px dashed ${A.line}`,
      borderRadius: 10,
      background: 'transparent',
      color: A.muted,
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 13,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "plus",
    size: 16
  }), " افزودن بلاک"), showPicker && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '110%',
      insetInlineStart: 0,
      background: '#fff',
      border: `1px solid ${A.line}`,
      borderRadius: 12,
      boxShadow: '0 8px 24px -6px rgba(11,16,32,.18)',
      zIndex: 99,
      padding: 8,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      minWidth: 280
    }
  }, BLOCK_TYPES.map(bt => /*#__PURE__*/React.createElement("button", {
    key: bt.t,
    onClick: () => addBlock(bt.t),
    style: {
      padding: '6px 12px',
      border: `1px solid ${A.line}`,
      borderRadius: 8,
      background: '#fff',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 12.5,
      fontWeight: 700,
      color: A.body
    }
  }, bt.label)))));
};
const AdminHelpArticleEditor = ({
  go,
  arg
}) => {
  const {
    isMobile
  } = window.useAdminViewport();
  const langs = window.SEED.languages || [{
    code: 'fa',
    name: 'فارسی'
  }];
  const cats = window.SEED.help_categories || [];
  const [langTab, setLangTab] = React.useState('fa');
  const [translations, setTranslations] = React.useState({
    fa: {
      title: '',
      excerpt: '',
      body: [],
      seo_title: '',
      seo_description: '',
      seo_keywords: ''
    }
  });
  const [catId, setCatId] = React.useState('');
  const [status, setStatus] = React.useState('پیش‌نویس');
  const [order, setOrder] = React.useState(0);
  const [slug, setSlug] = React.useState('');
  const [featuredImage, setFeaturedImage] = React.useState('');
  const [saving, setSaving] = React.useState(false);
  const [seoOpen, setSeoOpen] = React.useState(false);
  const [articleId, setArticleId] = React.useState(arg?.id || null);

  // Load article on mount if editing
  React.useEffect(() => {
    if (!arg?.id) return;
    fetch('/api/help-articles/' + arg.id).then(r => r.json()).then(data => {
      setArticleId(data.id);
      setCatId(data.category_id || '');
      setStatus(data.status || 'پیش‌نویس');
      setOrder(data.display_order || 0);
      setSlug(data.slug || '');
      setFeaturedImage(data.featured_image || '');
      setTranslations(data.translations || {
        fa: {
          title: '',
          excerpt: '',
          body: [],
          seo_title: '',
          seo_description: '',
          seo_keywords: ''
        }
      });
    }).catch(() => alert('خطا در بارگذاری مقاله.'));
  }, [arg?.id]);
  const curTrans = translations[langTab] || {
    title: '',
    excerpt: '',
    body: [],
    seo_title: '',
    seo_description: '',
    seo_keywords: ''
  };
  const updateTrans = patch => {
    setTranslations(prev => ({
      ...prev,
      [langTab]: {
        ...prev[langTab],
        ...patch
      }
    }));
  };

  // Auto-generate slug from fa title
  const handleFaTitle = v => {
    updateTrans({
      title: v
    });
    if (!articleId && langTab === 'fa' && !slug) {
      // simple transliteration: use timestamp-based slug
      const s = v.trim().replace(/\s+/g, '-').replace(/[^؀-ۿa-zA-Z0-9-]/g, '').slice(0, 40) + '-' + Date.now().toString(36);
      setSlug(s);
    }
  };
  const handleSave = () => {
    const faTitle = (translations['fa'] || {}).title || '';
    if (!faTitle.trim()) {
      alert('عنوان فارسی را وارد کنید.');
      return;
    }
    if (!slug.trim()) {
      alert('اسلاگ مقاله را وارد کنید.');
      return;
    }
    setSaving(true);
    fetch('/api/help-articles', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: articleId,
        slug,
        category_id: catId || null,
        status,
        display_order: order,
        featured_image: featuredImage,
        translations
      })
    }).then(r => r.json()).then(d => {
      setSaving(false);
      if (d.success) {
        if (!articleId) setArticleId(d.id);
        // Update SEED summary
        fetch('/api/help-articles').then(r => r.json()).then(list => {
          if (Array.isArray(list)) {
            window.SEED.help_articles_summary = list;
          }
        }).catch(() => {});
        alert('مقاله ذخیره شد.');
      } else {
        alert('خطا: ' + (d.error || 'نامشخص'));
      }
    }).catch(() => {
      setSaving(false);
      alert('خطای ارتباط.');
    });
  };
  const activeLangs = langs.filter(l => translations[l.code]);
  const inactiveLangs = langs.filter(l => !translations[l.code]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 300px',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, langs.map(l => {
    const hasTrans = !!translations[l.code];
    const isActive = langTab === l.code;
    return /*#__PURE__*/React.createElement("button", {
      key: l.code,
      onClick: () => {
        if (!hasTrans) setTranslations(prev => ({
          ...prev,
          [l.code]: {
            title: '',
            excerpt: '',
            body: [],
            seo_title: '',
            seo_description: '',
            seo_keywords: ''
          }
        }));
        setLangTab(l.code);
      },
      style: {
        padding: '6px 14px',
        borderRadius: 999,
        border: isActive ? `1px solid ${A.blue}` : hasTrans ? `1px solid ${A.green}` : `1px solid ${A.line}`,
        background: isActive ? A.blueSft : hasTrans ? A.greenSft : '#fff',
        color: isActive ? A.blue : hasTrans ? A.green : A.muted,
        fontSize: 12.5,
        fontWeight: 700,
        cursor: 'pointer'
      }
    }, l.name || l.code, !hasTrans && /*#__PURE__*/React.createElement("span", {
      style: {
        marginInlineStart: 4,
        opacity: 0.6
      }
    }, "+"));
  })), /*#__PURE__*/React.createElement(Card, {
    padding: 20
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: curTrans.title || '',
    onChange: e => langTab === 'fa' ? handleFaTitle(e.target.value) : updateTrans({
      title: e.target.value
    }),
    placeholder: "عنوان مقاله راهنما…",
    style: {
      width: '100%',
      border: 'none',
      outline: 'none',
      fontSize: 22,
      fontWeight: 800,
      color: A.ink,
      fontFamily: 'inherit',
      letterSpacing: '-0.02em',
      borderBottom: `2px solid ${A.line2}`,
      paddingBottom: 14,
      marginBottom: 14
    }
  }), /*#__PURE__*/React.createElement("textarea", {
    value: curTrans.excerpt || '',
    onChange: e => updateTrans({
      excerpt: e.target.value
    }),
    placeholder: "خلاصه کوتاه (excerpt)…",
    rows: 2,
    style: {
      width: '100%',
      border: 'none',
      outline: 'none',
      resize: 'none',
      fontFamily: 'inherit',
      fontSize: 14.5,
      color: A.body,
      lineHeight: 1.7
    }
  })), /*#__PURE__*/React.createElement(BlockEditor, {
    blocks: curTrans.body || [],
    onChange: body => updateTrans({
      body
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setSeoOpen(p => !p),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 13,
      fontWeight: 700,
      color: A.muted,
      padding: '8px 0'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: seoOpen ? 'chev-d' : 'chev-r',
    size: 16
  }), "تنظیمات SEO"), seoOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 10,
      padding: 14,
      background: A.bg,
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عنوان SEO"
  }, /*#__PURE__*/React.createElement(Input, {
    value: curTrans.seo_title || '',
    onChange: v => updateTrans({
      seo_title: v
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح SEO"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 2,
    value: curTrans.seo_description || '',
    onChange: v => updateTrans({
      seo_description: v
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "کلیدواژه‌ها"
  }, /*#__PURE__*/React.createElement(Input, {
    value: curTrans.seo_keywords || '',
    onChange: v => updateTrans({
      seo_keywords: v
    })
  })))))), /*#__PURE__*/React.createElement("div", {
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
    onClick: handleSave,
    disabled: saving
  }, saving ? 'در حال ذخیره…' : 'ذخیره'), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    full: true,
    icon: "eye",
    onClick: () => slug && window.open('/help/' + slug + '?preview=1', '_blank')
  }, "پیش‌نمایش"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    full: true,
    onClick: () => go('help-articles')
  }, "بازگشت به لیست")), /*#__PURE__*/React.createElement(Card, {
    header: "تنظیمات",
    padding: 18
  }, /*#__PURE__*/React.createElement(Field, {
    label: "دسته‌بندی"
  }, /*#__PURE__*/React.createElement(Select, {
    value: catId,
    onChange: setCatId,
    options: [{
      label: '— بدون دسته‌بندی —',
      value: ''
    }, ...cats.map(c => ({
      label: c.title,
      value: c.id
    }))]
  })), /*#__PURE__*/React.createElement(Field, {
    label: "وضعیت"
  }, /*#__PURE__*/React.createElement(Select, {
    value: status,
    onChange: setStatus,
    options: ['پیش‌نویس', 'منتشر شده']
  })), /*#__PURE__*/React.createElement(Field, {
    label: "ترتیب نمایش"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: order,
    onChange: e => setOrder(parseInt(e.target.value) || 0),
    style: {
      width: 80,
      border: `1px solid ${A.line}`,
      borderRadius: 8,
      padding: '8px 10px',
      fontFamily: 'inherit',
      fontSize: 13
    }
  })), /*#__PURE__*/React.createElement(Field, {
    label: "اسلاگ"
  }, /*#__PURE__*/React.createElement(Input, {
    dir: "ltr",
    value: slug,
    onChange: setSlug,
    style: {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: 12
    },
    placeholder: "my-article-slug"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تصویر شاخص (URL)"
  }, /*#__PURE__*/React.createElement(Input, {
    dir: "ltr",
    value: featuredImage,
    onChange: setFeaturedImage,
    placeholder: "/uploads/..."
  }), featuredImage && /*#__PURE__*/React.createElement("img", {
    src: featuredImage,
    alt: "",
    style: {
      marginTop: 8,
      width: '100%',
      maxHeight: 120,
      objectFit: 'cover',
      borderRadius: 8,
      border: `1px solid ${A.line}`
    }
  })))));
};
window.AdminHelpCategories = AdminHelpCategories;
window.AdminHelpArticles = AdminHelpArticles;
window.AdminHelpArticleEditor = AdminHelpArticleEditor;