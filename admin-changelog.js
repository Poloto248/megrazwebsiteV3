// admin-changelog.jsx — version timeline editor
// Each entry has version, title, latest-flag, and a list of typed items.

const TYPE_LABELS = {
  feature: {
    label: 'ویژگی جدید',
    tone: 'green',
    symbol: 'جدید'
  },
  improvement: {
    label: 'بهبود',
    tone: 'blue',
    symbol: 'بهبود'
  },
  fix: {
    label: 'رفع باگ',
    tone: 'amber',
    symbol: 'رفع'
  }
};
const AdminChangelog = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const [versions, setVersions] = React.useState(SEED.changelog || []);
  const [adding, setAdding] = React.useState(false);
  const [editingId, setEditingId] = React.useState(null);
  const [newVer, setNewVer] = React.useState('');
  const [newTitle, setNewTitle] = React.useState('');
  const [newItems, setNewItems] = React.useState([{
    type: 'feature',
    text: ''
  }]);
  const handleAddItem = () => setNewItems([...newItems, {
    type: 'feature',
    text: ''
  }]);
  const handleRemoveItem = index => setNewItems(newItems.filter((_, idx) => idx !== index));
  const handleItemChange = (index, key, val) => {
    setNewItems(newItems.map((item, idx) => idx === index ? {
      ...item,
      [key]: val
    } : item));
  };
  const handleCancel = () => {
    setAdding(false);
    setEditingId(null);
    setNewVer('');
    setNewTitle('');
    setNewItems([{
      type: 'feature',
      text: ''
    }]);
  };
  const handleEditVersion = ver => {
    setEditingId(ver.id);
    setNewVer(ver.v || ver.version || '');
    setNewTitle(ver.title || '');
    setNewItems((ver.items || []).map(item => ({
      type: item.t || item.type,
      text: item.x || item.text
    })));
    setAdding(true);
  };
  const handleCopyVersion = ver => {
    setEditingId(null);
    setNewVer((ver.v || ver.version || '') + '-کپی');
    setNewTitle((ver.title || '') + ' (کپی)');
    setNewItems((ver.items || []).map(item => ({
      type: item.t || item.type,
      text: item.x || item.text
    })));
    setAdding(true);
  };
  const handlePublishVersion = () => {
    if (!newVer || !newTitle) {
      alert('شماره نسخه و عنوان نسخه الزامی است.');
      return;
    }
    const filteredItems = newItems.filter(item => item.text.trim() !== '');
    if (filteredItems.length === 0) {
      alert('لطفاً حداقل یک آیتم تغییر برای نسخه اضافه کنید.');
      return;
    }
    const versionData = {
      v: newVer,
      title: newTitle,
      items: filteredItems.map(item => ({
        t: item.type,
        x: item.text
      }))
    };
    if (editingId) {
      versionData.id = editingId;
      const original = versions.find(v => v.id === editingId);
      versionData.latest = original ? original.latest : false;
    } else {
      versionData.latest = true;
    }
    window.saveData('/api/changelog', versionData, (err, result) => {
      if (!err) {
        alert(editingId ? 'تغییرات با موفقیت ذخیره شد.' : 'نسخه جدید با موفقیت منتشر شد.');
        let newVersionsList;
        if (editingId) {
          newVersionsList = versions.map(v => v.id === editingId ? {
            ...v,
            ...result
          } : v);
        } else {
          const updatedVersions = versions.map(v => ({
            ...v,
            latest: false
          }));
          const savedVer = {
            ...versionData,
            id: result.id
          };
          newVersionsList = [savedVer, ...updatedVersions];
        }
        SEED.changelog = newVersionsList;
        setVersions(newVersionsList);
        handleCancel();
      } else {
        alert(editingId ? 'خطا در ویرایش نسخه.' : 'خطا در انتشار نسخه جدید.');
      }
    });
  };
  const handleDeleteVersion = id => {
    if (!confirm('آیا از حذف این نسخه اطمینان دارید؟')) return;
    fetch('/api/changelog/' + id, {
      method: 'DELETE'
    }).then(res => res.json()).then(() => {
      alert('نسخه با موفقیت حذف شد.');
      const newVersionsList = versions.filter(v => v.id !== id);
      SEED.changelog = newVersionsList;
      setVersions(newVersionsList);
    }).catch(err => {
      console.error("Error deleting changelog version:", err);
      alert('خطا در حذف نسخه.');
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
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      flexWrap: 'wrap',
      padding: '16px 20px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, "تاریخچهٔ نسخه‌ها"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, versions.length), " نسخهٔ منتشر شده · جدیدترین: ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: A.ink
    }
  }, versions[0]?.v || '—'))), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus",
    onClick: () => {
      setEditingId(null);
      setAdding(true);
    }
  }, "نسخهٔ جدید"))), adding && /*#__PURE__*/React.createElement(Card, {
    padding: 20
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, editingId ? 'ویرایش نسخهٔ ثبت‌شده' : 'افزودن نسخهٔ جدید'), /*#__PURE__*/React.createElement("button", {
    onClick: handleCancel,
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      color: A.muted,
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "close",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "شماره نسخه",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: newVer,
    onChange: setNewVer,
    placeholder: "۴٫۲٫۲"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان نسخه",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: newTitle,
    onChange: setNewTitle,
    placeholder: "یک عنوان کوتاه و گویا…"
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "آیتم‌های این نسخه",
    hint: "حداقل یک ویژگی، بهبود یا رفع باگ اضافه کنید."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, newItems.map((item, index) => /*#__PURE__*/React.createElement("div", {
    key: index,
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 140
    }
  }, /*#__PURE__*/React.createElement(Select, {
    value: item.type,
    onChange: val => handleItemChange(index, 'type', val),
    options: [{
      value: 'feature',
      label: '🟢 ویژگی جدید'
    }, {
      value: 'improvement',
      label: '🔵 بهبود'
    }, {
      value: 'fix',
      label: '🟡 رفع باگ'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Input, {
    value: item.text,
    onChange: val => handleItemChange(index, 'text', val),
    placeholder: "توضیح کوتاه این تغییر…"
  })), newItems.length > 1 && /*#__PURE__*/React.createElement("button", {
    onClick: () => handleRemoveItem(index),
    style: window.AdminIconRowBtn(A.red)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: handleAddItem,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '10px 14px',
      border: `1px dashed ${A.line}`,
      borderRadius: 10,
      color: A.blue,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 12.5,
      fontWeight: 700,
      alignSelf: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "plus",
    size: 14
  }), " افزودن آیتم"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "check",
    onClick: handlePublishVersion
  }, editingId ? 'ذخیره تغییرات' : 'انتشار نسخه'), /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    onClick: handleCancel
  }, "انصراف"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      bottom: 14,
      insetInlineStart: 22,
      width: 2,
      background: A.line,
      borderRadius: 2
    }
  }), versions.map((ver, idx) => /*#__PURE__*/React.createElement("div", {
    key: ver.v,
    style: {
      position: 'relative',
      paddingInlineStart: 56,
      paddingBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 16,
      insetInlineStart: 15,
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: ver.latest ? A.blue : '#fff',
      border: `3px solid ${ver.latest ? A.blue : A.line}`,
      boxShadow: ver.latest ? `0 0 0 4px ${A.blueSft}` : 'none'
    }
  }), /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      flexWrap: 'wrap',
      padding: '14px 20px',
      borderBottom: `1px solid ${A.line2}`,
      background: ver.latest ? `linear-gradient(90deg, ${A.blueTnt}, #fff)` : '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      padding: '4px 10px',
      borderRadius: 8,
      background: ver.latest ? A.blue : A.bg,
      color: ver.latest ? '#fff' : A.ink2,
      fontSize: 13,
      fontWeight: 800,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    }
  }, "v", ver.v), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink,
      letterSpacing: '-0.01em'
    }
  }, ver.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: A.muted,
      marginTop: 2,
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", null, ver.items.length, " تغییر"), ver.latest && /*#__PURE__*/React.createElement(Pill, {
    tone: "blue"
  }, "آخرین نسخه")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: window.AdminIconRowBtn(),
    title: "ویرایش",
    onClick: () => handleEditVersion(ver)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    style: window.AdminIconRowBtn(),
    title: "کپی",
    onClick: () => handleCopyVersion(ver)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "copy",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    style: window.AdminIconRowBtn(A.red),
    title: "حذف",
    onClick: () => handleDeleteVersion(ver.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 0'
    }
  }, ver.items.map((it, i) => {
    const typeKey = it.t || it.type;
    const textVal = it.x || it.text;
    const meta = TYPE_LABELS[typeKey] || {
      label: 'تغییر',
      tone: 'blue',
      symbol: 'تغییر'
    };
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        padding: '10px 20px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        marginTop: 3,
        flexShrink: 0,
        padding: '2px 9px',
        borderRadius: 999,
        fontSize: 10.5,
        fontWeight: 800,
        letterSpacing: '0.01em',
        color: {
          green: A.green,
          blue: A.blue,
          amber: A.amber
        }[meta.tone] || A.blue,
        background: {
          green: A.greenSft,
          blue: A.blueSft,
          amber: A.amberSft
        }[meta.tone] || A.blueSft
      }
    }, meta.symbol), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        fontSize: 13,
        color: A.ink2,
        lineHeight: 1.7
      }
    }, textVal));
  }))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 18
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: A.blueSft,
      color: A.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "spark",
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: A.ink
    }
  }, "اعلان نسخهٔ جدید"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: A.muted
    }
  }, "به همهٔ کاربران ارسال شود"))), /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    label: "ارسال پوش‌نوتیفیکیشن",
    hint: "در اپ اندروید نمایش داده می‌شود."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    label: "ارسال ایمیل",
    hint: "به همهٔ کاربران فعال در ۹۰ روز اخیر."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10
    }
  }), /*#__PURE__*/React.createElement(Toggle, {
    checked: false,
    label: "ارسال پیامک",
    hint: "فقط برای کاربران پلن سازمانی."
  })), /*#__PURE__*/React.createElement(Card, {
    header: "اعداد و آمار"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(RowStat, {
    label: "کل نسخه‌ها",
    value: `${versions.length}`
  }), /*#__PURE__*/React.createElement(RowStat, {
    label: "آخرین نسخه",
    value: versions[0].v,
    mono: true
  }), /*#__PURE__*/React.createElement(RowStat, {
    label: "کل ویژگی‌های جدید",
    value: "۲۸"
  }), /*#__PURE__*/React.createElement(RowStat, {
    label: "کل رفع باگ‌ها",
    value: "۴۶"
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "پلتفرم‌ها"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, [{
    ic: 'andro',
    l: 'اندروید',
    v: '۴٫۲٫۱'
  }, {
    ic: 'win',
    l: 'ویندوز',
    v: '۴٫۲٫۰'
  }, {
    ic: 'apple',
    l: 'iOS وب',
    v: '۴٫۲٫۱'
  }].map(p => /*#__PURE__*/React.createElement("div", {
    key: p.l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: p.ic,
    size: 20
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 12.5,
      color: A.ink,
      fontWeight: 700
    }
  }, p.l), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontSize: 12,
      color: A.muted,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    }
  }, "v", p.v)))))));
};
const RowStat = ({
  label,
  value,
  mono
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '6px 0',
    borderBottom: `1px solid ${A.line2}`
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 12,
    color: A.muted,
    fontWeight: 600
  }
}, label), /*#__PURE__*/React.createElement("span", {
  className: "num",
  style: {
    fontSize: 13,
    fontWeight: 800,
    color: A.ink,
    fontFamily: mono ? '"JetBrains Mono", ui-monospace, monospace' : 'inherit'
  }
}, value));
window.AdminChangelog = AdminChangelog;