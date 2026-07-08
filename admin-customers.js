// admin-customers.jsx — manage customers (workshops) in the admin panel

const AdminCustomers = () => {
  const {
    isMobile
  } = window.useAdminViewport();
  const [items, setItems] = React.useState(SEED.customers || []);
  const [editingItem, setEditingItem] = React.useState(null);
  const [saving, setSaving] = React.useState(false);
  const faNum = n => String(n).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const handleSaveItem = () => {
    if (!editingItem.n) {
      alert('وارد کردن نام کارگاه الزامی است.');
      return;
    }
    if (!editingItem.d) {
      alert('وارد کردن دامنه الزامی است.');
      return;
    }
    if (editingItem.isNew) {
      const newId = 'cust_' + Math.random().toString(36).substr(2, 6);
      const newItem = {
        id: newId,
        n: editingItem.n,
        d: editingItem.d,
        city: editingItem.city || 'نامشخص',
        c: editingItem.c || '#FFE8DC',
        t: editingItem.t || 'عمومی',
        orders: parseInt(editingItem.orders) || 0,
        on: editingItem.on !== undefined ? editingItem.on : true,
        order: items.length + 1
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
    if (!confirm('آیا از حذف این کارگاه اطمینان دارید؟')) return;
    setItems(items.filter(x => x.id !== id));
  };
  const handleMove = (index, direction) => {
    const newItems = [...items];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= newItems.length) return;

    // Swap items
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;

    // Update order values sequentially
    newItems.forEach((x, i) => {
      x.order = i + 1;
    });
    setItems(newItems);
  };
  const handleSaveAll = () => {
    setSaving(true);
    // Ensure all items have correct sequential order values
    const orderedItems = items.map((x, i) => ({
      ...x,
      order: i + 1
    }));
    window.saveData('/api/customers', {
      customers: orderedItems
    }, (err, res) => {
      setSaving(false);
      if (!err && res && res.success) {
        alert('تغییرات مشتریان با موفقیت در دیتابیس ذخیره شد.');
        SEED.customers = orderedItems;
        setItems(orderedItems);
      } else {
        alert('خطا در ذخیره‌سازی اطلاعات: ' + (err ? err.message : 'خطای سرور'));
      }
    });
  };
  const totalActive = items.filter(x => x.on).length;
  const totalOrders = items.reduce((acc, x) => acc + (x.orders || 0), 0);

  // Preset background colors for cards with descriptions
  const PRESET_COLORS = [{
    code: '#FFE8DC',
    name: 'نارنجی ملایم'
  }, {
    code: '#DCE9FF',
    name: 'آبی ملایم'
  }, {
    code: '#DDF3E0',
    name: 'سبز ملایم'
  }, {
    code: '#FFF1C2',
    name: 'زرد ملایم'
  }, {
    code: '#F0E1FF',
    name: 'بنفش ملایم'
  }, {
    code: '#FFE0E8',
    name: 'قرمز ملایم'
  }];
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
  }, "مدیریت مشتریان ما (کارگاه‌ها)"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: A.muted,
      marginTop: 4
    }
  }, "پس از افزودن، ویرایش، حذف یا جابجایی کارگاه‌ها، حتماً دکمه ذخیره زیر را فشار دهید.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    icon: "plus",
    onClick: () => setEditingItem({
      isNew: true,
      on: true,
      c: '#FFE8DC',
      orders: 0
    })
  }, "افزودن کارگاه جدید"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "save",
    disabled: saving,
    onClick: handleSaveAll
  }, saving ? 'در حال ذخیره...' : 'ذخیره کل تغییرات')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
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
  }, "تعداد کل کارگاه‌ها"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: A.ink,
      marginTop: 4
    },
    className: "num"
  }, faNum(items.length))), /*#__PURE__*/React.createElement("div", {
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
  }, "کارگاه‌های فعال (نمایش‌داده‌شده)"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: A.green,
      marginTop: 4
    },
    className: "num"
  }, faNum(totalActive))), /*#__PURE__*/React.createElement("div", {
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
  }, "مجموع سفارش‌های ثبت‌شده کارگاه‌ها"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: A.purple,
      marginTop: 4
    },
    className: "num"
  }, faNum(totalOrders)))), /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      textAlign: 'start'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      background: A.bg,
      borderBottom: `1px solid ${A.line}`
    }
  }, /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '12px 16px',
      fontSize: 12,
      fontWeight: 700,
      color: A.muted,
      width: 80
    }
  }, "لوگو کارت"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '12px 16px',
      fontSize: 12,
      fontWeight: 700,
      color: A.muted
    }
  }, "نام کارگاه"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '12px 16px',
      fontSize: 12,
      fontWeight: 700,
      color: A.muted
    }
  }, "زیردامنه"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '12px 16px',
      fontSize: 12,
      fontWeight: 700,
      color: A.muted
    }
  }, "شهر"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '12px 16px',
      fontSize: 12,
      fontWeight: 700,
      color: A.muted
    }
  }, "تخصص"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '12px 16px',
      fontSize: 12,
      fontWeight: 700,
      color: A.muted,
      width: 100
    }
  }, "سفارشات"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '12px 16px',
      fontSize: 12,
      fontWeight: 700,
      color: A.muted,
      width: 100
    }
  }, "وضعیت"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '12px 16px',
      fontSize: 12,
      fontWeight: 700,
      color: A.muted,
      width: 180,
      textAlign: 'center'
    }
  }, "عملیات"))), /*#__PURE__*/React.createElement("tbody", null, items.length === 0 ? /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: "8",
    style: {
      padding: '32px 16px',
      textAlign: 'center',
      color: A.muted,
      fontSize: 13.5
    }
  }, "کارگاهی ثبت نشده است.")) : items.map((item, index) => {
    const letter = item.n ? item.n.split(' ').pop()[0] : 'م';
    return /*#__PURE__*/React.createElement("tr", {
      key: item.id,
      style: {
        borderBottom: `1px solid ${A.line2}`,
        background: item.on ? '#fff' : '#FCFDFE'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '12px 16px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 10,
        background: item.c || '#FFE8DC',
        color: A.ink,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: 14,
        border: `1px solid ${A.line}`
      }
    }, letter)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '12px 16px',
        fontSize: 13.5,
        fontWeight: 700,
        color: item.on ? A.ink : A.muted
      }
    }, item.n), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '12px 16px',
        fontSize: 12.5,
        fontFamily: 'ui-monospace,monospace',
        direction: 'ltr',
        textAlign: 'right',
        color: A.ink2
      }
    }, item.d), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '12px 16px',
        fontSize: 13,
        color: A.body
      }
    }, item.city), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '12px 16px',
        fontSize: 13,
        color: A.body
      }
    }, item.t), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '12px 16px',
        fontSize: 13,
        fontWeight: 700
      },
      className: "num"
    }, faNum(item.orders || 0)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '12px 16px'
      }
    }, /*#__PURE__*/React.createElement(Pill, {
      tone: item.on ? 'green' : 'gray'
    }, item.on ? 'فعال' : 'غیرفعال')), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '12px 16px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        justifyContent: 'center',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => handleMove(index, -1),
      disabled: index === 0,
      style: {
        border: 'none',
        background: 'transparent',
        cursor: index === 0 ? 'default' : 'pointer',
        color: index === 0 ? A.faint : A.body,
        padding: 4
      },
      title: "انتقال به بالا"
    }, "▲"), /*#__PURE__*/React.createElement("button", {
      onClick: () => handleMove(index, 1),
      disabled: index === items.length - 1,
      style: {
        border: 'none',
        background: 'transparent',
        cursor: index === items.length - 1 ? 'default' : 'pointer',
        color: index === items.length - 1 ? A.faint : A.body,
        padding: 4
      },
      title: "انتقال به پایین"
    }, "▼"), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1,
        height: 16,
        background: A.line,
        margin: '0 4px'
      }
    }), /*#__PURE__*/React.createElement("button", {
      onClick: () => setEditingItem({
        ...item
      }),
      style: {
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color: A.blue,
        display: 'inline-flex',
        alignItems: 'center'
      },
      title: "ویرایش"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "pen",
      size: 15
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => handleDeleteItem(item.id),
      style: {
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color: A.red,
        display: 'inline-flex',
        alignItems: 'center'
      },
      title: "حذف"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "trash",
      size: 15
    })))));
  }))))), editingItem && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 2000,
      background: 'rgba(11,16,32,.55)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement(Card, {
    style: {
      width: '100%',
      maxWidth: 480
    },
    padding: 20
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      color: A.ink
    }
  }, editingItem.isNew ? 'افزودن کارگاه جدید' : 'ویرایش کارگاه'), /*#__PURE__*/React.createElement("button", {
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
    label: "نام کارگاه",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.n || '',
    onChange: val => setEditingItem({
      ...editingItem,
      n: val
    }),
    placeholder: "مثال: مزون آرا"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "زیردامنه اختصاصی",
    required: true,
    hint: "بدون http یا پیشوند اضافی وارد کنید"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.d || '',
    onChange: val => setEditingItem({
      ...editingItem,
      d: val
    }),
    placeholder: "مثال: aram.megraz.com",
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "شهر"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.city || '',
    onChange: val => setEditingItem({
      ...editingItem,
      city: val
    }),
    placeholder: "مثال: تهران"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تخصص / زمینه فعالیت"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingItem.t || '',
    onChange: val => setEditingItem({
      ...editingItem,
      t: val
    }),
    placeholder: "مثال: لباس‌های مجلسی"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "تعداد سفارش‌ها"
  }, /*#__PURE__*/React.createElement(Input, {
    type: "number",
    value: editingItem.orders || 0,
    onChange: val => setEditingItem({
      ...editingItem,
      orders: parseInt(val) || 0
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "وضعیت نمایش"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: editingItem.on,
    onChange: val => setEditingItem({
      ...editingItem,
      on: val
    }),
    label: editingItem.on ? 'فعال (نمایش در سایت)' : 'غیرفعال (مخفی)'
  })))), /*#__PURE__*/React.createElement(Field, {
    label: "رنگ کارت در سایت"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 8,
      marginTop: 4
    }
  }, PRESET_COLORS.map(color => {
    const isSelected = editingItem.c === color.code;
    return /*#__PURE__*/React.createElement("button", {
      key: color.code,
      onClick: () => setEditingItem({
        ...editingItem,
        c: color.code
      }),
      style: {
        background: color.code,
        border: isSelected ? `2px solid ${A.blue}` : `1px solid ${A.line}`,
        borderRadius: 8,
        padding: '8px 4px',
        cursor: 'pointer',
        fontSize: 11,
        fontWeight: 700,
        color: A.ink,
        transition: 'all 0.12s'
      }
    }, color.name);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    onClick: () => setEditingItem(null)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    onClick: handleSaveItem
  }, "تایید و اعمال"))))));
};
window.AdminCustomers = AdminCustomers;