// admin-blog.jsx — posts table, editor and category management
// AdminBlogPosts      — list with filter + bulk + per-row actions
// AdminBlogEditor     — single-post editor (title, slug, body, meta, cover)
// AdminBlogCategories — taxonomy

const statusTone = s => ({
  'منتشر شده': 'green',
  'پیش‌نویس': 'gray',
  'زمان‌بندی شده': 'amber',
  'بازبینی نیاز دارد': 'amber'
})[s] || 'gray';

// ---------------------------------------------------------------------
// POSTS LIST
// ---------------------------------------------------------------------
const AdminBlogPosts = ({
  go
}) => {
  const {
    isMobile
  } = window.useAdminViewport();
  const [q, setQ] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('همه');
  const [catFilter, setCatFilter] = React.useState('همه');
  const [selected, setSelected] = React.useState(new Set());
  const [tick, setTick] = React.useState(0);
  const handleDeletePost = id => {
    if (!confirm('آیا از حذف این مقاله اطمینان دارید؟')) return;
    fetch('/api/posts/' + id, {
      method: 'DELETE'
    }).then(res => res.json()).then(() => {
      alert('مقاله با موفقیت حذف شد.');
      SEED.posts = SEED.posts.filter(p => p.id !== id);
      setTick(t => t + 1);
    }).catch(err => {
      console.error("Error deleting post:", err);
      alert('خطا در حذف مقاله.');
    });
  };
  const posts = SEED.posts.filter(p => {
    if (q && !p.title.includes(q)) return false;
    if (statusFilter !== 'همه' && p.status !== statusFilter) return false;
    if (catFilter !== 'همه' && p.cat !== catFilter) return false;
    return true;
  });
  const toggle = id => {
    const n = new Set(selected);
    n.has(id) ? n.delete(id) : n.add(id);
    setSelected(n);
  };
  const toggleAll = () => {
    if (selected.size === posts.length) setSelected(new Set());else setSelected(new Set(posts.map(p => p.id)));
  };
  const COUNTS = {
    همه: SEED.posts.length,
    'منتشر شده': SEED.posts.filter(p => p.status === 'منتشر شده').length,
    'پیش‌نویس': SEED.posts.filter(p => p.status === 'پیش‌نویس').length,
    'زمان‌بندی شده': SEED.posts.filter(p => p.status === 'زمان‌بندی شده').length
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
      alignItems: 'center',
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
      fontWeight: 800,
      minWidth: 18,
      textAlign: 'center'
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    icon: "upload",
    kind: "outline"
  }, "واردکردن از فایل"), /*#__PURE__*/React.createElement(Btn, {
    icon: "plus",
    kind: "primary",
    onClick: () => go('blog-editor')
  }, "مقالهٔ جدید"))), /*#__PURE__*/React.createElement("div", {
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
    options: ['همه', ...SEED.categories.map(c => c.name)]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginInlineStart: 'auto'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      fontWeight: 600
    }
  }, posts.length, " مقاله"), selected.size > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 18,
      background: A.line,
      marginInline: 8
    }
  }), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    icon: "check",
    kind: "soft"
  }, "انتشار ", selected.size, " مورد"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    icon: "trash",
    danger: true
  }, "حذف"))))), isMobile ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, posts.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.id,
    padding: 16
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 10,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: statusTone(p.status)
  }, p.status), /*#__PURE__*/React.createElement(Pill, {
    tone: "gray"
  }, p.cat)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginBottom: 12,
      alignItems: 'flex-start'
    }
  }, (() => {
    const coverUrl = p.featured_image ? p.featured_image.startsWith('/') || p.featured_image.startsWith('http') ? p.featured_image : `/uploads/${p.featured_image}` : '';
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 70,
        height: 52,
        borderRadius: 8,
        background: coverUrl ? `url(${coverUrl}) center/cover no-repeat` : `repeating-linear-gradient(135deg, #F1F4FB 0 8px, #E6ECF6 8px 9px)`,
        flexShrink: 0,
        border: coverUrl ? `1px solid ${A.line2}` : 'none'
      }
    });
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink,
      letterSpacing: '-0.01em',
      lineHeight: 1.6,
      marginBottom: 6
    }
  }, p.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 11,
      color: A.muted,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", null, p.author), /*#__PURE__*/React.createElement("span", null, "•"), /*#__PURE__*/React.createElement("span", null, p.date), /*#__PURE__*/React.createElement("span", null, "•"), /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, p.views.toLocaleString('fa-IR'), " بازدید")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "outline",
    icon: "pen",
    onClick: () => go('blog-editor', {
      id: p.id
    })
  }, "ویرایش"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    icon: "eye"
  }, "پیش‌نمایش"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    danger: true,
    icon: "trash"
  }))))) : /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: tableStyle
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      ...thStyle,
      width: 36,
      paddingInlineStart: 20
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: selected.size === posts.length && posts.length > 0,
    onChange: toggleAll,
    style: checkboxStyle
  })), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "عنوان"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "دسته‌بندی"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "وضعیت"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "نویسنده"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "تاریخ"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...thStyle,
      textAlign: 'end'
    }
  }, "بازدید"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...thStyle,
      width: 100,
      paddingInlineEnd: 20
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, posts.map((p, i) => /*#__PURE__*/React.createElement("tr", {
    key: p.id,
    style: {
      borderTop: `1px solid ${A.line2}`,
      transition: 'background .12s'
    },
    onMouseEnter: e => e.currentTarget.style.background = '#FAFBFE',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent'
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      paddingInlineStart: 20
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: selected.has(p.id),
    onChange: () => toggle(p.id),
    style: checkboxStyle
  })), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, (() => {
    const coverUrl = p.featured_image ? p.featured_image.startsWith('/') || p.featured_image.startsWith('http') ? p.featured_image : `/uploads/${p.featured_image}` : '';
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 44,
        height: 34,
        borderRadius: 8,
        background: coverUrl ? `url(${coverUrl}) center/cover no-repeat` : `repeating-linear-gradient(135deg, #F1F4FB 0 8px, #E6ECF6 8px 9px)`,
        flexShrink: 0,
        border: coverUrl ? `1px solid ${A.line2}` : 'none'
      }
    });
  })(), /*#__PURE__*/React.createElement("button", {
    onClick: () => go('blog-editor', {
      id: p.id
    }),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textAlign: 'start',
      padding: 0,
      fontFamily: 'inherit',
      fontSize: 13.5,
      fontWeight: 700,
      color: A.ink,
      letterSpacing: '-0.01em',
      lineHeight: 1.5,
      maxWidth: 380,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      display: 'block'
    }
  }, p.title))), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: "gray"
  }, p.cat)), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement(Pill, {
    tone: statusTone(p.status)
  }, p.status)), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: p.author,
    size: 24
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: A.body,
      fontWeight: 600
    }
  }, p.author))), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      color: A.muted,
      fontSize: 12.5
    }
  }, p.date), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      textAlign: 'end'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: A.ink2
    }
  }, p.views > 0 ? p.views.toLocaleString('fa-IR') : '—')), /*#__PURE__*/React.createElement("td", {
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
    onClick: () => go('blog-editor', {
      id: p.id
    }),
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "پیش‌نمایش",
    style: window.AdminIconRowBtn()
  }, /*#__PURE__*/React.createElement(AI, {
    n: "eye",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    onClick: () => handleDeletePost(p.id),
    style: window.AdminIconRowBtn(A.red)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  }))))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 20px',
      borderTop: `1px solid ${A.line2}`,
      fontSize: 12.5,
      color: A.body
    }
  }, /*#__PURE__*/React.createElement("span", null, "نمایش ", /*#__PURE__*/React.createElement("b", null, "۱"), " تا ", /*#__PURE__*/React.createElement("b", null, posts.length), " از ", /*#__PURE__*/React.createElement("b", null, posts.length)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: pgBtn(false),
    disabled: true
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-r",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    style: pgBtn(true)
  }, "۱"), /*#__PURE__*/React.createElement("button", {
    style: pgBtn(false),
    disabled: true
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-l",
    size: 14
  }))))));
};

// ---------------------------------------------------------------------
// MEDIA PICKER MODAL
// ---------------------------------------------------------------------
const MediaPickerModal = ({
  onClose,
  onSelect
}) => {
  const [mediaList, setMediaList] = React.useState(SEED.media || []);
  const [search, setSearch] = React.useState('');
  const fileInputRef = React.useRef(null);
  const images = mediaList.filter(item => {
    const isImg = item.type === 'image' || ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].some(ext => item.name.toLowerCase().endsWith(ext));
    if (!isImg) return false;
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };
  const handleFileChange = async e => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    try {
      const reader = new FileReader();
      reader.onload = async event => {
        const dataUrl = event.target.result;
        const payload = {
          name: file.name,
          type: file.type || 'image/jpeg',
          size: (file.size / 1024).toFixed(0) + ' KB',
          dim: '1600×900',
          data: dataUrl
        };
        const res = await fetch('/api/upload-media', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
        const resData = await res.json();
        if (resData.success) {
          setMediaList(prev => [resData.media, ...prev]);
          SEED.media = [resData.media, ...(SEED.media || [])];
          onSelect(resData.media.name);
          onClose();
        } else {
          alert('خطا در آپلود: ' + (resData.error || 'خطای سرور'));
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      alert('خطا در آپلود تصویر');
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      background: 'rgba(11, 16, 32, 0.6)',
      backdropFilter: 'blur(4px)',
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
      maxWidth: 700,
      height: '80vh',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 24px',
      borderBottom: `1px solid ${A.line2}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 16,
      fontWeight: 800,
      color: A.ink
    }
  }, "کتابخانه تصاویر"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      color: A.muted,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "close",
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 24px',
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1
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
  })), /*#__PURE__*/React.createElement("input", {
    value: search,
    onChange: e => setSearch(e.target.value),
    placeholder: "جستجو در تصاویر…",
    style: {
      width: '100%',
      padding: '9px 16px',
      paddingInlineEnd: 36,
      borderRadius: 10,
      border: `1px solid ${A.line}`,
      fontFamily: 'inherit',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    icon: "upload",
    kind: "primary",
    onClick: handleUploadClick
  }, "آپلود تصویر جدید"), /*#__PURE__*/React.createElement("input", {
    type: "file",
    ref: fileInputRef,
    onChange: handleFileChange,
    accept: "image/*",
    style: {
      display: 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: 24,
      overflowY: 'auto',
      background: A.bg
    }
  }, images.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      color: A.muted,
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "image",
    size: 48
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14
    }
  }, "تصویری یافت نشد")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
      gap: 16
    }
  }, images.map(img => /*#__PURE__*/React.createElement("div", {
    key: img.id,
    onClick: () => {
      onSelect(img.name);
      onClose();
    },
    style: {
      aspectRatio: '1',
      borderRadius: 12,
      border: `1px solid ${A.line}`,
      background: `url(/uploads/${img.name}) center/cover no-repeat`,
      cursor: 'pointer',
      transition: 'all 0.15s',
      overflow: 'hidden',
      position: 'relative',
      boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
    },
    onMouseEnter: e => e.currentTarget.style.transform = 'scale(1.03)',
    onMouseLeave: e => e.currentTarget.style.transform = 'scale(1)'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      insetInlineStart: 0,
      insetInlineEnd: 0,
      background: 'rgba(11, 16, 32, 0.75)',
      color: '#fff',
      fontSize: 10,
      padding: '4px 8px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      direction: 'ltr',
      textAlign: 'center'
    }
  }, img.name))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 24px',
      borderTop: `1px solid ${A.line2}`,
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "secondary",
    size: "sm",
    onClick: onClose
  }, "انصراف"))));
};

// ---------------------------------------------------------------------
// BLOG POST EDITOR
// ---------------------------------------------------------------------
// Destructure global variables for Shamsi DatePicker
const {
  DatePicker
} = window.ReactMultiDatePicker || {};
const {
  TimePicker
} = window || {};
const {
  DateObject,
  persian,
  persian_fa
} = window || {};

// Helper to parse existing Persian date string to a DateObject
const parsePersianDate = dateStr => {
  if (!dateStr) return new DateObject({
    calendar: persian,
    locale: persian_fa
  });
  try {
    if (typeof DateObject === 'undefined') return dateStr;

    // If it's in format "YYYY/MM/DD, HH:mm"
    if (dateStr.includes('/')) {
      const parsed = new DateObject({
        date: dateStr,
        calendar: persian,
        locale: persian_fa,
        format: "YYYY/MM/DD, HH:mm"
      });
      if (parsed.isValid) return parsed;
      const parsed2 = new DateObject({
        date: dateStr,
        calendar: persian,
        locale: persian_fa,
        format: "YYYY/MM/DD"
      });
      if (parsed2.isValid) return parsed2;
    }

    // Try parsing "D MMMM YYYY، ساعت HH:mm"
    const parsedWordWithTime = new DateObject({
      date: dateStr,
      calendar: persian,
      locale: persian_fa,
      format: "D MMMM YYYY، ساعت HH:mm"
    });
    if (parsedWordWithTime.isValid) return parsedWordWithTime;

    // Try parsing "D MMMM YYYY"
    const parsedWord = new DateObject({
      date: dateStr,
      calendar: persian,
      locale: persian_fa,
      format: "D MMMM YYYY"
    });
    if (parsedWord.isValid) return parsedWord;
  } catch (e) {
    console.error("Error parsing Persian date:", e);
  }
  return new DateObject({
    calendar: persian,
    locale: persian_fa
  });
};

// Custom Today Button Plugin for react-multi-date-picker
const TodayButton = ({
  onChange
}) => {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "8px 12px",
      borderTop: "1px solid #EEF0F6",
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      if (typeof DateObject !== 'undefined') {
        onChange(new DateObject({
          calendar: persian,
          locale: persian_fa
        }));
      }
    },
    style: {
      background: "#EEF2FE",
      color: "#3D6FF5",
      border: "none",
      borderRadius: "8px",
      padding: "6px 14px",
      fontSize: "12.5px",
      fontWeight: 700,
      cursor: "pointer",
      fontFamily: "inherit",
      width: "100%",
      textAlign: "center"
    },
    onMouseEnter: e => e.currentTarget.style.background = "#E5ECFE",
    onMouseLeave: e => e.currentTarget.style.background = "#EEF2FE"
  }, "انتخاب امروز و ساعت فعلی"));
};
const blocksToHtml = blocks => {
  if (!blocks) return '';
  if (typeof blocks === 'string') return blocks;
  if (!Array.isArray(blocks)) return '';
  return blocks.map(b => {
    if (b.t === 'html') return b.v;
    if (b.t === 'p') return `<p>${b.v}</p>`;
    if (b.t === 'h2') return `<h2>${b.v}</h2>`;
    if (b.t === 'quote') return `<blockquote>${b.v}</blockquote>`;
    if (b.t === 'ul') {
      const listItems = Array.isArray(b.v) ? b.v : [b.v];
      return `<ul>${listItems.map(item => `<li>${item}</li>`).join('')}</ul>`;
    }
    return b.v || '';
  }).join('');
};
const QuillEditor = ({
  value,
  onChange,
  onImageUploadClick
}) => {
  const containerRef = React.useRef(null);
  const quillRef = React.useRef(null);
  React.useEffect(() => {
    if (!containerRef.current) return;
    if (quillRef.current) return;
    const quill = new Quill(containerRef.current, {
      theme: 'snow',
      modules: {
        toolbar: {
          container: [[{
            'header': [2, 3, false]
          }], ['bold', 'italic', 'underline', 'strike'], ['blockquote', 'code-block'], [{
            'list': 'ordered'
          }, {
            'list': 'bullet'
          }], [{
            'direction': 'rtl'
          }], [{
            'align': []
          }], ['link', 'image', 'video'], ['clean']],
          handlers: {
            image: function () {
              if (onImageUploadClick) {
                onImageUploadClick(this.quill);
              } else {
                const range = this.quill.getSelection();
                const url = prompt('آدرس تصویر را وارد کنید:');
                if (url) {
                  this.quill.insertEmbed(range ? range.index : 0, 'image', url);
                }
              }
            }
          }
        }
      },
      placeholder: 'متن مقاله را بنویسید...'
    });
    quillRef.current = quill;
    if (value) {
      quill.root.innerHTML = value;
    }
    quill.format('direction', 'rtl');
    quill.format('align', 'right');
    quill.on('text-change', () => {
      onChange(quill.root.innerHTML);
    });
  }, []);
  React.useEffect(() => {
    if (quillRef.current && value !== quillRef.current.root.innerHTML) {
      const range = quillRef.current.getSelection();
      quillRef.current.root.innerHTML = value || '';
      if (range) {
        quillRef.current.setSelection(range);
      }
    }
  }, [value]);
  return /*#__PURE__*/React.createElement("div", {
    className: "ql-editor-wrapper",
    style: {
      direction: 'ltr',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: containerRef,
    style: {
      minHeight: 380,
      maxHeight: 650,
      overflowY: 'auto'
    }
  }));
};
const AdminBlogEditor = ({
  go,
  arg
}) => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const existing = arg && arg.id ? SEED.posts.find(p => p.id === arg.id) : null;
  const [title, setTitle] = React.useState(existing ? existing.title : '');
  const [slug, setSlug] = React.useState(existing ? existing.slug : '');
  const [excerpt, setExcerpt] = React.useState(existing ? existing.excerpt : '');
  const [body, setBody] = React.useState(existing ? blocksToHtml(existing.body || existing.content) : '');
  const [category, setCategory] = React.useState(existing ? existing.cat || existing.category : 'مدیریت کارگاه');
  const [status, setStatus] = React.useState(existing ? existing.status : 'پیش‌نویس');
  const [seoTitle, setSeoTitle] = React.useState(existing ? existing.seo_title || '' : '');
  const [seoDescription, setSeoDescription] = React.useState(existing ? existing.seo_description || '' : '');
  const [seoKeywords, setSeoKeywords] = React.useState(existing ? existing.seo_keywords || '' : '');
  const [featuredImage, setFeaturedImage] = React.useState(existing ? existing.featured_image || '' : '');
  const [tags, setTags] = React.useState(existing && existing.tags ? existing.tags.split(',').map(t => t.trim()).filter(Boolean) : []);
  const [tagInput, setTagInput] = React.useState('');
  const [showMediaPicker, setShowMediaPicker] = React.useState(false);
  const [quillInstance, setQuillInstance] = React.useState(null);
  const directFileInputRef = React.useRef(null);
  const handleEditorImageClick = quill => {
    setQuillInstance(quill);
    setShowMediaPicker(true);
  };
  const handleSelectMedia = name => {
    if (quillInstance) {
      const range = quillInstance.getSelection();
      const imageUrl = `/uploads/${name}`;
      quillInstance.insertEmbed(range ? range.index : 0, 'image', imageUrl);
      setQuillInstance(null);
    } else {
      setFeaturedImage(name);
    }
  };
  const handleCloseMediaPicker = () => {
    setShowMediaPicker(false);
    setQuillInstance(null);
  };
  const [author, setAuthor] = React.useState(existing ? existing.author : 'تیم مگراز');
  const [date, setDate] = React.useState(() => {
    if (typeof DateObject === 'undefined') {
      return existing ? existing.date || existing.date_text : '۱۲ خرداد ۱۴۰۴';
    }
    return existing ? parsePersianDate(existing.date || existing.date_text) : new DateObject({
      calendar: persian,
      locale: persian_fa
    });
  });
  const [readTime, setReadTime] = React.useState(existing ? existing.read || existing.read_time : '۵');
  const handleAddTag = e => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = tagInput.trim().replace(/,/g, '');
      if (val && !tags.includes(val)) {
        setTags([...tags, val]);
      }
      setTagInput('');
    }
  };
  const handleRemoveTag = tagToRemove => {
    setTags(tags.filter(t => t !== tagToRemove));
  };
  const handleDirectUpload = async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const reader = new FileReader();
      reader.onload = async event => {
        const dataUrl = event.target.result;
        const payload = {
          name: file.name,
          type: file.type || 'image/jpeg',
          size: (file.size / 1024).toFixed(0) + ' KB',
          dim: '1600×900',
          data: dataUrl
        };
        const res = await fetch('/api/upload-media', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
        const resData = await res.json();
        if (resData.success) {
          SEED.media = [resData.media, ...(SEED.media || [])];
          setFeaturedImage(resData.media.name);
          alert('تصویر شاخص با موفقیت آپلود شد.');
        } else {
          alert('خطا در آپلود: ' + (resData.error || 'خطای سرور'));
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      alert('خطا در آپلود تصویر');
    }
  };
  const handleSave = statusValue => {
    if (!title) {
      alert('عنوان مقاله الزامی است.');
      return;
    }
    const finalSlug = slug || title.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/(^-|-$)/g, '');
    const postData = {
      id: existing ? existing.id : undefined,
      title,
      slug: finalSlug,
      excerpt,
      body: [{
        t: 'html',
        v: body
      }],
      cat: category,
      category,
      status: statusValue || status,
      featured_image: featuredImage,
      tags: tags.join(','),
      seo_title: seoTitle,
      seo_description: seoDescription,
      seo_keywords: seoKeywords,
      author,
      date_text: typeof date === 'object' && date && typeof date.format === 'function' ? date.format("D MMMM YYYY، ساعت HH:mm") : date,
      date: typeof date === 'object' && date && typeof date.format === 'function' ? date.format("D MMMM YYYY، ساعت HH:mm") : date,
      read_time: readTime.includes('دقیقه') ? readTime : `${readTime} دقیقه`,
      read: readTime.includes('دقیقه') ? readTime : `${readTime} دقیقه`,
      color: existing ? existing.color : '#DCE9FF',
      featured: existing ? existing.featured : false
    };
    window.saveData('/api/posts', postData, (err, result) => {
      if (!err) {
        alert('مقاله با موفقیت ذخیره شد.');
        if (existing) {
          Object.assign(existing, postData);
        } else {
          postData.id = result.id;
          postData.views = 0;
          SEED.posts.unshift(postData);
        }
        go('blog-posts');
      } else {
        alert('خطا در ذخیره مقاله.');
      }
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
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    onClick: () => go('blog-posts'),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 12.5,
      fontWeight: 700,
      color: A.body,
      padding: 0,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-r",
    size: 14
  }), " بازگشت به لیست مقاله‌ها")), /*#__PURE__*/React.createElement(Card, {
    padding: 22
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عنوان مقاله",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: title,
    onChange: setTitle,
    placeholder: "مثلاً: چرا دفتر اندازه‌گیری دیجیتال…",
    style: {
      fontSize: 17,
      fontWeight: 700,
      height: 48
    }
  })), /*#__PURE__*/React.createElement(Field, {
    label: "نامک (slug)",
    hint: "در URL نمایش داده می‌شود."
  }, /*#__PURE__*/React.createElement(Input, {
    value: slug,
    onChange: setSlug,
    placeholder: "digital-measurement",
    dir: "ltr",
    monospace: true,
    suffix: ".html"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "چکیدهٔ کوتاه",
    hint: "در کارت‌ها و نتایج جستجو نمایش داده می‌شود."
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: excerpt,
    onChange: setExcerpt,
    rows: 3
  })), /*#__PURE__*/React.createElement(Field, {
    label: "متن مقاله"
  }, /*#__PURE__*/React.createElement(QuillEditor, {
    value: body,
    onChange: setBody,
    onImageUploadClick: handleEditorImageClick
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "سئو مقاله"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عنوان متا",
    hint: "حداکثر ۶۰ کاراکتر"
  }, /*#__PURE__*/React.createElement(Input, {
    value: seoTitle,
    onChange: setSeoTitle,
    placeholder: "مثال: مدیریت کارگاه خیاطی مگراز"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح متا",
    hint: "حداکثر ۱۶۰ کاراکتر"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 2,
    value: seoDescription,
    onChange: setSeoDescription,
    placeholder: "توضیح کوتاه مقاله در نتایج جستجو..."
  })), /*#__PURE__*/React.createElement(Field, {
    label: "کلمات کلیدی"
  }, /*#__PURE__*/React.createElement(Input, {
    value: seoKeywords,
    onChange: setSeoKeywords,
    placeholder: "خیاطی, کارگاه, اندازه گیری"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      position: 'sticky',
      top: 84
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 18
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    full: true,
    icon: "check",
    onClick: () => handleSave('منتشر شده')
  }, "انتشار مقاله"), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    full: true,
    icon: "eye",
    onClick: () => handleSave(status)
  }, "ذخیره تغییرات"), /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    full: true,
    onClick: () => handleSave('پیش‌نویس')
  }, "ذخیره به‌عنوان پیش‌نویس")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1px solid ${A.line2}`,
      paddingTop: 12,
      fontSize: 11.5,
      color: A.muted,
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "check",
    size: 14,
    color: A.green
  }), " اتصال به دیتابیس برقرار است")), /*#__PURE__*/React.createElement(Card, {
    header: "انتشار"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "وضعیت"
  }, /*#__PURE__*/React.createElement(Select, {
    value: status,
    onChange: setStatus,
    options: ['پیش‌نویس', 'بازبینی نیاز دارد', 'زمان‌بندی شده', 'منتشر شده']
  })), /*#__PURE__*/React.createElement(Field, {
    label: "دسته‌بندی"
  }, /*#__PURE__*/React.createElement(Select, {
    value: category,
    onChange: setCategory,
    options: SEED.categories.map(c => c.name)
  })), /*#__PURE__*/React.createElement(Field, {
    label: "نویسنده"
  }, /*#__PURE__*/React.createElement(Select, {
    value: author,
    onChange: setAuthor,
    options: ['تیم مگراز', 'سحر کریمی', 'علی محمدی', 'مریم احمدی']
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تاریخ انتشار"
  }, DatePicker ? /*#__PURE__*/React.createElement(DatePicker, {
    calendar: persian,
    locale: persian_fa,
    value: date,
    onChange: setDate,
    format: "D MMMM YYYY، ساعت HH:mm",
    plugins: [TimePicker ? /*#__PURE__*/React.createElement(TimePicker, {
      position: "bottom"
    }) : null, /*#__PURE__*/React.createElement(TodayButton, null)].filter(Boolean),
    inputClass: "admin-datepicker-input"
  }) : /*#__PURE__*/React.createElement(Input, {
    value: date,
    onChange: setDate
  })), /*#__PURE__*/React.createElement(Field, {
    label: "زمان مطالعه (دقیقه)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: readTime,
    onChange: setReadTime
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "تصویر شاخص"
  }, (() => {
    const adminCoverUrl = featuredImage ? featuredImage.startsWith('/') || featuredImage.startsWith('http') ? featuredImage : `/uploads/${featuredImage}` : '';
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: 150,
        borderRadius: 12,
        border: `1.5px dashed ${A.line}`,
        background: adminCoverUrl ? `url(${adminCoverUrl}) center/cover no-repeat` : A.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: A.muted,
        gap: 8,
        overflow: 'hidden',
        position: 'relative',
        marginBottom: 10
      }
    }, !adminCoverUrl && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AI, {
      n: "image",
      size: 32
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 700
      }
    }, "تصویری انتخاب نشده است")), adminCoverUrl && /*#__PURE__*/React.createElement("button", {
      onClick: () => setFeaturedImage(''),
      style: {
        position: 'absolute',
        top: 8,
        insetInlineEnd: 8,
        width: 24,
        height: 24,
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.9)',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: A.red,
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        zIndex: 10
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: "close",
      size: 12
    })));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "outline",
    icon: "upload",
    full: true,
    onClick: () => directFileInputRef.current.click()
  }, "آپلود"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    icon: "image",
    full: true,
    onClick: () => setShowMediaPicker(true)
  }, "کتابخانه"), /*#__PURE__*/React.createElement("input", {
    type: "file",
    ref: directFileInputRef,
    onChange: handleDirectUpload,
    accept: "image/*",
    style: {
      display: 'none'
    }
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "برچسب‌ها"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: 10
    }
  }, tags.map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: 999,
      background: A.bg,
      border: `1px solid ${A.line}`,
      fontSize: 11.5,
      fontWeight: 600,
      color: A.ink2
    }
  }, t, /*#__PURE__*/React.createElement("span", {
    onClick: () => handleRemoveTag(t),
    style: {
      cursor: 'pointer',
      color: A.muted,
      fontSize: 12
    }
  }, "×")))), /*#__PURE__*/React.createElement(Input, {
    value: tagInput,
    onChange: setTagInput,
    onKeyDown: handleAddTag,
    placeholder: "افزودن برچسب (اینتر بزنید)…"
  }))), showMediaPicker && /*#__PURE__*/React.createElement(MediaPickerModal, {
    onClose: handleCloseMediaPicker,
    onSelect: handleSelectMedia
  }));
};

// ---------------------------------------------------------------------
// CATEGORIES
// ---------------------------------------------------------------------
const AdminBlogCategories = () => {
  const {
    isMobile
  } = window.useAdminViewport();
  const [editingId, setEditingId] = React.useState(null);
  const [name, setName] = React.useState('');
  const [slug, setSlug] = React.useState('');
  const [desc, setDesc] = React.useState('');
  const [color, setColor] = React.useState(A.blue);
  const [seoTitle, setSeoTitle] = React.useState('');
  const [seoDesc, setSeoDesc] = React.useState('');
  const [seoKeywords, setSeoKeywords] = React.useState('');
  const [categories, setCategories] = React.useState(SEED.categories || []);
  const clearForm = () => {
    setEditingId(null);
    setName('');
    setSlug('');
    setDesc('');
    setColor(A.blue);
    setSeoTitle('');
    setSeoDesc('');
    setSeoKeywords('');
  };
  const handleSave = () => {
    if (!name) return alert('نام دسته‌بندی الزامی است.');
    const finalSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const catData = {
      id: editingId,
      name,
      slug: finalSlug,
      color,
      description: desc,
      seo_title: seoTitle,
      seo_description: seoDesc,
      seo_keywords: seoKeywords
    };
    window.saveData('/api/categories', catData, (err, result) => {
      if (!err) {
        if (editingId) {
          alert('دسته‌بندی با موفقیت ویرایش شد.');
          const idx = SEED.categories.findIndex(c => c.id === editingId);
          if (idx !== -1) {
            const oldName = SEED.categories[idx].name;
            SEED.categories[idx] = {
              ...SEED.categories[idx],
              name,
              slug: finalSlug,
              color,
              description: desc,
              seo_title: seoTitle,
              seo_description: seoDesc,
              seo_keywords: seoKeywords
            };

            // Sync category name change in local posts as well
            if (oldName !== name) {
              SEED.posts = (SEED.posts || []).map(p => {
                if (p.category === oldName) {
                  return {
                    ...p,
                    category: name,
                    cat: name
                  };
                }
                return p;
              });
            }
          }
        } else {
          alert('دسته‌بندی جدید با موفقیت اضافه شد.');
          const newCat = {
            id: result.id,
            name,
            slug: finalSlug,
            color,
            description: desc,
            seo_title: seoTitle,
            seo_description: seoDesc,
            seo_keywords: seoKeywords,
            count: 0
          };
          SEED.categories.push(newCat);
        }
        setCategories([...SEED.categories]);
        clearForm();
      } else {
        alert(editingId ? 'خطا در ویرایش دسته‌بندی.' : 'خطا در افزودن دسته‌بندی.');
      }
    });
  };
  const handleEditClick = c => {
    setEditingId(c.id);
    setName(c.name);
    setSlug(c.slug);
    setDesc(c.description || '');
    setColor(c.color || A.blue);
    setSeoTitle(c.seo_title || '');
    setSeoDesc(c.seo_description || '');
    setSeoKeywords(c.seo_keywords || '');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  const handleDelete = id => {
    if (!confirm('آیا از حذف این دسته‌بندی اطمینان دارید؟')) return;
    fetch('/api/categories/' + id, {
      method: 'DELETE'
    }).then(res => res.json()).then(() => {
      alert('دسته‌بندی با موفقیت حذف شد.');
      SEED.categories = SEED.categories.filter(c => c.id !== id);
      setCategories([...SEED.categories]);
      if (editingId === id) {
        clearForm();
      }
    }).catch(err => {
      console.error("Error deleting category:", err);
      alert('خطا در حذف دسته‌بندی.');
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '320px 1fr',
      gap: 18,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    header: editingId ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی جدید"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "نام نمایشی",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: name,
    onChange: setName,
    placeholder: "مثلاً: آموزش پیشرفته"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "نامک (slug)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: slug,
    onChange: setSlug,
    placeholder: "advanced-tutorial",
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 3,
    value: desc,
    onChange: setDesc,
    placeholder: "چه نوع مقاله‌هایی در این دسته منتشر می‌شود؟"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '15px 0 8px',
      borderTop: `1px solid ${A.line2}`,
      paddingTop: 12,
      fontSize: 12,
      fontWeight: 800,
      color: A.ink3
    }
  }, "تنظیمات سئو و متادیتا"), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان متا (SEO Title)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: seoTitle,
    onChange: setSeoTitle,
    placeholder: "عنوان در نتایج گوگل"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیحات متا (SEO Description)"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 2,
    value: seoDesc,
    onChange: setSeoDesc,
    placeholder: "توضیح کوتاه در نتایج گوگل"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "کلمات کلیدی (Keywords)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: seoKeywords,
    onChange: setSeoKeywords,
    placeholder: "کلماتی مانند: آموزش, اندازه"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "رنگ"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, [A.blue, A.green, A.amber, A.purple, A.red].map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    onClick: () => setColor(c),
    style: {
      width: 28,
      height: 28,
      borderRadius: '50%',
      border: color === c ? `2.5px solid ${A.ink}` : `2px solid ${A.line}`,
      background: c,
      cursor: 'pointer'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    full: true,
    icon: editingId ? "check" : "plus",
    onClick: handleSave
  }, editingId ? 'ذخیره تغییرات' : 'افزودن دسته‌بندی'), editingId && /*#__PURE__*/React.createElement(Btn, {
    kind: "secondary",
    onClick: clearForm
  }, "انصراف"))), /*#__PURE__*/React.createElement(Card, {
    header: "دسته‌بندی‌های موجود",
    padding: 0
  }, /*#__PURE__*/React.createElement("table", {
    style: tableStyle
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      ...thStyle,
      paddingInlineStart: 20
    }
  }, "نام دسته‌بندی"), /*#__PURE__*/React.createElement("th", {
    style: thStyle
  }, "نامک"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...thStyle,
      textAlign: 'end'
    }
  }, "تعداد مقاله"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...thStyle,
      width: 80,
      paddingInlineEnd: 20
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, categories.map(c => /*#__PURE__*/React.createElement("tr", {
    key: c.id,
    style: {
      borderTop: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      paddingInlineStart: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 3,
      background: c.color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: A.ink
    }
  }, c.name))), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      fontSize: 12.5,
      color: A.muted
    }
  }, c.slug), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      textAlign: 'end'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: A.ink2
    }
  }, c.count)), /*#__PURE__*/React.createElement("td", {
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
    style: window.AdminIconRowBtn(),
    onClick: () => handleEditClick(c)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    style: window.AdminIconRowBtn(A.red),
    onClick: () => handleDelete(c.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  }))))))))));
};

// ---------------------------------------------------------------------
// Shared table chrome
// ---------------------------------------------------------------------
const tableStyle = {
  width: '100%',
  borderCollapse: 'separate',
  borderSpacing: 0
};
const thStyle = {
  textAlign: 'start',
  padding: '14px 14px',
  fontSize: 11.5,
  fontWeight: 700,
  color: A.muted,
  letterSpacing: '0.01em',
  background: '#FAFBFE',
  borderBottom: `1px solid ${A.line2}`,
  whiteSpace: 'nowrap'
};
const tdStyle = {
  padding: '14px 14px',
  verticalAlign: 'middle'
};
const checkboxStyle = {
  width: 16,
  height: 16,
  accentColor: A.blue,
  cursor: 'pointer'
};
function pgBtn(active) {
  return {
    minWidth: 30,
    height: 30,
    borderRadius: 8,
    border: active ? `1px solid ${A.blue}` : `1px solid ${A.line}`,
    background: active ? A.blue : '#fff',
    color: active ? '#fff' : A.body,
    fontFamily: 'inherit',
    fontSize: 12.5,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center'
  };
}
function editorTool() {
  return {
    width: 30,
    height: 30,
    borderRadius: 6,
    border: 'none',
    background: 'transparent',
    color: A.body,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center'
  };
}
window.AdminBlogPosts = AdminBlogPosts;
window.AdminBlogEditor = AdminBlogEditor;
window.AdminBlogCategories = AdminBlogCategories;
window.AdminTableStyle = tableStyle;
window.AdminThStyle = thStyle;
window.AdminTdStyle = tdStyle;