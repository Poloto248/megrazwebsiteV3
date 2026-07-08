// admin-downloads.jsx — manage app downloads per platform + source

// Self-contained APK upload slot for a single architecture.
// Manages its own XHR state; calls onUrlChange / onSizeChange on success.
const ApkUploadSlot = ({
  arch,
  url,
  onUrlChange,
  onSizeChange
}) => {
  const [uploading, setUploading] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [status, setStatus] = React.useState('');
  const [fileName, setFileName] = React.useState('');
  const isArm64 = arch === 'arm64';
  const inputId = 'apk-slot-' + arch;
  const accentColor = isArm64 ? A.blue : '#6B7280';
  const borderColor = isArm64 ? A.blue : A.line2;
  const bgColor = isArm64 ? A.blueTint || '#EEF4FF' : '#F9FAFB';
  const handleFile = e => {
    const f = e.target.files[0];
    if (!f) return;
    setFileName(f.name);
    setProgress(0);
    setStatus('');
    setUploading(true);
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = ev => {
      if (ev.lengthComputable) setProgress(Math.round(ev.loaded / ev.total * 100));
    };
    xhr.onload = () => {
      setUploading(false);
      if (xhr.status === 200) {
        try {
          const res = JSON.parse(xhr.responseText);
          if (res.success) {
            setStatus('آپلود موفق ✅');
            onUrlChange(res.url);
            if (isArm64 && onSizeChange) onSizeChange(res.size);
          } else {
            setStatus('خطا در آپلود');
          }
        } catch {
          setStatus('خطا در پاسخ سرور');
        }
      } else {
        setStatus('خطا — کد ' + xhr.status);
      }
    };
    xhr.onerror = () => {
      setUploading(false);
      setStatus('خطا در ارتباط با سرور');
    };
    xhr.open('POST', '/api/upload-file', true);
    xhr.setRequestHeader('X-File-Name', encodeURIComponent(f.name));
    xhr.send(f);
    e.target.value = '';
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: `1.5px solid ${borderColor}`,
      borderRadius: 12,
      padding: '14px 16px',
      background: bgColor
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: '#fff',
      background: accentColor,
      borderRadius: 6,
      padding: '3px 8px',
      fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    }
  }, isArm64 ? 'arm64-v8a' : 'armeabi-v7a'), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: A.ink,
      fontWeight: 700
    }
  }, isArm64 ? 'گوشی‌های جدید' : 'گوشی‌های قدیمی'), isArm64 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 800,
      color: A.blue,
      background: '#fff',
      border: `1px solid ${A.blue}`,
      borderRadius: 999,
      padding: '2px 7px'
    }
  }, "پیشنهادی"), !isArm64 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: A.muted,
      marginRight: 2
    }
  }, "— اختیاری")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "file",
    id: inputId,
    accept: ".apk",
    style: {
      display: 'none'
    },
    onChange: handleFile
  }), /*#__PURE__*/React.createElement(Btn, {
    kind: isArm64 ? 'primary' : 'outline',
    size: "sm",
    icon: "cloud",
    disabled: uploading,
    onClick: () => document.getElementById(inputId).click()
  }, uploading ? 'در حال آپلود...' : 'آپلود APK'), fileName && !uploading && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      flex: 1,
      direction: 'ltr',
      textAlign: 'right'
    }
  }, fileName), status && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 700,
      color: status.includes('خطا') ? A.red : A.green,
      whiteSpace: 'nowrap'
    }
  }, status)), uploading && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 11,
      color: A.muted,
      marginBottom: 3
    }
  }, /*#__PURE__*/React.createElement("span", null, "در حال آپلود..."), /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, progress, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 5,
      borderRadius: 3,
      background: 'rgba(0,0,0,.08)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: `${progress}%`,
      background: accentColor,
      transition: 'width 0.1s linear'
    }
  }))), /*#__PURE__*/React.createElement(Input, {
    value: url || '',
    onChange: e => onUrlChange(e.target.value),
    placeholder: isArm64 ? 'مثال: /uploads/megraz-arm64.apk یا لینک خارجی' : 'خالی = نسخه arm64 برای همه گوشی‌ها ارسال می‌شود'
  }));
};

// ─────────────────────────────────────────────────────────────────────────────

const AdminDownloads = () => {
  const {
    isMobile
  } = window.useAdminViewport();
  const [items, setItems] = React.useState(SEED.downloads || []);
  const [settings, setSettings] = React.useState(SEED.download_settings || {
    android_source: 'direct',
    show_guide: true,
    top_message: 'مگراز روی اندروید، ویندوز و iOS (نسخهٔ وب) قابل استفاده است.'
  });
  const [editingItem, setEditingItem] = React.useState(null);
  const [saving, setSaving] = React.useState(false);

  // Single-slot upload state — used only for non-Android platforms
  const [uploading, setUploading] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [uploadStatus, setUploadStatus] = React.useState('');
  const [uploadFile, setUploadFile] = React.useState(null);
  React.useEffect(() => {
    setUploadFile(null);
    setUploadProgress(0);
    setUploadStatus('');
    setUploading(false);
  }, [editingItem ? editingItem.id : null]);
  const handleFileChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadFile(file);
    setUploadProgress(0);
    setUploadStatus('');
    setUploading(true);
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = event => {
      if (event.lengthComputable) setUploadProgress(Math.round(event.loaded / event.total * 100));
    };
    xhr.onload = () => {
      setUploading(false);
      if (xhr.status === 200) {
        try {
          const response = JSON.parse(xhr.responseText);
          if (response.success) {
            setUploadStatus('آپلود با موفقیت انجام شد ✅');
            setEditingItem(prev => ({
              ...prev,
              url: response.url,
              size: response.size,
              source: prev.source && prev.source !== 'دانلود مستقیم' ? prev.source : 'دانلود مستقیم'
            }));
          } else {
            setUploadStatus('خطا در آپلود: پاسخ ناموفق سرور');
          }
        } catch {
          setUploadStatus('خطا در خواندن پاسخ سرور');
        }
      } else {
        setUploadStatus('خطا در آپلود فایل. کد وضعیت: ' + xhr.status);
      }
    };
    xhr.onerror = () => {
      setUploading(false);
      setUploadStatus('خطا در ارتباط با سرور.');
    };
    xhr.open('POST', '/api/upload-file', true);
    xhr.setRequestHeader('X-File-Name', encodeURIComponent(file.name));
    xhr.send(file);
  };
  const handleSaveItem = () => {
    if (!editingItem.name || !editingItem.url) {
      alert('عنوان منبع و آدرس دانلود الزامی هستند.');
      return;
    }
    if (editingItem.isNew) {
      const newId = 'd' + (items.length + 1) + '_' + Math.random().toString(36).substr(2, 4);
      const newItem = {
        id: newId,
        name: editingItem.name,
        platform: editingItem.platform || 'andro',
        version: editingItem.version || '—',
        size: editingItem.size || '—',
        source: editingItem.source || 'دانلود مستقیم',
        url: editingItem.url,
        url_arm32: editingItem.url_arm32 || null,
        count: editingItem.count || 0,
        on: editingItem.on !== undefined ? editingItem.on : true
      };
      setItems([...items, newItem]);
    } else {
      setItems(items.map(x => x.id === editingItem.id ? {
        ...editingItem
      } : x));
    }
    setEditingItem(null);
  };
  const handleDeleteItem = id => {
    if (!confirm('آیا از حذف این منبع دانلود اطمینان دارید؟')) return;
    setItems(items.filter(x => x.id !== id));
  };
  const handleCopyLink = url => {
    let finalUrl = url;
    if (url && url.startsWith('/')) finalUrl = window.location.origin + url;
    navigator.clipboard.writeText(finalUrl).then(() => alert('لینک دانلود با موفقیت در حافظه کپی شد.')).catch(() => alert('خطا در کپی لینک.'));
  };
  const handleSaveAll = () => {
    setSaving(true);
    window.saveData('/api/downloads', {
      downloads: items,
      settings
    }, (err, res) => {
      setSaving(false);
      if (!err && res && res.success) {
        alert('کل تغییرات با موفقیت در دیتابیس ذخیره شدند.');
        SEED.downloads = items;
        SEED.download_settings = settings;
      } else {
        alert('خطا در ذخیره‌سازی اطلاعات: ' + (err ? err.message : 'خطای سرور'));
      }
    });
  };
  const isAndroid = editingItem && editingItem.platform === 'andro';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 800,
      color: A.ink
    }
  }, "مدیریت پکیج‌های دانلود"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: A.muted,
      marginTop: 4
    }
  }, "پس از افزودن، ویرایش یا حذف منابع دانلود، دکمه ذخیره زیر را بفشارید.")), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "save",
    disabled: saving,
    onClick: handleSaveAll
  }, saving ? 'در حال ذخیره...' : 'ذخیره کل تغییرات'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
      gap: 14
    }
  }, [{
    label: 'دانلود کل',
    val: items.reduce((s, x) => s + (x.count || 0), 0).toLocaleString('fa-IR')
  }, {
    label: 'منابع فعال',
    val: items.filter(i => i.on).length
  }, {
    label: 'کل منابع تعریف شده',
    val: items.length
  }, {
    label: 'آخرین همگام‌سازی',
    val: 'همین الان',
    small: true
  }].map(({
    label,
    val,
    small
  }) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: '#fff',
      padding: 16,
      borderRadius: 12,
      border: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: A.muted
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontSize: small ? 14 : 20,
      fontWeight: 800,
      color: A.ink,
      marginTop: small ? 10 : 6
    }
  }, val)))), [{
    key: 'andro',
    label: 'اندروید',
    tone: '#3DDC84'
  }, {
    key: 'win',
    label: 'ویندوز',
    tone: '#00A4EF'
  }, {
    key: 'apple',
    label: 'iOS و macOS',
    tone: '#0B1020'
  }].map(group => {
    const list = items.filter(i => i.platform === group.key);
    return /*#__PURE__*/React.createElement(Card, {
      key: group.key,
      padding: 0
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: '16px 20px',
        borderBottom: `1px solid ${A.line2}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 10,
        background: A.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: group.key,
      size: 22
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 800,
        color: A.ink
      }
    }, group.label), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11.5,
        color: A.muted,
        marginTop: 2
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "num"
    }, list.length), " منبع · ", /*#__PURE__*/React.createElement("span", {
      className: "num"
    }, list.reduce((s, x) => s + (x.count || 0), 0).toLocaleString('fa-IR')), " دانلود"))), /*#__PURE__*/React.createElement(Btn, {
      kind: "outline",
      size: "sm",
      icon: "plus",
      onClick: () => setEditingItem({
        isNew: true,
        platform: group.key,
        on: true,
        count: 0
      })
    }, "منبع جدید")), isMobile ? /*#__PURE__*/React.createElement("div", null, list.map((d, i) => /*#__PURE__*/React.createElement("div", {
      key: d.id,
      style: {
        padding: 16,
        borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        fontWeight: 800,
        color: A.ink
      }
    }, d.name), /*#__PURE__*/React.createElement(Toggle, {
      checked: d.on,
      onChange: v => setItems(items.map(x => x.id === d.id ? {
        ...x,
        on: v
      } : x))
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 8,
        fontSize: 11.5
      }
    }, /*#__PURE__*/React.createElement(RowKV, {
      k: "نسخه",
      v: d.version,
      mono: true
    }), /*#__PURE__*/React.createElement(RowKV, {
      k: "حجم",
      v: d.size
    }), /*#__PURE__*/React.createElement(RowKV, {
      k: "منبع",
      v: d.source
    }), /*#__PURE__*/React.createElement(RowKV, {
      k: "دانلود",
      v: (d.count || 0).toLocaleString('fa-IR'),
      mono: true
    })), d.url_arm32 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        fontSize: 11,
        color: A.muted,
        direction: 'ltr',
        textAlign: 'right'
      }
    }, "arm32: ", d.url_arm32), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        marginTop: 12,
        justifyContent: 'flex-end'
      }
    }, /*#__PURE__*/React.createElement("button", {
      style: window.AdminIconRowBtn(),
      onClick: () => setEditingItem({
        ...d
      }),
      title: "ویرایش"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "pen",
      size: 14
    })), /*#__PURE__*/React.createElement("button", {
      style: window.AdminIconRowBtn(),
      onClick: () => handleCopyLink(d.url),
      title: "کپی لینک"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "link",
      size: 14
    })), /*#__PURE__*/React.createElement("button", {
      style: window.AdminIconRowBtn(A.red),
      onClick: () => handleDeleteItem(d.id),
      title: "حذف"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "trash",
      size: 14
    })))))) : /*#__PURE__*/React.createElement("table", {
      style: window.AdminTableStyle
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
      style: {
        ...window.AdminThStyle,
        paddingInlineStart: 20
      }
    }, "عنوان"), /*#__PURE__*/React.createElement("th", {
      style: window.AdminThStyle
    }, "نسخه"), /*#__PURE__*/React.createElement("th", {
      style: window.AdminThStyle
    }, "حجم"), /*#__PURE__*/React.createElement("th", {
      style: window.AdminThStyle
    }, "منبع / آدرس"), /*#__PURE__*/React.createElement("th", {
      style: {
        ...window.AdminThStyle,
        textAlign: 'end'
      }
    }, "دانلود"), /*#__PURE__*/React.createElement("th", {
      style: window.AdminThStyle
    }, "وضعیت"), /*#__PURE__*/React.createElement("th", {
      style: {
        ...window.AdminThStyle,
        width: 120,
        paddingInlineEnd: 20
      }
    }, "عملیات"))), /*#__PURE__*/React.createElement("tbody", null, list.map((d, i) => /*#__PURE__*/React.createElement("tr", {
      key: d.id,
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
        fontSize: 13.5,
        fontWeight: 700,
        color: A.ink
      }
    }, d.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: A.muted,
        marginTop: 2,
        direction: 'ltr',
        textAlign: 'right'
      }
    }, d.url), d.url_arm32 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        color: A.muted,
        marginTop: 1,
        direction: 'ltr',
        textAlign: 'right',
        opacity: .7
      }
    }, "arm32: ", d.url_arm32)), /*#__PURE__*/React.createElement("td", {
      style: {
        ...window.AdminTdStyle
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "num",
      style: {
        fontFamily: '"JetBrains Mono", ui-monospace, monospace',
        fontSize: 12.5,
        color: A.ink2,
        fontWeight: 700
      }
    }, d.version)), /*#__PURE__*/React.createElement("td", {
      style: {
        ...window.AdminTdStyle,
        color: A.body,
        fontSize: 12.5
      }
    }, d.size), /*#__PURE__*/React.createElement("td", {
      style: {
        ...window.AdminTdStyle,
        fontSize: 12.5,
        color: A.muted
      }
    }, d.source), /*#__PURE__*/React.createElement("td", {
      style: {
        ...window.AdminTdStyle,
        textAlign: 'end'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "num",
      style: {
        fontWeight: 700,
        color: A.ink2
      }
    }, (d.count || 0).toLocaleString('fa-IR'))), /*#__PURE__*/React.createElement("td", {
      style: window.AdminTdStyle
    }, /*#__PURE__*/React.createElement(Toggle, {
      checked: d.on,
      onChange: v => setItems(items.map(x => x.id === d.id ? {
        ...x,
        on: v
      } : x))
    })), /*#__PURE__*/React.createElement("td", {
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
      style: window.AdminIconRowBtn(),
      onClick: () => setEditingItem({
        ...d
      }),
      title: "ویرایش"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "pen",
      size: 14
    })), /*#__PURE__*/React.createElement("button", {
      style: window.AdminIconRowBtn(),
      onClick: () => handleCopyLink(d.url),
      title: "کپی لینک"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "link",
      size: 14
    })), /*#__PURE__*/React.createElement("button", {
      style: window.AdminIconRowBtn(A.red),
      onClick: () => handleDeleteItem(d.id),
      title: "حذف"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "trash",
      size: 14
    })))))))));
  }), /*#__PURE__*/React.createElement(Card, {
    header: "تنظیمات صفحهٔ دانلود"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "منبع پیشنهاد شده برای اندروید"
  }, /*#__PURE__*/React.createElement(Select, {
    value: settings.android_source || 'direct',
    options: [{
      value: 'direct',
      label: 'دانلود مستقیم APK'
    }, {
      value: 'bazaar',
      label: 'کافه‌بازار'
    }, {
      value: 'play',
      label: 'گوگل پلی'
    }],
    onChange: val => setSettings({
      ...settings,
      android_source: val
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "نمایش هشدار «منابع نامطمئن» در زیر دانلود APK"
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: settings.show_guide,
    onChange: val => setSettings({
      ...settings,
      show_guide: val
    }),
    label: "نمایش راهنمای نصب",
    hint: "برای کاربرانی که اپ را از خارج بازار نصب می‌کنند."
  })), /*#__PURE__*/React.createElement(Field, {
    label: "پیام بالای صفحهٔ دانلود"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 2,
    value: settings.top_message || '',
    onChange: e => setSettings({
      ...settings,
      top_message: e.target.value
    })
  }))), editingItem && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 2000,
      background: 'rgba(11,16,32,.55)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    style: {
      width: '100%',
      maxWidth: 500
    },
    padding: 20
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      color: A.ink
    }
  }, editingItem.isNew ? 'افزودن منبع دانلود جدید' : 'ویرایش منبع دانلود'), isAndroid && /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 10,
      fontSize: 11,
      fontWeight: 700,
      color: '#3DDC84',
      background: '#EAF9F0',
      borderRadius: 999,
      padding: '2px 8px'
    }
  }, "اندروید")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditingItem(null),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontSize: 16,
      color: A.muted
    }
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عنوان منبع"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.name || '',
    onChange: e => setEditingItem({
      ...editingItem,
      name: e.target.value
    }),
    placeholder: "مثال: اندروید (APK مستقیم)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "پلتفرم"
  }, /*#__PURE__*/React.createElement(Select, {
    value: editingItem.platform || 'andro',
    options: [{
      value: 'andro',
      label: 'اندروید'
    }, {
      value: 'win',
      label: 'ویندوز'
    }, {
      value: 'apple',
      label: 'iOS و macOS'
    }],
    onChange: val => setEditingItem({
      ...editingItem,
      platform: val
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "منبع / دامنه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.source || '',
    onChange: e => setEditingItem({
      ...editingItem,
      source: e.target.value
    }),
    placeholder: "مثال: دانلود مستقیم"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "نسخه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.version || '',
    onChange: e => setEditingItem({
      ...editingItem,
      version: e.target.value
    }),
    placeholder: "مثال: ۴٫۲٫۱"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "حجم"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.size || '',
    onChange: e => setEditingItem({
      ...editingItem,
      size: e.target.value
    }),
    placeholder: "مثال: ۲۴ مگابایت"
  }))), isAndroid ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: A.ink2,
      marginBottom: 2
    }
  }, "فایل‌های APK"), /*#__PURE__*/React.createElement(ApkUploadSlot, {
    arch: "arm64",
    url: editingItem.url || '',
    onUrlChange: url => setEditingItem(prev => ({
      ...prev,
      url,
      source: prev.source && prev.source !== 'دانلود مستقیم' ? prev.source : 'دانلود مستقیم'
    })),
    onSizeChange: size => setEditingItem(prev => ({
      ...prev,
      size
    }))
  }), /*#__PURE__*/React.createElement(ApkUploadSlot, {
    arch: "arm32",
    url: editingItem.url_arm32 || '',
    onUrlChange: url_arm32 => setEditingItem(prev => ({
      ...prev,
      url_arm32
    }))
  })) :
  /*#__PURE__*/
  /* ── Non-Android: single upload slot ── */
  React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Field, {
    label: "آپلود فایل جدید روی سرور"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "file",
    id: "file-uploader",
    style: {
      display: 'none'
    },
    onChange: handleFileChange
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    size: "sm",
    icon: "cloud",
    disabled: uploading,
    onClick: () => document.getElementById('file-uploader').click()
  }, "انتخاب فایل..."), uploadFile && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: A.muted,
      alignSelf: 'center',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      maxWidth: 220
    }
  }, uploadFile.name)), uploading && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 11.5,
      color: A.ink2,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", null, "در حال آپلود..."), /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, uploadProgress, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 3,
      background: A.bg2,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: `${uploadProgress}%`,
      background: A.blue,
      transition: 'width 0.1s linear'
    }
  }))), uploadStatus && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: uploadStatus.includes('خطا') ? A.red : A.green,
      marginTop: 4,
      fontWeight: 600
    }
  }, uploadStatus))), /*#__PURE__*/React.createElement(Field, {
    label: "آدرس دانلود (URL)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.url || '',
    onChange: e => setEditingItem({
      ...editingItem,
      url: e.target.value
    }),
    placeholder: "مثال: /uploads/megraz.exe یا لینک خارجی"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "تعداد دانلود"
  }, /*#__PURE__*/React.createElement(Input, {
    type: "number",
    value: editingItem.count || 0,
    onChange: e => setEditingItem({
      ...editingItem,
      count: parseInt(e.target.value) || 0
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "وضعیت فعال"
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: editingItem.on,
    onChange: val => setEditingItem({
      ...editingItem,
      on: val
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    onClick: () => setEditingItem(null)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    onClick: handleSaveItem
  }, "تایید و اعمال"))))));
};
const RowKV = ({
  k,
  v,
  mono
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 6
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    color: A.muted,
    fontWeight: 600
  }
}, k), /*#__PURE__*/React.createElement("span", {
  className: "num",
  style: {
    color: A.ink,
    fontWeight: 700,
    fontFamily: mono ? '"JetBrains Mono", ui-monospace, monospace' : 'inherit'
  }
}, v));
window.AdminDownloads = AdminDownloads;