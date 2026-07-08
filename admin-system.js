// admin-system.jsx — Languages, Media library, Users, Settings

// ---------------------------------------------------------------------
// LANGUAGES
// ---------------------------------------------------------------------
const AdminLanguages = () => {
  const {
    isMobile
  } = window.useAdminViewport();
  const [langs, setLangs] = React.useState(SEED.languages || []);
  const [translations, setTranslations] = React.useState({});
  const [langSeo, setLangSeo] = React.useState({});
  const [editingLang, setEditingLang] = React.useState(null); // code of language being edited
  const [editMode, setEditMode] = React.useState('trans'); // 'trans' | 'seo'
  const [searchQ, setSearchQ] = React.useState('');
  const [filterMode, setFilterMode] = React.useState('all'); // 'all' | 'missing'
  const [saving, setSaving] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [seoForm, setSeoForm] = React.useState({});
  const [transEdits, setTransEdits] = React.useState({});
  const showToast = (msg, tone = 'green') => {
    setToast({
      msg,
      tone
    });
    setTimeout(() => setToast(null), 2500);
  };

  // Load translations and language SEO from API
  React.useEffect(() => {
    fetch('/api/translations').then(r => r.json()).then(data => setTranslations(data || {})).catch(() => {});
    fetch('/api/language-seo').then(r => r.json()).then(data => setLangSeo(data || {})).catch(() => {});
  }, []);
  const primaryLang = langs.find(l => l.primary) || langs[0] || {
    code: 'fa',
    name: 'فارسی'
  };

  // Count translation stats
  const allKeys = Object.keys(translations);
  const totalKeys = allKeys.length;
  const getLangProgress = code => {
    if (code === primaryLang.code) return 100;
    if (totalKeys === 0) return 0;
    const filled = allKeys.filter(k => translations[k] && translations[k][code]).length;
    return Math.round(filled / totalKeys * 100);
  };
  const missingForLang = code => allKeys.filter(k => !(translations[k] && translations[k][code])).length;

  // Open translation editor for a language
  const openEditTrans = lang => {
    setEditingLang(lang);
    setEditMode('trans');
    setSearchQ('');
    setFilterMode('all');
    const edits = {};
    allKeys.forEach(k => {
      edits[k] = translations[k] && translations[k][lang.code] || '';
    });
    setTransEdits(edits);
  };
  const openEditSeo = lang => {
    setEditingLang(lang);
    setEditMode('seo');
    setSeoForm(langSeo[lang.code] || {
      seo_title: '',
      seo_description: '',
      seo_keywords: '',
      og_image: '',
      canonical_url: ''
    });
  };
  const saveTrans = async () => {
    if (!editingLang) return;
    setSaving(true);
    try {
      const rows = Object.keys(transEdits).map(key => ({
        key,
        translations: {
          [editingLang.code]: transEdits[key]
        }
      }));
      await fetch('/api/translations/bulk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          rows
        })
      });
      // Update local state
      const updated = {
        ...translations
      };
      Object.keys(transEdits).forEach(k => {
        if (!updated[k]) updated[k] = {};
        updated[k][editingLang.code] = transEdits[k];
      });
      setTranslations(updated);
      showToast('ترجمه‌ها با موفقیت ذخیره شدند');
    } catch (e) {
      showToast('خطا در ذخیره‌سازی', 'red');
    }
    setSaving(false);
  };
  const saveSeo = async () => {
    if (!editingLang) return;
    setSaving(true);
    try {
      await fetch(`/api/language-seo/${editingLang.code}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(seoForm)
      });
      setLangSeo(prev => ({
        ...prev,
        [editingLang.code]: seoForm
      }));
      showToast('تنظیمات سئو ذخیره شدند');
    } catch (e) {
      showToast('خطا در ذخیره‌سازی', 'red');
    }
    setSaving(false);
  };

  // Filtered keys for the editor
  const faTranslations = translations;
  const filteredKeys = allKeys.filter(k => {
    const matchQ = !searchQ || k.includes(searchQ) || faTranslations[k] && faTranslations[k]['fa'] && faTranslations[k]['fa'].includes(searchQ);
    const matchFilter = filterMode === 'all' || !transEdits[k];
    return matchQ && matchFilter;
  });

  // ---- TRANSLATION EDITOR MODAL ----
  if (editingLang && editMode === 'trans') {
    const isRtl = editingLang.rtl;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, toast && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'fixed',
        bottom: 24,
        insetInlineEnd: 24,
        zIndex: 9999,
        background: toast.tone === 'red' ? A.red : A.green,
        color: '#fff',
        borderRadius: 10,
        padding: '12px 20px',
        fontSize: 13,
        fontWeight: 700,
        boxShadow: '0 8px 24px rgba(0,0,0,.18)'
      }
    }, toast.msg), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setEditingLang(null),
      style: {
        background: A.bg,
        border: `1px solid ${A.line}`,
        borderRadius: 10,
        padding: '8px 14px',
        fontSize: 13,
        fontWeight: 700,
        color: A.ink,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: "arrow",
      size: 14
    }), " بازگشت"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 800,
        color: A.ink
      }
    }, "ویرایش ترجمه‌ها — ", editingLang.flag, " ", editingLang.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: A.muted,
        marginTop: 2
      }
    }, filteredKeys.length, " کلید • ", missingForLang(editingLang.code), " کلید ترجمه‌نشده")), /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "outline",
      onClick: () => {
        setEditMode('seo');
        setSeoForm(langSeo[editingLang.code] || {});
      },
      icon: "pen"
    }, "سئو این زبان"), /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "primary",
      onClick: saveTrans,
      disabled: saving
    }, saving ? 'در حال ذخیره…' : 'ذخیره ترجمه‌ها')), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 220
      }
    }, /*#__PURE__*/React.createElement(Input, {
      value: searchQ,
      onChange: e => setSearchQ(e.target.value),
      placeholder: "جستجوی کلید یا متن فارسی…",
      dir: "ltr"
    })), /*#__PURE__*/React.createElement(Select, {
      value: filterMode,
      onChange: e => setFilterMode(e.target.value),
      options: [{
        value: 'all',
        label: 'همه کلیدها'
      }, {
        value: 'missing',
        label: 'فقط ترجمه‌نشده‌ها'
      }],
      style: {
        width: 180
      }
    })), /*#__PURE__*/React.createElement(Card, {
      padding: 0
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        borderBottom: `1px solid ${A.line2}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '12px 20px',
        fontWeight: 800,
        fontSize: 13,
        color: A.ink,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        borderInlineEnd: `1px solid ${A.line2}`
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18
      }
    }, primaryLang.flag || '🇮🇷'), primaryLang.name, " ", /*#__PURE__*/React.createElement(Pill, {
      tone: "blue",
      style: {
        fontSize: 10
      }
    }, "پیش‌فرض")), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '12px 20px',
        fontWeight: 800,
        fontSize: 13,
        color: A.ink,
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18
      }
    }, editingLang.flag), editingLang.name)), /*#__PURE__*/React.createElement("div", {
      style: {
        maxHeight: 'calc(100vh - 320px)',
        overflowY: 'auto'
      }
    }, filteredKeys.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 32,
        textAlign: 'center',
        color: A.muted,
        fontSize: 13
      }
    }, "کلیدی یافت نشد"), filteredKeys.map((key, idx) => {
      const faVal = translations[key] && translations[key][primaryLang.code] || '';
      const hasTranslation = !!transEdits[key];
      const faDir = 'rtl';
      const targetDir = isRtl ? 'rtl' : 'ltr';
      return /*#__PURE__*/React.createElement("div", {
        key: key,
        style: {
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          borderTop: idx === 0 ? 'none' : `1px solid ${A.line2}`,
          background: hasTranslation ? 'transparent' : `${A.amber}08`
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          padding: '14px 20px',
          borderInlineEnd: `1px solid ${A.line2}`
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 10,
          color: A.muted,
          fontFamily: '"JetBrains Mono", ui-monospace, monospace',
          marginBottom: 5,
          letterSpacing: '-0.01em'
        }
      }, key), /*#__PURE__*/React.createElement("div", {
        dir: faDir,
        style: {
          fontSize: 13,
          color: A.ink,
          lineHeight: 1.6,
          minHeight: 20
        }
      }, faVal || /*#__PURE__*/React.createElement("span", {
        style: {
          color: A.muted,
          fontStyle: 'italic'
        }
      }, "—"))), /*#__PURE__*/React.createElement("div", {
        style: {
          padding: '14px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 4
        }
      }, !hasTranslation && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 10,
          color: A.amber,
          fontWeight: 700,
          marginBottom: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 4
        }
      }, /*#__PURE__*/React.createElement(AI, {
        n: "alert",
        size: 10
      }), " نیاز به ترجمه"), /*#__PURE__*/React.createElement("textarea", {
        dir: targetDir,
        value: transEdits[key] || '',
        onChange: e => setTransEdits(prev => ({
          ...prev,
          [key]: e.target.value
        })),
        placeholder: faVal || `ترجمه به ${editingLang.name}…`,
        rows: faVal && faVal.length > 80 ? 3 : 2,
        style: {
          width: '100%',
          resize: 'vertical',
          border: `1px solid ${A.line}`,
          borderRadius: 8,
          padding: '8px 10px',
          fontSize: 13,
          fontFamily: 'inherit',
          color: A.ink,
          lineHeight: 1.6,
          background: '#fff',
          outline: 'none',
          boxSizing: 'border-box',
          transition: 'border-color .15s'
        },
        onFocus: e => {
          e.target.style.borderColor = A.blue;
        },
        onBlur: e => {
          e.target.style.borderColor = A.line;
        }
      })));
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      kind: "ghost",
      onClick: () => setEditingLang(null)
    }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      onClick: saveTrans,
      disabled: saving
    }, saving ? 'در حال ذخیره…' : 'ذخیره همه ترجمه‌ها')));
  }

  // ---- SEO EDITOR FOR LANGUAGE ----
  if (editingLang && editMode === 'seo') {
    const faS = langSeo['fa'] || {};
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, toast && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'fixed',
        bottom: 24,
        insetInlineEnd: 24,
        zIndex: 9999,
        background: toast.tone === 'red' ? A.red : A.green,
        color: '#fff',
        borderRadius: 10,
        padding: '12px 20px',
        fontSize: 13,
        fontWeight: 700,
        boxShadow: '0 8px 24px rgba(0,0,0,.18)'
      }
    }, toast.msg), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setEditMode('trans'),
      style: {
        background: A.bg,
        border: `1px solid ${A.line}`,
        borderRadius: 10,
        padding: '8px 14px',
        fontSize: 13,
        fontWeight: 700,
        color: A.ink,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: "arrow",
      size: 14
    }), " بازگشت"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 800,
        color: A.ink
      }
    }, "سئو — ", editingLang.flag, " ", editingLang.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: A.muted,
        marginTop: 2
      }
    }, "تنظیمات سئو اختصاصی این زبان. عکس‌ها از زبان پیش‌فرض (فارسی) به‌عنوان پیشفرض استفاده می‌شوند.")), /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "primary",
      onClick: saveSeo,
      disabled: saving
    }, saving ? 'در حال ذخیره…' : 'ذخیره سئو')), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Card, {
      header: `سئو ${primaryLang.name} (مرجع)`,
      padding: 16
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Field, {
      label: "عنوان صفحه (فارسی)"
    }, /*#__PURE__*/React.createElement("div", {
      dir: "rtl",
      style: {
        padding: '10px 12px',
        background: A.bg,
        border: `1px solid ${A.line}`,
        borderRadius: 8,
        fontSize: 13,
        color: A.muted,
        lineHeight: 1.5
      }
    }, faS.seo_title || SEED.seo?.title || 'مگراز — نرم‌افزار مدیریت خیاطی')), /*#__PURE__*/React.createElement(Field, {
      label: "توضیحات متا (فارسی)"
    }, /*#__PURE__*/React.createElement("div", {
      dir: "rtl",
      style: {
        padding: '10px 12px',
        background: A.bg,
        border: `1px solid ${A.line}`,
        borderRadius: 8,
        fontSize: 13,
        color: A.muted,
        lineHeight: 1.6
      }
    }, faS.seo_description || SEED.seo?.description || '')), /*#__PURE__*/React.createElement(Field, {
      label: "کلمات کلیدی (فارسی)"
    }, /*#__PURE__*/React.createElement("div", {
      dir: "rtl",
      style: {
        padding: '10px 12px',
        background: A.bg,
        border: `1px solid ${A.line}`,
        borderRadius: 8,
        fontSize: 13,
        color: A.muted
      }
    }, faS.seo_keywords || SEED.seo?.keywords || '')))), /*#__PURE__*/React.createElement(Card, {
      header: `سئو ${editingLang.name} (ویرایش)`,
      padding: 16
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Field, {
      label: `عنوان صفحه (${editingLang.name})`,
      hint: "۶۰ کاراکتر پیشنهادی"
    }, /*#__PURE__*/React.createElement(Input, {
      dir: editingLang.rtl ? 'rtl' : 'ltr',
      value: seoForm.seo_title || '',
      onChange: e => setSeoForm(p => ({
        ...p,
        seo_title: e.target.value
      })),
      placeholder: `عنوان سئو به ${editingLang.name}…`,
      maxLength: 120
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: (seoForm.seo_title || '').length > 60 ? A.amber : A.muted,
        marginTop: 3
      }
    }, (seoForm.seo_title || '').length, " / ۶۰")), /*#__PURE__*/React.createElement(Field, {
      label: `توضیحات متا (${editingLang.name})`,
      hint: "۱۶۰ کاراکتر پیشنهادی"
    }, /*#__PURE__*/React.createElement(Textarea, {
      dir: editingLang.rtl ? 'rtl' : 'ltr',
      rows: 3,
      value: seoForm.seo_description || '',
      onChange: e => setSeoForm(p => ({
        ...p,
        seo_description: e.target.value
      })),
      placeholder: `توضیحات متا به ${editingLang.name}…`,
      maxLength: 280
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: (seoForm.seo_description || '').length > 160 ? A.amber : A.muted,
        marginTop: 3
      }
    }, (seoForm.seo_description || '').length, " / ۱۶۰")), /*#__PURE__*/React.createElement(Field, {
      label: `کلمات کلیدی (${editingLang.name})`,
      hint: "با کاما جدا شوند"
    }, /*#__PURE__*/React.createElement(Input, {
      dir: editingLang.rtl ? 'rtl' : 'ltr',
      value: seoForm.seo_keywords || '',
      onChange: e => setSeoForm(p => ({
        ...p,
        seo_keywords: e.target.value
      })),
      placeholder: "keyword1, keyword2, …"
    })), /*#__PURE__*/React.createElement(Field, {
      label: "Canonical URL",
      hint: "آدرس کانونیکال برای این زبان"
    }, /*#__PURE__*/React.createElement(Input, {
      dir: "ltr",
      value: seoForm.canonical_url || '',
      onChange: e => setSeoForm(p => ({
        ...p,
        canonical_url: e.target.value
      })),
      placeholder: `https://megraz.com/${editingLang.code}/`
    }))))), seoForm.seo_title && /*#__PURE__*/React.createElement(Card, {
      header: "پیش‌نمایش گوگل",
      padding: 16
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 600,
        direction: editingLang.rtl ? 'rtl' : 'ltr'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: A.muted,
        marginBottom: 4
      }
    }, seoForm.canonical_url || `https://megraz.com/${editingLang.code}/`), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 18,
        color: '#1a0dab',
        fontWeight: 600,
        marginBottom: 4
      }
    }, seoForm.seo_title || '—'), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: '#545454',
        lineHeight: 1.6
      }
    }, seoForm.seo_description || '—'))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      kind: "ghost",
      onClick: () => setEditMode('trans')
    }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      onClick: saveSeo,
      disabled: saving
    }, saving ? 'در حال ذخیره…' : 'ذخیره تنظیمات سئو')));
  }

  // ---- MAIN LANGUAGES LIST ----
  const nonPrimaryLangs = langs.filter(l => !l.primary);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 24,
      insetInlineEnd: 24,
      zIndex: 9999,
      background: toast.tone === 'red' ? A.red : A.green,
      color: '#fff',
      borderRadius: 10,
      padding: '12px 20px',
      fontSize: 13,
      fontWeight: 700,
      boxShadow: '0 8px 24px rgba(0,0,0,.18)'
    }
  }, toast.msg), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "زبان‌های فعال",
    value: `${langs.length}`,
    icon: "globe",
    accent: A.blue
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "زبان پیش‌فرض",
    value: primaryLang.name,
    icon: "check",
    accent: A.green
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "نیاز به ترجمه",
    value: `${missingForLang('en')} کلید`,
    icon: "pen",
    accent: A.amber
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "کل کلیدهای ترجمه",
    value: `${totalKeys}`,
    icon: "list",
    accent: A.purple
  })), /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, "زبان‌های موجود")), /*#__PURE__*/React.createElement("div", null, langs.map((l, i) => {
    const progress = getLangProgress(l.code);
    const missing = missingForLang(l.code);
    return /*#__PURE__*/React.createElement("div", {
      key: l.code,
      style: {
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1.6fr 1fr 1.2fr auto',
        gap: 14,
        alignItems: 'center',
        padding: '16px 20px',
        borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 44,
        height: 44,
        borderRadius: 12,
        background: A.bg,
        border: `1px solid ${A.line}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        flexShrink: 0
      }
    }, l.flag), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 800,
        color: A.ink,
        letterSpacing: '-0.01em'
      }
    }, l.name), l.primary && /*#__PURE__*/React.createElement(Pill, {
      tone: "blue"
    }, "پیش‌فرض")), /*#__PURE__*/React.createElement("div", {
      dir: "ltr",
      style: {
        fontSize: 11,
        color: A.muted,
        marginTop: 2,
        fontFamily: '"JetBrains Mono", ui-monospace, monospace'
      }
    }, l.code, " · ", l.rtl ? 'RTL' : 'LTR', " · ", missing > 0 && !l.primary ? `${missing} کلید ترجمه‌نشده` : 'ترجمه کامل'))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 11.5,
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: A.muted,
        fontWeight: 700
      }
    }, "پیشرفت ترجمه"), /*#__PURE__*/React.createElement("span", {
      className: "num",
      style: {
        color: A.ink,
        fontWeight: 800
      }
    }, progress, "٪")), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 8,
        borderRadius: 999,
        background: A.line2
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${progress}%`,
        height: '100%',
        borderRadius: 999,
        background: progress > 90 ? A.green : progress > 60 ? A.blue : A.amber,
        transition: 'width .4s ease'
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Toggle, {
      checked: true,
      label: "نمایش در سایت",
      hint: l.primary ? 'زبان پیش‌فرض همیشه فعال است' : undefined
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        justifyContent: 'flex-end',
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "outline",
      icon: "pen",
      onClick: () => openEditTrans(l)
    }, "ترجمه‌ها"), /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "ghost",
      icon: "pen",
      onClick: () => openEditSeo(l)
    }, "سئو"), !l.primary && /*#__PURE__*/React.createElement("button", {
      style: window.AdminIconRowBtn(A.red),
      title: "حذف زبان"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "trash",
      size: 14
    }))));
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "جدول کلیدهای ترجمه",
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 20px',
      display: 'flex',
      gap: 10,
      borderBottom: `1px solid ${A.line2}`,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 200
    }
  }, /*#__PURE__*/React.createElement(Input, {
    value: searchQ,
    onChange: e => setSearchQ(e.target.value),
    placeholder: "جستجو در کلیدها…",
    dir: "ltr"
  })), /*#__PURE__*/React.createElement(Select, {
    value: filterMode,
    onChange: e => setFilterMode(e.target.value),
    options: [{
      value: 'all',
      label: 'همه کلیدها'
    }, {
      value: 'missing',
      label: 'فقط ترجمه‌نشده‌ها (انگلیسی)'
    }],
    style: {
      width: 200
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: window.AdminTableStyle
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      ...window.AdminThStyle,
      paddingInlineStart: 20,
      width: 200
    }
  }, "کلید"), /*#__PURE__*/React.createElement("th", {
    style: window.AdminThStyle
  }, primaryLang.flag, " ", primaryLang.name), langs.filter(l => !l.primary).slice(0, 3).map(l => /*#__PURE__*/React.createElement("th", {
    key: l.code,
    style: window.AdminThStyle
  }, l.flag, " ", l.name)), /*#__PURE__*/React.createElement("th", {
    style: {
      ...window.AdminThStyle,
      width: 60,
      paddingInlineEnd: 20
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, allKeys.filter(k => {
    const matchQ = !searchQ || k.includes(searchQ) || translations[k] && translations[k]['fa'] && translations[k]['fa'].includes(searchQ);
    const matchF = filterMode === 'all' || !(translations[k] && translations[k]['en']);
    return matchQ && matchF;
  }).slice(0, 30).map(key => /*#__PURE__*/React.createElement("tr", {
    key: key,
    style: {
      borderTop: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...window.AdminTdStyle,
      paddingInlineStart: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    dir: "ltr",
    style: {
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      fontSize: 11,
      color: A.ink2,
      fontWeight: 600
    }
  }, key)), /*#__PURE__*/React.createElement("td", {
    style: {
      ...window.AdminTdStyle,
      fontSize: 12.5,
      color: A.ink,
      maxWidth: 200
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, translations[key] && translations[key][primaryLang.code] || /*#__PURE__*/React.createElement("span", {
    style: {
      color: A.muted
    }
  }, "—"))), langs.filter(l => !l.primary).slice(0, 3).map(l => /*#__PURE__*/React.createElement("td", {
    key: l.code,
    style: {
      ...window.AdminTdStyle,
      fontSize: 12.5,
      maxWidth: 180
    }
  }, translations[key] && translations[key][l.code] ? /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      color: A.ink
    }
  }, translations[key][l.code]) : /*#__PURE__*/React.createElement(Pill, {
    tone: "amber"
  }, "ترجمه‌نشده"))), /*#__PURE__*/React.createElement("td", {
    style: {
      ...window.AdminTdStyle,
      paddingInlineEnd: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: window.AdminIconRowBtn(),
    onClick: () => {
      const firstNonPrimary = langs.find(l => !l.primary);
      if (firstNonPrimary) openEditTrans(firstNonPrimary);
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  }))))), totalKeys === 0 && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 10,
    style: {
      ...window.AdminTdStyle,
      padding: 28,
      textAlign: 'center',
      color: A.muted
    }
  }, "در حال بارگذاری…"))))), totalKeys > 30 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 20px',
      fontSize: 12,
      color: A.muted,
      borderTop: `1px solid ${A.line2}`
    }
  }, "نمایش ۳۰ کلید از ", totalKeys, " — برای ویرایش کامل روی «ترجمه‌ها» کلیک کنید")));
};

// ---------------------------------------------------------------------
// MEDIA library — grid
// ---------------------------------------------------------------------
const AdminMedia = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const cols = isMobile ? 2 : isTablet ? 4 : 6;
  const [selected, setSelected] = React.useState(null);
  const [mediaList, setMediaList] = React.useState(SEED.media || []);
  const [filter, setFilter] = React.useState('all'); // 'all', 'image', 'video', 'doc'
  const [searchQuery, setSearchQuery] = React.useState('');
  const [uploadingFiles, setUploadingFiles] = React.useState([]); // array of { id, name }

  const [isDragging, setIsDragging] = React.useState(false);
  const fileInputRef = React.useRef(null);
  const formatSize = bytes => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };
  const toPersianDigits = str => {
    const id = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.toString().replace(/[0-9]/g, w => id[+w]).replace(/\./g, '٫');
  };
  const compressImage = file => {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = e => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const MAX_DIM = 1600;
          if (width > MAX_DIM || height > MAX_DIM) {
            if (width > height) {
              height = Math.round(height * MAX_DIM / width);
              width = MAX_DIM;
            } else {
              width = Math.round(width * MAX_DIM / height);
              height = MAX_DIM;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          resolve({
            dataUrl,
            width,
            height
          });
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  };
  const readAsDataURL = file => {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = e => {
        resolve({
          dataUrl: e.target.result
        });
      };
      reader.readAsDataURL(file);
    });
  };
  const handleUploadFiles = async files => {
    if (!files || files.length === 0) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const uploadId = 'up_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
      setUploadingFiles(prev => [...prev, {
        id: uploadId,
        name: file.name
      }]);
      try {
        let uploadPayload;
        const isImage = file.type.startsWith('image/');
        if (isImage) {
          const {
            dataUrl,
            width,
            height
          } = await compressImage(file);

          // Calculate byte size
          const base64Length = dataUrl.split(',')[1].length;
          const compressedSizeInBytes = Math.round(base64Length * 3 / 4);
          uploadPayload = {
            name: file.name,
            type: 'image/jpeg',
            size: toPersianDigits(formatSize(compressedSizeInBytes)),
            dim: `${width}×${height}`,
            data: dataUrl
          };
        } else {
          const {
            dataUrl
          } = await readAsDataURL(file);
          uploadPayload = {
            name: file.name,
            type: file.type || 'application/octet-stream',
            size: toPersianDigits(formatSize(file.size)),
            dim: file.name.endsWith('.pdf') ? 'PDF' : 'فایل',
            data: dataUrl
          };
        }
        const response = await fetch('/api/upload-media', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(uploadPayload)
        });
        const resData = await response.json();
        if (resData.success) {
          setMediaList(prev => [resData.media, ...prev]);
          if (window.SEED && window.SEED.media) {
            window.SEED.media = [resData.media, ...window.SEED.media];
          }
        } else {
          alert(`خطا در آپلود ${file.name}: ` + (resData.error || 'خطای سرور'));
        }
      } catch (err) {
        console.error('File upload error:', err);
        alert(`خطا در آپلود ${file.name}`);
      } finally {
        setUploadingFiles(prev => prev.filter(item => item.id !== uploadId));
      }
    }
  };
  const handleDeleteMedia = async mediaItem => {
    if (!confirm(`آیا از حذف فایل "${mediaItem.name}" مطمئن هستید؟`)) return;
    try {
      const response = await fetch(`/api/delete-media/${mediaItem.id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        setMediaList(prev => prev.filter(item => item.id !== mediaItem.id));
        if (window.SEED && window.SEED.media) {
          window.SEED.media = window.SEED.media.filter(item => item.id !== mediaItem.id);
        }
        if (selected && selected.id === mediaItem.id) {
          setSelected(null);
        }
      } else {
        alert('خطا در حذف فایل: ' + (data.error || 'خطای سرور'));
      }
    } catch (err) {
      console.error('Delete media error:', err);
      alert('خطا در ارتباط با سرور.');
    }
  };
  const handleCopyUrl = mediaItem => {
    const url = window.location.origin + '/uploads/' + mediaItem.name;
    navigator.clipboard.writeText(url).then(() => {
      alert('آدرس فایل با موفقیت کپی شد:\n' + url);
    }).catch(err => {
      console.error('Clipboard copy error:', err);
      alert('خطا در کپی آدرس فایل.');
    });
  };
  const handleDragEnter = e => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragOver = e => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = e => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDrop = e => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleUploadFiles(e.dataTransfer.files);
    }
  };
  const getStorageSize = () => {
    let totalBytes = 0;
    const toEnglishDigits = str => {
      return str.replace(/[۰-۹]/g, w => '۰۱۲۳۴۵۶۷۸۹'.indexOf(w)).replace(/٫/g, '.');
    };
    mediaList.forEach(m => {
      try {
        const sizeStr = toEnglishDigits(m.size || '0');
        const num = parseFloat(sizeStr);
        if (isNaN(num)) return;
        if (sizeStr.includes('MB')) {
          totalBytes += num * 1024 * 1024;
        } else if (sizeStr.includes('KB')) {
          totalBytes += num * 1024;
        } else {
          totalBytes += num;
        }
      } catch (e) {
        console.error(e);
      }
    });
    return totalBytes;
  };
  const totalUsedBytes = getStorageSize();
  const totalCapacityBytes = 25 * 1024 * 1024; // 25 MB mock capacity to fit within progress nicely
  const pct = Math.min(Math.round(totalUsedBytes / totalCapacityBytes * 100), 100);
  const usedSpaceText = toPersianDigits(formatSize(totalUsedBytes));
  const capacityText = toPersianDigits('۲۵ MB');
  const filteredMedia = mediaList.filter(m => {
    if (searchQuery && !m.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filter === 'image') return m.type === 'image';
    if (filter === 'video') return m.type === 'video';
    if (filter === 'doc') return m.type === 'file' || m.type === 'doc';
    return true;
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 320px',
      gap: 18,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("input", {
    type: "file",
    ref: fileInputRef,
    multiple: true,
    accept: "image/*,application/pdf",
    style: {
      display: 'none'
    },
    onChange: e => handleUploadFiles(e.target.files)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      padding: '14px 20px',
      borderBottom: `1px solid ${A.line2}`,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: tagBtn(filter === 'all'),
    onClick: () => setFilter('all')
  }, "همه"), /*#__PURE__*/React.createElement("button", {
    style: tagBtn(filter === 'image'),
    onClick: () => setFilter('image')
  }, "تصاویر"), /*#__PURE__*/React.createElement("button", {
    style: tagBtn(filter === 'video'),
    onClick: () => setFilter('video')
  }, "ویدیو"), /*#__PURE__*/React.createElement("button", {
    style: tagBtn(filter === 'doc'),
    onClick: () => setFilter('doc')
  }, "اسناد")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: isMobile ? 140 : 200
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "جستجوی فایل…",
    value: searchQuery,
    onChange: setSearchQuery
  })), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "upload",
    onClick: () => fileInputRef.current.click()
  }, "آپلود"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    onDragEnter: handleDragEnter,
    onDragOver: handleDragOver,
    onDragLeave: handleDragLeave,
    onDrop: handleDrop,
    onClick: () => fileInputRef.current.click(),
    style: {
      padding: 28,
      borderRadius: 14,
      border: `2px dashed ${isDragging ? A.blue : A.line}`,
      background: isDragging ? A.blueSft : A.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      flexWrap: 'wrap',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 46,
      height: 46,
      borderRadius: 12,
      background: A.blueSft,
      color: A.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "upload",
    size: 22
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: A.ink
    }
  }, "فایل‌ها را اینجا رها کنید"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 4
    }
  }, "یا روی دکمهٔ آپلود یا اینجا کلیک کنید · فشرده‌سازی خودکار تصاویر فعال است"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: 12
    }
  }, uploadingFiles.map(up => /*#__PURE__*/React.createElement("div", {
    key: up.id,
    style: {
      borderRadius: 12,
      border: `1px dashed ${A.blue}`,
      aspectRatio: '1 / 1',
      background: A.blueSft,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: 8,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      border: `2.5px solid ${A.line2}`,
      borderTopColor: A.blue,
      animation: 'bs .8s linear infinite'
    }
  }), /*#__PURE__*/React.createElement("div", {
    dir: "ltr",
    style: {
      fontSize: 10.5,
      color: A.blue,
      fontWeight: 700,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      width: '100%'
    }
  }, up.name))), filteredMedia.map(m => /*#__PURE__*/React.createElement("button", {
    key: m.id,
    onClick: () => setSelected(m),
    style: {
      background: 'transparent',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      textAlign: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 12,
      overflow: 'hidden',
      border: selected && selected.id === m.id ? `2px solid ${A.blue}` : `1px solid ${A.line}`,
      aspectRatio: '1 / 1',
      background: A.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, m.type === 'image' ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: m.name.startsWith('http') || m.name.startsWith('/uploads/') ? m.name : `/uploads/${m.name}`,
    alt: m.name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    onError: e => {
      e.target.style.display = 'none';
      e.target.nextSibling.style.display = 'flex';
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'none',
      width: '100%',
      height: '100%',
      background: `repeating-linear-gradient(135deg, #F1F4FB 0 10px, #E6ECF6 10px 11px)`,
      alignItems: 'center',
      justifyContent: 'center',
      color: A.muted,
      fontSize: 10.5,
      fontWeight: 600,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    }
  }, m.dim)) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: A.muted
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "doc",
    size: 40
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 4px 0',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    dir: "ltr",
    style: {
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      fontSize: 11.5,
      color: A.ink2,
      fontWeight: 600,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, m.name), /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 10.5,
      color: A.muted,
      marginTop: 2
    }
  }, m.size))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      position: 'sticky',
      top: 84
    }
  }, selected ? /*#__PURE__*/React.createElement(Card, {
    padding: 18
  }, selected.type === 'image' ? /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '16 / 10',
      borderRadius: 10,
      border: `1px solid ${A.line}`,
      marginBottom: 14,
      position: 'relative',
      overflow: 'hidden',
      background: A.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: selected.name.startsWith('http') || selected.name.startsWith('/uploads/') ? selected.name : `/uploads/${selected.name}`,
    alt: selected.name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    },
    onError: e => {
      e.target.style.display = 'none';
      e.target.nextSibling.style.display = 'flex';
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'none',
      width: '100%',
      height: '100%',
      background: `repeating-linear-gradient(135deg, #F1F4FB 0 10px, #E6ECF6 10px 11px)`,
      alignItems: 'center',
      justifyContent: 'center',
      color: A.muted,
      fontSize: 11,
      fontWeight: 600,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    }
  }, selected.dim)) : /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '16 / 10',
      borderRadius: 10,
      background: `repeating-linear-gradient(135deg, #F1F4FB 0 10px, #E6ECF6 10px 11px)`,
      border: `1px solid ${A.line}`,
      marginBottom: 14,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: A.muted,
      fontSize: 11,
      fontWeight: 600,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "doc",
    size: 40,
    color: A.muted
  })), /*#__PURE__*/React.createElement("div", {
    dir: "ltr",
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: A.ink,
      marginBottom: 10,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      wordBreak: 'break-all'
    }
  }, selected.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(RowKV2, {
    k: "حجم",
    v: selected.size
  }), /*#__PURE__*/React.createElement(RowKV2, {
    k: "ابعاد",
    v: selected.dim
  }), /*#__PURE__*/React.createElement(RowKV2, {
    k: "نوع",
    v: selected.type === 'image' ? 'تصویر' : 'فایل'
  }), /*#__PURE__*/React.createElement(RowKV2, {
    k: "استفاده شده در",
    v: "سیستم مدیریت"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    full: true,
    icon: "copy",
    onClick: () => handleCopyUrl(selected)
  }, "کپی URL"), /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    full: true,
    icon: "download",
    onClick: () => {
      const link = document.createElement('a');
      link.href = selected.name.startsWith('http') || selected.name.startsWith('/uploads/') ? selected.name : `/uploads/${selected.name}`;
      link.download = selected.name;
      link.click();
    }
  }, "دانلود"), /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    full: true,
    danger: true,
    icon: "trash",
    onClick: () => handleDeleteMedia(selected)
  }, "حذف"))) : /*#__PURE__*/React.createElement(Card, {
    padding: 20
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      color: A.muted,
      fontSize: 12.5,
      lineHeight: 1.8
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "image",
    size: 30,
    color: A.faint
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, "یک فایل را برای دیدن جزئیات انتخاب کنید."))), /*#__PURE__*/React.createElement(Card, {
    header: "فضای ذخیره‌سازی"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 12,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: A.muted,
      fontWeight: 700
    }
  }, usedSpaceText, " از ", capacityText), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      color: A.ink,
      fontWeight: 800
    }
  }, pct, "٪")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      borderRadius: 999,
      background: A.line2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${pct}%`,
      height: '100%',
      borderRadius: 999,
      background: A.blue,
      transition: 'width 0.3s ease'
    }
  })), /*#__PURE__*/React.createElement(Footnote, null, "به‌طور خودکار از فضای ابری مگراز استفاده می‌شود."))));
};
const RowKV2 = ({
  k,
  v
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 12,
    padding: '4px 0',
    borderBottom: `1px solid ${A.line2}`
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    color: A.muted,
    fontWeight: 600
  }
}, k), /*#__PURE__*/React.createElement("span", {
  style: {
    color: A.ink,
    fontWeight: 700
  }
}, v));
function tagBtn(active) {
  return {
    padding: '6px 12px',
    borderRadius: 999,
    border: active ? `1px solid ${A.blue}` : `1px solid ${A.line}`,
    background: active ? A.blueSft : '#fff',
    color: active ? A.blue : A.body,
    fontSize: 12,
    fontWeight: 700,
    fontFamily: 'inherit',
    cursor: 'pointer'
  };
}

// ---------------------------------------------------------------------
// USERS / ADMINS
// ---------------------------------------------------------------------
const AdminUsers = () => {
  const {
    isMobile
  } = window.useAdminViewport();
  const [users, setUsers] = React.useState(SEED.users || []);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [currentUser, setCurrentUser] = React.useState(null);

  // Form states
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [role, setRole] = React.useState('نویسنده');
  const [color, setColor] = React.useState('#3D6FF5');

  // ── Kavenegar / OTP config state ─────────────────────────────────────────
  const [smsConfig, setSmsConfig] = React.useState({
    login_phone: '',
    kavenegar_api_key: '',
    kavenegar_sender: '10004346',
    kavenegar_pattern: ''
  });
  const [smsApiKeyInput, setSmsApiKeyInput] = React.useState(''); // raw input (may contain *)
  const [smsApiKeySet, setSmsApiKeySet] = React.useState(false);
  const [smsSaving, setSmsSaving] = React.useState(false);
  const [smsTesting, setSmsTesting] = React.useState(false);
  const [smsToast, setSmsToast] = React.useState(null);
  const showSmsToast = (msg, tone = 'green') => {
    setSmsToast({
      msg,
      tone
    });
    setTimeout(() => setSmsToast(null), 4000);
  };
  React.useEffect(() => {
    fetch('/api/admin/config').then(r => r.json()).then(d => {
      setSmsConfig({
        login_phone: d.login_phone || '',
        kavenegar_sender: d.kavenegar_sender || '10004346',
        kavenegar_pattern: d.kavenegar_pattern || ''
      });
      setSmsApiKeyInput(d.kavenegar_api_key || '');
      setSmsApiKeySet(!!d.kavenegar_api_key_set);
    }).catch(() => {});
  }, []);
  const saveSmsConfig = async () => {
    setSmsSaving(true);
    try {
      const body = {
        login_phone: smsConfig.login_phone,
        kavenegar_sender: smsConfig.kavenegar_sender,
        kavenegar_pattern: smsConfig.kavenegar_pattern
      };
      // Only send API key if user has typed something new (not masked)
      if (smsApiKeyInput && !smsApiKeyInput.includes('*')) {
        body.kavenegar_api_key = smsApiKeyInput;
      }
      const r = await fetch('/api/admin/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });
      const d = await r.json();
      if (d.success) showSmsToast('تنظیمات پیامک ذخیره شد.', 'green');else showSmsToast(d.error || 'خطا در ذخیره‌سازی', 'red');
    } catch (e) {
      showSmsToast('خطا در اتصال به سرور', 'red');
    } finally {
      setSmsSaving(false);
    }
  };
  const testSms = async () => {
    setSmsTesting(true);
    setSmsToast(null);
    try {
      const r = await fetch('/api/admin/test-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      });
      const d = await r.json();
      if (d.success) showSmsToast(`پیامک آزمایشی به ${d.maskedPhone} ارسال شد (روش: ${d.method}).`, 'green');else showSmsToast(d.error || 'خطا در ارسال پیامک', 'red');
    } catch (e) {
      showSmsToast('خطا در اتصال به سرور', 'red');
    } finally {
      setSmsTesting(false);
    }
  };
  const ROLES = ['صاحب امتیاز', 'مدیر', 'سردبیر محتوا', 'نویسنده', 'پشتیبانی', 'فقط مشاهده'];
  const COLORS = [{
    value: '#3D6FF5',
    label: 'آبی'
  }, {
    value: '#15A36A',
    label: 'سبز'
  }, {
    value: '#D98A1A',
    label: 'نارنجی'
  }, {
    value: '#7A4DD8',
    label: 'بنفش'
  }, {
    value: '#D2453F',
    label: 'قرمز'
  }, {
    value: '#1F8FA8',
    label: 'فیروزه‌ای'
  }];

  // Prevent scroll when modal is open
  React.useEffect(() => {
    if (!modalOpen) return;
    const onKey = e => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [modalOpen]);
  const saveUsersToServer = updatedUsersList => {
    fetch('/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updatedUsersList)
    }).then(res => res.json()).then(data => {
      if (data.success) {
        setUsers(updatedUsersList);
        SEED.users = updatedUsersList;
      } else {
        alert('خطا در ذخیره‌سازی اطلاعات: ' + (data.error || 'خطای سرور'));
      }
    }).catch(err => {
      console.error('Error saving users list:', err);
      alert('خطا در ارتباط با سرور.');
    });
  };
  const handleOpenAdd = () => {
    setCurrentUser(null);
    setName('');
    setEmail('');
    setPhone('');
    setRole('نویسنده');
    setColor('#3D6FF5');
    setModalOpen(true);
  };
  const handleOpenEdit = u => {
    setCurrentUser(u);
    setName(u.name || '');
    setEmail(u.email || '');
    setPhone(u.phone || '');
    setRole(u.role || 'نویسنده');
    setColor(u.color || '#3D6FF5');
    setModalOpen(true);
  };
  const handleDelete = u => {
    if (u.role === 'صاحب امتیاز') {
      alert('کاربر با نقش صاحب امتیاز نمی‌تواند حذف شود.');
      return;
    }
    if (!confirm(`آیا از حذف دسترسی کاربر "${u.name}" مطمئن هستید؟`)) return;
    const updated = users.filter(item => item.id !== u.id);
    saveUsersToServer(updated);
  };
  const handleSave = e => {
    if (e) e.preventDefault();
    if (!name.trim() || !email.trim()) {
      alert('لطفاً نام و ایمیل کاربر را وارد کنید.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      alert('لطفاً یک ایمیل معتبر وارد کنید.');
      return;
    }
    let updated;
    if (currentUser) {
      updated = users.map(u => u.id === currentUser.id ? {
        ...u,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role,
        color,
        phone: phone.trim()
      } : u);
    } else {
      const newNumericId = Math.max(0, ...users.map(u => parseInt(String(u.id).replace('u', ''), 10) || 0)) + 1;
      const newUser = {
        id: 'u' + newNumericId,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role,
        last: 'همین الان دعوت شد (غیرفعال)',
        color,
        phone: phone.trim()
      };
      updated = [...users, newUser];
    }
    saveUsersToServer(updated);
    setModalOpen(false);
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
      gap: 10,
      padding: '16px 20px',
      borderBottom: `1px solid ${A.line2}`,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, "کاربران دارای دسترسی"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, users.length), " نفر · دسترسی‌ها بر اساس نقش")), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus",
    onClick: handleOpenAdd
  }, "دعوت کاربر")), isMobile ? /*#__PURE__*/React.createElement("div", null, users.map((u, i) => /*#__PURE__*/React.createElement("div", {
    key: u.id,
    style: {
      padding: 16,
      borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: u.name,
    size: 40,
    color: u.color
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: A.ink
    }
  }, u.name), /*#__PURE__*/React.createElement("div", {
    dir: "ltr",
    style: {
      fontSize: 11,
      color: A.muted,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      marginTop: 2
    }
  }, u.email))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: "blue"
  }, u.role), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: A.muted
    }
  }, u.last)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "outline",
    icon: "pen",
    onClick: () => handleOpenEdit(u)
  }, "ویرایش"), u.role !== 'صاحب امتیاز' && /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    danger: true,
    icon: "trash",
    onClick: () => handleDelete(u)
  }, "حذف"))))) : /*#__PURE__*/React.createElement("table", {
    style: window.AdminTableStyle
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      ...window.AdminThStyle,
      paddingInlineStart: 20
    }
  }, "کاربر"), /*#__PURE__*/React.createElement("th", {
    style: window.AdminThStyle
  }, "شماره موبایل"), /*#__PURE__*/React.createElement("th", {
    style: window.AdminThStyle
  }, "نقش"), /*#__PURE__*/React.createElement("th", {
    style: window.AdminThStyle
  }, "آخرین فعالیت"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...window.AdminThStyle,
      width: 120,
      paddingInlineEnd: 20
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, users.map(u => /*#__PURE__*/React.createElement("tr", {
    key: u.id,
    style: {
      borderTop: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...window.AdminTdStyle,
      paddingInlineStart: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: u.name,
    size: 36,
    color: u.color
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: A.ink
    }
  }, u.name), /*#__PURE__*/React.createElement("div", {
    dir: "ltr",
    style: {
      fontSize: 11.5,
      color: A.muted,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      marginTop: 2
    }
  }, u.email)))), /*#__PURE__*/React.createElement("td", {
    style: {
      ...window.AdminTdStyle,
      fontSize: 12,
      color: A.muted
    },
    dir: "ltr"
  }, u.phone || '—'), /*#__PURE__*/React.createElement("td", {
    style: window.AdminTdStyle
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: "blue"
  }, u.role)), /*#__PURE__*/React.createElement("td", {
    style: {
      ...window.AdminTdStyle,
      fontSize: 12,
      color: A.muted
    }
  }, u.last), /*#__PURE__*/React.createElement("td", {
    style: window.AdminTdStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: u.last && u.last.includes('آنلاین') ? A.green : A.faint
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: A.body,
      fontWeight: 600
    }
  }, u.last && u.last.includes('آنلاین') ? 'فعال' : 'غیرفعال'))), /*#__PURE__*/React.createElement("td", {
    style: {
      ...window.AdminTdStyle,
      paddingInlineEnd: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => handleOpenEdit(u),
    style: window.AdminIconRowBtn(),
    title: "ویرایش"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), u.role !== 'صاحب امتیاز' ? /*#__PURE__*/React.createElement("button", {
    onClick: () => handleDelete(u),
    style: window.AdminIconRowBtn(A.red),
    title: "حذف"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28
    }
  })))))))), /*#__PURE__*/React.createElement(Card, {
    header: "نقش‌ها و دسترسی‌ها"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
      gap: 12
    }
  }, [{
    name: 'صاحب امتیاز',
    n: users.filter(u => u.role === 'صاحب امتیاز').length,
    perms: ['همه‌چیز'],
    tone: A.red
  }, {
    name: 'مدیر',
    n: users.filter(u => u.role === 'مدیر').length,
    perms: ['محتوا، کاربران، تنظیمات'],
    tone: A.blue
  }, {
    name: 'سردبیر محتوا',
    n: users.filter(u => u.role === 'سردبیر محتوا').length,
    perms: ['بلاگ، صفحات، رسانه'],
    tone: A.green
  }, {
    name: 'نویسنده',
    n: users.filter(u => u.role === 'نویسنده').length,
    perms: ['ایجاد و ویرایش مقالهٔ خود'],
    tone: A.amber
  }, {
    name: 'پشتیبانی',
    n: users.filter(u => u.role === 'پشتیبانی').length,
    perms: ['تیکت‌ها، پیام‌ها'],
    tone: A.purple
  }, {
    name: 'فقط مشاهده',
    n: users.filter(u => u.role === 'فقط مشاهده').length,
    perms: ['داشبورد، آمار'],
    tone: A.faint
  }].map(r => /*#__PURE__*/React.createElement("div", {
    key: r.name,
    style: {
      padding: 14,
      borderRadius: 12,
      background: A.bg,
      border: `1px solid ${A.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: r.tone
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: A.ink,
      flex: 1
    }
  }, r.name), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontSize: 11,
      color: A.muted,
      fontWeight: 700
    }
  }, r.n, " نفر")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      lineHeight: 1.6
    }
  }, r.perms.join('، ')))))), modalOpen && /*#__PURE__*/React.createElement("div", {
    onClick: () => setModalOpen(false),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(11,16,32,.55)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSave,
    onClick: e => e.stopPropagation(),
    dir: "rtl",
    style: {
      width: '100%',
      maxWidth: 450,
      background: '#fff',
      color: A.ink,
      borderRadius: 20,
      padding: 24,
      boxShadow: '0 30px 80px -20px rgba(11,16,32,.5)',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      color: A.ink
    }
  }, currentUser ? 'ویرایش اطلاعات کاربر مدیر' : 'دعوت کاربر مدیر جدید'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setModalOpen(false),
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      border: 'none',
      cursor: 'pointer',
      background: A.blueSft,
      color: A.muted,
      fontSize: 16,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, "✕")), /*#__PURE__*/React.createElement(Field, {
    label: "نام کامل کاربر",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: name,
    onChange: setName,
    placeholder: "مثلاً: محمد راد"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "پست الکترونیکی (ایمیل)",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: email,
    onChange: setEmail,
    dir: "ltr",
    placeholder: "mohammad@megraz.com",
    type: "email"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "شماره موبایل"
  }, /*#__PURE__*/React.createElement(Input, {
    value: phone,
    onChange: setPhone,
    dir: "ltr",
    placeholder: "09XXXXXXXXX",
    type: "tel"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: A.muted,
      marginTop: 4
    }
  }, "برای تعیین شماره دریافت کد OTP، از بخش «تنظیمات پیامک و کاوه‌نگار» استفاده کنید.")), /*#__PURE__*/React.createElement(Field, {
    label: "نقش و سطح دسترسی",
    required: true
  }, /*#__PURE__*/React.createElement(Select, {
    value: role,
    onChange: setRole,
    options: ROLES.map(r => ({
      value: r,
      label: r
    }))
  })), /*#__PURE__*/React.createElement(Field, {
    label: "رنگ آواتار",
    required: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap',
      marginTop: 6
    }
  }, COLORS.map(c => {
    const isSelected = color === c.value;
    return /*#__PURE__*/React.createElement("button", {
      key: c.value,
      type: "button",
      onClick: () => setColor(c.value),
      style: {
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: c.value,
        border: isSelected ? `3px solid ${A.ink}` : '3px solid transparent',
        cursor: 'pointer',
        transition: 'all 0.1s ease',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      },
      title: c.label
    });
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    onClick: () => setModalOpen(false)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    type: "submit",
    icon: "check"
  }, "ذخیره و ثبت")))));
};

// ---------------------------------------------------------------------
// SETTINGS
// ---------------------------------------------------------------------
const AdminSettings = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const [tab, setTab] = React.useState('general');

  // Input states connected to SEED data
  const [brandName, setBrandName] = React.useState(SEED.brand.name || '');
  const [brandTagline, setBrandTagline] = React.useState(SEED.brand.tagline || '');
  const [brandDomain, setBrandDomain] = React.useState(SEED.brand.domain || '');
  const [logoSvg, setLogoSvg] = React.useState(SEED.brand.logo_svg || '');
  const [faviconSvg, setFaviconSvg] = React.useState(SEED.brand.favicon_svg || '');

  // SMS / Kavenegar config states
  const [smsConfig, setSmsConfig] = React.useState({
    login_phone: '',
    kavenegar_api_key: '',
    kavenegar_sender: '10004346',
    kavenegar_pattern: ''
  });
  const [smsApiKeyInput, setSmsApiKeyInput] = React.useState('');
  const [smsApiKeySet, setSmsApiKeySet] = React.useState(false);
  const [smsSaving, setSmsSaving] = React.useState(false);
  const [smsTesting, setSmsTesting] = React.useState(false);
  const [smsToast, setSmsToast] = React.useState(null);
  const showSmsToast = (msg, tone = 'green') => {
    setSmsToast({
      msg,
      tone
    });
    setTimeout(() => setSmsToast(null), 4000);
  };
  React.useEffect(() => {
    fetch('/api/admin/config').then(r => r.json()).then(d => {
      setSmsConfig({
        login_phone: d.login_phone || '',
        kavenegar_sender: d.kavenegar_sender || '10004346',
        kavenegar_pattern: d.kavenegar_pattern || ''
      });
      setSmsApiKeyInput(d.kavenegar_api_key || '');
      setSmsApiKeySet(!!d.kavenegar_api_key_set);
    }).catch(() => {});
  }, []);
  const saveSmsConfig = async () => {
    setSmsSaving(true);
    try {
      const body = {
        login_phone: smsConfig.login_phone,
        kavenegar_sender: smsConfig.kavenegar_sender,
        kavenegar_pattern: smsConfig.kavenegar_pattern
      };
      if (smsApiKeyInput && !smsApiKeyInput.includes('*')) {
        body.kavenegar_api_key = smsApiKeyInput;
      }
      const r = await fetch('/api/admin/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });
      const d = await r.json();
      if (d.success) showSmsToast('تنظیمات پیامک ذخیره شد.', 'green');else showSmsToast(d.error || 'خطا در ذخیره‌سازی', 'red');
    } catch (e) {
      showSmsToast('خطا در اتصال به سرور', 'red');
    } finally {
      setSmsSaving(false);
    }
  };
  const testSms = async () => {
    setSmsTesting(true);
    setSmsToast(null);
    try {
      const r = await fetch('/api/admin/test-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      });
      const d = await r.json();
      if (d.success) showSmsToast(`پیامک آزمایشی به ${d.maskedPhone} ارسال شد (روش: ${d.method}).`, 'green');else showSmsToast(d.error || 'خطا در ارسال پیامک', 'red');
    } catch (e) {
      showSmsToast('خطا در اتصال به سرور', 'red');
    } finally {
      setSmsTesting(false);
    }
  };

  // Modal dialog states
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState('logo'); // 'logo' or 'favicon'
  const [tempSvg, setTempSvg] = React.useState('');
  const TABS = [{
    k: 'general',
    label: 'عمومی',
    icon: 'gear'
  }, {
    k: 'brand',
    label: 'برند و ظاهر',
    icon: 'sparkle'
  }, {
    k: 'email',
    label: 'ایمیل و پیامک',
    icon: 'mail'
  }, {
    k: 'security',
    label: 'امنیت',
    icon: 'user'
  }, {
    k: 'integ',
    label: 'یکپارچه‌سازی',
    icon: 'link'
  }];

  // Prevent scroll when modal is open
  React.useEffect(() => {
    if (!modalOpen) return;
    const onKey = e => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [modalOpen]);
  const openModal = type => {
    setModalType(type);
    setTempSvg(type === 'favicon' ? faviconSvg : logoSvg);
    setModalOpen(true);
  };
  const applyModalChanges = () => {
    if (modalType === 'favicon') {
      setFaviconSvg(tempSvg);
    } else {
      setLogoSvg(tempSvg);
    }
    setModalOpen(false);
  };
  const handleFileUpload = e => {
    const file = e.target.files[0];
    if (!file) return;
    const isSvg = file.type === 'image/svg+xml' || file.name.endsWith('.svg');
    const isPng = file.type === 'image/png' || file.name.endsWith('.png');
    const isJpg = file.type === 'image/jpeg' || file.name.endsWith('.jpg') || file.name.endsWith('.jpeg');
    if (!isSvg && !isPng && !isJpg) {
      alert('لطفاً فقط فایل با فرمت SVG، PNG یا JPG انتخاب کنید.');
      return;
    }
    const reader = new FileReader();
    reader.onload = event => {
      setTempSvg(event.target.result);
    };
    if (isSvg) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };
  const handleSave = () => {
    fetch('/api/settings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: brandName,
        tagline: brandTagline,
        domain: brandDomain,
        logo_svg: logoSvg,
        favicon_svg: faviconSvg
      })
    }).then(res => res.json()).then(data => {
      if (data.success) {
        // Update the SEED object globally so changes are visible instantly
        SEED.brand.name = brandName;
        SEED.brand.tagline = brandTagline;
        SEED.brand.domain = brandDomain;
        SEED.brand.logo_svg = logoSvg;
        SEED.brand.favicon_svg = faviconSvg;
        alert('تنظیمات با موفقیت ذخیره شدند.');
      } else {
        alert('خطا در ذخیره تنظیمات: ' + (data.error || 'خطای ناشناخته'));
      }
    }).catch(err => {
      console.error("Error saving settings:", err);
      alert('خطای برقراری ارتباط با سرور.');
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '220px 1fr',
      gap: 18,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 6
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: isMobile || isTablet ? 'row' : 'column',
      gap: 2,
      overflowX: 'auto'
    }
  }, TABS.map(t => {
    const active = tab === t.k;
    return /*#__PURE__*/React.createElement("button", {
      key: t.k,
      onClick: () => setTab(t.k),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 12px',
        borderRadius: 9,
        border: 'none',
        background: active ? A.blueSft : 'transparent',
        color: active ? A.blue : A.body,
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontSize: 13,
        fontWeight: 700,
        textAlign: 'start',
        whiteSpace: 'nowrap',
        flexShrink: 0,
        width: isMobile || isTablet ? 'auto' : '100%'
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: t.icon,
      size: 16
    }), " ", t.label);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, tab === 'general' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Card, {
    header: "اطلاعات سایت"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "نام سایت",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: brandName,
    onChange: setBrandName
  })), /*#__PURE__*/React.createElement(Field, {
    label: "نام نمایشی کوتاه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: brandTagline,
    onChange: setBrandTagline
  })), /*#__PURE__*/React.createElement(Field, {
    label: "دامنه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: brandDomain,
    onChange: setBrandDomain,
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "منطقهٔ زمانی"
  }, /*#__PURE__*/React.createElement(Select, {
    value: "Asia/Tehran",
    options: ['Asia/Tehran', 'Asia/Dubai', 'Europe/London', 'UTC']
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تقویم پیش‌فرض"
  }, /*#__PURE__*/React.createElement(Select, {
    value: "jalali",
    options: [{
      value: 'jalali',
      label: 'هجری شمسی'
    }, {
      value: 'gregorian',
      label: 'میلادی'
    }, {
      value: 'hijri',
      label: 'هجری قمری'
    }]
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "حالت سایت"
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: false,
    label: "حالت تعمیر و نگهداری",
    hint: "نمایش صفحهٔ «به‌زودی برمی‌گردیم» به جای سایت اصلی."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    label: "نوار اعلان بالای سایت",
    hint: "نمایش اعلان نسخهٔ جدید برای ۷ روز."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    label: "نمایش بنر کوکی",
    hint: "مطابق قوانین حفظ حریم خصوصی."
  }))), tab === 'brand' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Card, {
    header: "لوگو و نماد"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "لوگو اصلی (SVG یا تصویر)"
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => openModal('logo'),
    style: {
      padding: 20,
      borderRadius: 12,
      background: '#fff',
      border: `1px dashed ${A.line}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      minHeight: 98
    }
  }, logoSvg ? logoSvg.trim().startsWith('<svg') ? /*#__PURE__*/React.createElement("div", {
    className: "custom-svg-logo",
    style: {
      width: 56,
      height: 56,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: A.blue
    },
    dangerouslySetInnerHTML: {
      __html: logoSvg
    }
  }) : /*#__PURE__*/React.createElement("img", {
    src: logoSvg,
    alt: "Logo",
    style: {
      width: 56,
      height: 56,
      objectFit: 'contain'
    }
  }) : /*#__PURE__*/React.createElement(ALogo, {
    size: 56
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    size: "sm",
    icon: "upload",
    full: true,
    onClick: () => openModal('logo')
  }, "تعویض"))), /*#__PURE__*/React.createElement(Field, {
    label: "فاوآیکن (Favicon)"
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => openModal('favicon'),
    style: {
      padding: 20,
      borderRadius: 12,
      background: A.ink,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      minHeight: 98
    }
  }, faviconSvg ? faviconSvg.trim().startsWith('<svg') ? /*#__PURE__*/React.createElement("div", {
    className: "custom-svg-logo",
    style: {
      width: 48,
      height: 48,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: "#A8C0FF"
    },
    dangerouslySetInnerHTML: {
      __html: faviconSvg
    }
  }) : /*#__PURE__*/React.createElement("img", {
    src: faviconSvg,
    alt: "Favicon",
    style: {
      width: 48,
      height: 48,
      objectFit: 'contain'
    }
  }) : /*#__PURE__*/React.createElement(ALogo, {
    size: 48,
    color: "#A8C0FF",
    type: "favicon"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    size: "sm",
    icon: "upload",
    full: true,
    onClick: () => openModal('favicon')
  }, "تعویض"))))), /*#__PURE__*/React.createElement(Card, {
    header: "رنگ‌های برند"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4, 1fr)',
      gap: 12
    }
  }, [{
    k: 'اصلی',
    v: '#3D6FF5'
  }, {
    k: 'مشکی',
    v: '#0B1020'
  }, {
    k: 'سبز',
    v: '#15A36A'
  }, {
    k: 'هشدار',
    v: '#D2453F'
  }].map(c => /*#__PURE__*/React.createElement("div", {
    key: c.k,
    style: {
      padding: 12,
      borderRadius: 12,
      background: '#fff',
      border: `1px solid ${A.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '2/1',
      borderRadius: 8,
      background: c.v,
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: A.ink
    }
  }, c.k), /*#__PURE__*/React.createElement("div", {
    dir: "ltr",
    style: {
      fontSize: 11,
      color: A.muted,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      marginTop: 2
    }
  }, c.v))))), /*#__PURE__*/React.createElement(Card, {
    header: "فونت"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "فونت پیش‌فرض"
  }, /*#__PURE__*/React.createElement(Select, {
    value: "vazirmatn",
    options: [{
      value: 'vazirmatn',
      label: 'Vazirmatn'
    }, {
      value: 'estedad',
      label: 'Estedad'
    }, {
      value: 'iransans',
      label: 'IranSans'
    }]
  })), /*#__PURE__*/React.createElement(Field, {
    label: "اندازه پایه (px)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: "15",
    type: "number"
  })))), tab === 'email' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Card, {
    header: "سرور SMTP"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "میزبان SMTP",
    inline: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: "smtp.megraz.com",
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "پورت",
    inline: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: "465",
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "نام کاربری",
    inline: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: "no-reply@megraz.com",
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "رمز عبور",
    inline: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: "••••••••••••",
    type: "password",
    dir: "ltr"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "رمزنگاری",
    inline: true
  }, /*#__PURE__*/React.createElement(Select, {
    value: "tls",
    options: ['tls', 'ssl', 'none']
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "ارسال پیامک"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "ارائه‌دهنده"
  }, /*#__PURE__*/React.createElement(Select, {
    value: "kavenegar",
    options: [{
      value: 'kavenegar',
      label: 'کاوه‌نگار'
    }, {
      value: 'smsir',
      label: 'SMS.ir'
    }, {
      value: 'melipayamak',
      label: 'ملی‌پیامک'
    }]
  })), /*#__PURE__*/React.createElement(Field, {
    label: "API Key"
  }, /*#__PURE__*/React.createElement(Input, {
    value: "••••••••••••••••••••••••••••",
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "خط ارسال پیش‌فرض"
  }, /*#__PURE__*/React.createElement(Input, {
    value: "3000-MEGRAZ",
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    label: "ارسال پیامک تأیید",
    hint: "کد یکبارمصرف برای ورود کاربران."
  })), /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 22px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: 'rgba(61,111,245,.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "bell",
    size: 18,
    color: A.blue
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, "تنظیمات پیامک و کاوه‌نگار"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 2
    }
  }, "تنظیمات ارسال کد OTP از طریق سرویس کاوه‌نگار")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 0
    }
  }, smsToast && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '11px 14px',
      borderRadius: 10,
      marginBottom: 18,
      fontSize: 13,
      background: smsToast.tone === 'green' ? 'rgba(21,163,106,.1)' : 'rgba(209,55,59,.09)',
      border: `1px solid ${smsToast.tone === 'green' ? 'rgba(21,163,106,.25)' : 'rgba(209,55,59,.25)'}`,
      color: smsToast.tone === 'green' ? A.green : A.red,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: smsToast.tone === 'green' ? 'check' : 'warn',
    size: 15
  }), smsToast.msg), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: isMobile ? '1' : '1 / -1'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: A.ink2,
      marginBottom: 6
    }
  }, "شماره موبایل دریافت کد OTP", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: A.muted,
      marginRight: 6
    }
  }, "— کدی که برای ورود به پنل ارسال می‌شود")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "tel",
    dir: "ltr",
    value: smsConfig.login_phone,
    onChange: e => setSmsConfig(s => ({
      ...s,
      login_phone: e.target.value
    })),
    placeholder: "09XXXXXXXXX",
    style: {
      flex: 1,
      height: 42,
      padding: '0 14px',
      background: A.bg,
      border: `1px solid ${A.line}`,
      borderRadius: 10,
      fontSize: 14,
      color: A.ink,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      outline: 'none',
      letterSpacing: 1
    },
    onFocus: e => {
      e.target.style.borderColor = A.blue;
      e.target.style.boxShadow = `0 0 0 3px ${A.blueSft}`;
    },
    onBlur: e => {
      e.target.style.borderColor = A.line;
      e.target.style.boxShadow = 'none';
    }
  }), SEED.users && SEED.users.filter(u => u.phone).length > 0 && /*#__PURE__*/React.createElement("select", {
    onChange: e => {
      if (e.target.value) setSmsConfig(s => ({
        ...s,
        login_phone: e.target.value
      }));
      e.target.value = '';
    },
    defaultValue: "",
    style: {
      height: 42,
      padding: '0 10px',
      background: A.bg,
      border: `1px solid ${A.line}`,
      borderRadius: 10,
      fontSize: 12.5,
      color: A.ink,
      cursor: 'pointer',
      outline: 'none'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "انتخاب از کاربران"), SEED.users.filter(u => u.phone).map(u => /*#__PURE__*/React.createElement("option", {
    key: u.id,
    value: u.phone
  }, u.name, " (", u.phone, ")"))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: A.ink2,
      marginBottom: 6
    }
  }, "کلید API کاوه‌نگار", smsApiKeySet && /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 8,
      fontSize: 10.5,
      fontWeight: 600,
      color: A.green,
      background: 'rgba(21,163,106,.1)',
      padding: '2px 8px',
      borderRadius: 99
    }
  }, "● تنظیم شده")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "password",
    dir: "ltr",
    value: smsApiKeyInput,
    onChange: e => setSmsApiKeyInput(e.target.value),
    placeholder: smsApiKeySet ? '••••••••••••••• (برای تغییر تایپ کنید)' : 'کلید API از پنل کاوه‌نگار',
    style: {
      width: '100%',
      height: 42,
      padding: '0 14px',
      background: A.bg,
      border: `1px solid ${A.line}`,
      borderRadius: 10,
      fontSize: 13,
      color: A.ink,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      outline: 'none'
    },
    onFocus: e => {
      e.target.style.borderColor = A.blue;
      e.target.style.boxShadow = `0 0 0 3px ${A.blueSft}`;
    },
    onBlur: e => {
      e.target.style.borderColor = A.line;
      e.target.style.boxShadow = 'none';
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: A.muted,
      marginTop: 4
    }
  }, "از منوی API در پنل ", /*#__PURE__*/React.createElement("span", {
    dir: "ltr"
  }, "app.kavenegar.com"), " دریافت کنید")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: A.ink2,
      marginBottom: 6
    }
  }, "خط ارسال (Sender)"), /*#__PURE__*/React.createElement("input", {
    type: "text",
    dir: "ltr",
    value: smsConfig.kavenegar_sender,
    onChange: e => setSmsConfig(s => ({
      ...s,
      kavenegar_sender: e.target.value
    })),
    placeholder: "10004346",
    style: {
      width: '100%',
      height: 42,
      padding: '0 14px',
      background: A.bg,
      border: `1px solid ${A.line}`,
      borderRadius: 10,
      fontSize: 13,
      color: A.ink,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      outline: 'none'
    },
    onFocus: e => {
      e.target.style.borderColor = A.blue;
      e.target.style.boxShadow = `0 0 0 3px ${A.blueSft}`;
    },
    onBlur: e => {
      e.target.style.borderColor = A.line;
      e.target.style.boxShadow = 'none';
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: A.muted,
      marginTop: 4
    }
  }, "خط پیش‌فرض کاوه‌نگار: 10004346")), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: isMobile ? '1' : '1 / -1'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: A.ink2,
      marginBottom: 6
    }
  }, "پترن Lookup (اختیاری)", /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 8,
      fontSize: 11,
      color: A.muted,
      fontWeight: 400
    }
  }, "برای ارسال با قالب تأیید‌شده")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    dir: "ltr",
    value: smsConfig.kavenegar_pattern,
    onChange: e => setSmsConfig(s => ({
      ...s,
      kavenegar_pattern: e.target.value
    })),
    placeholder: "نام پترن در پنل کاوه‌نگار (اگر خالی باشد از Send معمولی استفاده می‌شود)",
    style: {
      width: '100%',
      height: 42,
      padding: '0 14px',
      background: A.bg,
      border: `1px solid ${A.line}`,
      borderRadius: 10,
      fontSize: 13,
      color: A.ink,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      outline: 'none'
    },
    onFocus: e => {
      e.target.style.borderColor = A.blue;
      e.target.style.boxShadow = `0 0 0 3px ${A.blueSft}`;
    },
    onBlur: e => {
      e.target.style.borderColor = A.line;
      e.target.style.boxShadow = 'none';
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "check",
    onClick: saveSmsConfig,
    disabled: smsSaving
  }, smsSaving ? 'در حال ذخیره...' : 'ذخیره تنظیمات'), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    icon: "bell",
    onClick: testSms,
    disabled: smsTesting
  }, smsTesting ? 'در حال ارسال...' : 'ارسال پیامک آزمایشی')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "info",
    size: 13
  }), "پیامک آزمایشی به شماره OTP بالا ارسال می‌شود")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)',
      gap: 12
    }
  }, [{
    icon: 'send',
    title: 'روش Send',
    desc: 'اگر پترن خالی باشد، متن پیامک مستقیم ارسال می‌شود.'
  }, {
    icon: 'check',
    title: 'روش Lookup',
    desc: 'با پترن، از قالب تأیید‌شده کاوه‌نگار استفاده می‌شود.'
  }, {
    icon: 'lock',
    title: 'امنیت',
    desc: 'کلید API رمزنگاری‌شده در پایگاه داده ذخیره می‌شود.'
  }].map(item => /*#__PURE__*/React.createElement("div", {
    key: item.title,
    style: {
      padding: 14,
      background: A.bg,
      borderRadius: 12,
      border: `1px solid ${A.line}`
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
      width: 26,
      height: 26,
      borderRadius: 7,
      background: A.blueSft,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: item.icon,
    size: 13,
    color: A.blue
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: A.ink
    }
  }, item.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      lineHeight: 1.6
    }
  }, item.desc))))))), tab === 'security' && /*#__PURE__*/React.createElement(Card, {
    header: "ورود و امنیت حساب"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "ورود دو مرحله‌ای"
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    label: "فعال برای همهٔ کاربران مدیر",
    hint: "کد از طریق ایمیل ارسال می‌شود."
  })), /*#__PURE__*/React.createElement(Field, {
    label: "حداکثر تلاش ناموفق ورود"
  }, /*#__PURE__*/React.createElement(Input, {
    value: "5",
    type: "number"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "مدت زمان نشست (دقیقه)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: "120",
    type: "number"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "IPهای مجاز برای پنل",
    hint: "هر آدرس را در یک خط بنویسید. خالی = همه"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 3,
    value: "",
    placeholder: "192.168.1.0/24"
  })), /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    label: "فعال‌سازی reCAPTCHA در فرم‌ها"
  })), tab === 'integ' && /*#__PURE__*/React.createElement(Card, {
    header: "یکپارچه‌سازی‌ها",
    padding: 6
  }, [{
    ic: 'chart',
    t: 'Google Analytics 4',
    d: 'پیگیری بازدید سایت',
    on: true,
    badge: 'متصل'
  }, {
    ic: 'mail',
    t: 'Mailchimp',
    d: 'لیست‌های ایمیلی',
    on: false,
    badge: 'پیکربندی'
  }, {
    ic: 'send',
    t: 'تلگرام',
    d: 'ارسال اعلان به کانال مدیران',
    on: true,
    badge: 'متصل'
  }, {
    ic: 'help',
    t: 'Crisp Chat',
    d: 'چت زنده روی سایت',
    on: false,
    badge: 'پیکربندی'
  }, {
    ic: 'cube',
    t: 'Stripe / زرین‌پال',
    d: 'پرداخت آنلاین',
    on: true,
    badge: 'متصل'
  }, {
    ic: 'cloud',
    t: 'پشتیبان‌گیری ابری',
    d: 'بک‌آپ خودکار شبانه',
    on: true,
    badge: 'متصل'
  }].map((it, i, arr) => /*#__PURE__*/React.createElement("div", {
    key: it.t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: it.on ? A.blueSft : A.bg,
      color: it.on ? A.blue : A.body,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: it.ic,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: A.ink
    }
  }, it.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 2
    }
  }, it.d)), it.on ? /*#__PURE__*/React.createElement(Pill, {
    tone: "green"
  }, it.badge) : /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "outline"
  }, it.badge)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    onClick: () => {
      setBrandName(SEED.brand.name || '');
      setBrandTagline(SEED.brand.tagline || '');
      setBrandDomain(SEED.brand.domain || '');
      setLogoSvg(SEED.brand.logo_svg || '');
      setFaviconSvg(SEED.brand.favicon_svg || '');
    }
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "check",
    onClick: handleSave
  }, "ذخیرهٔ تغییرات"))), modalOpen && /*#__PURE__*/React.createElement("div", {
    onClick: () => setModalOpen(false),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(11,16,32,.55)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    dir: "rtl",
    style: {
      width: '100%',
      maxWidth: 500,
      background: '#fff',
      color: A.ink,
      borderRadius: 20,
      padding: 24,
      boxShadow: '0 30px 80px -20px rgba(11,16,32,.5)',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      color: A.ink
    }
  }, modalType === 'favicon' ? 'تغییر فاوآیکن (Favicon)' : 'تغییر لوگو اصلی (SVG / تصویر)'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setModalOpen(false),
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      border: 'none',
      cursor: 'pointer',
      background: A.blueSft,
      color: A.muted,
      fontSize: 16,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, "✕")), /*#__PURE__*/React.createElement(Field, {
    label: "پیش‌نمایش زنده"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      borderRadius: 12,
      border: `1px solid ${A.line}`,
      background: modalType === 'favicon' ? A.ink : '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 120,
      position: 'relative'
    }
  }, tempSvg ? tempSvg.trim().startsWith('<svg') ? /*#__PURE__*/React.createElement("div", {
    className: "custom-svg-logo",
    style: {
      width: modalType === 'favicon' ? 48 : 72,
      height: modalType === 'favicon' ? 48 : 72,
      color: modalType === 'favicon' ? '#A8C0FF' : A.blue
    },
    dangerouslySetInnerHTML: {
      __html: tempSvg
    }
  }) : /*#__PURE__*/React.createElement("img", {
    src: tempSvg,
    alt: "Preview",
    style: {
      width: modalType === 'favicon' ? 48 : 72,
      height: modalType === 'favicon' ? 48 : 72,
      objectFit: 'contain'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: A.muted,
      fontSize: 12
    }
  }, "بدون تصویر"))), /*#__PURE__*/React.createElement(Field, {
    label: "کد SVG یا بارگذاری تصویر",
    hint: "می‌توانید کد SVG را در کادر متنی بنویسید یا یک فایل تصویر (SVG, PNG, JPG) را با دکمه زیر آپلود کنید."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: tempSvg,
    onChange: val => setTempSvg(val),
    placeholder: "کد SVG یا آدرس تصویر یا base64...",
    rows: 6,
    style: {
      direction: 'ltr',
      fontFamily: 'monospace',
      fontSize: 12
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "file",
    id: "logo-file-input",
    accept: ".svg,.png,.jpg,.jpeg",
    onChange: handleFileUpload,
    style: {
      display: 'none'
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    size: "sm",
    icon: "upload",
    full: true,
    onClick: () => document.getElementById('logo-file-input').click()
  }, "آپلود فایل تصویر (SVG, PNG, JPG)")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    onClick: () => setModalOpen(false)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "check",
    onClick: applyModalChanges
  }, "اعمال و تأیید")))));
};
window.AdminLanguages = AdminLanguages;
window.AdminMedia = AdminMedia;
window.AdminUsers = AdminUsers;
window.AdminSettings = AdminSettings;