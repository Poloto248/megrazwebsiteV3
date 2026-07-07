// admin-customers.jsx — manage customers (workshops) in the admin panel

const AdminCustomers = () => {
  const { isMobile } = window.useAdminViewport();
  const [items, setItems] = React.useState(SEED.customers || []);
  const [editingItem, setEditingItem] = React.useState(null);
  const [saving, setSaving] = React.useState(false);

  const faNum = (n) => String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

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
      setItems(items.map(x => x.id === editingItem.id ? { ...editingItem } : x));
    }
    setEditingItem(null);
  };

  const handleDeleteItem = (id) => {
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
    const orderedItems = items.map((x, i) => ({ ...x, order: i + 1 }));
    
    window.saveData('/api/customers', { customers: orderedItems }, (err, res) => {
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
  const PRESET_COLORS = [
    { code: '#FFE8DC', name: 'نارنجی ملایم' },
    { code: '#DCE9FF', name: 'آبی ملایم' },
    { code: '#DDF3E0', name: 'سبز ملایم' },
    { code: '#FFF1C2', name: 'زرد ملایم' },
    { code: '#F0E1FF', name: 'بنفش ملایم' },
    { code: '#FFE0E8', name: 'قرمز ملایم' }
  ];

  return (
    <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
      {/* Save Action Card */}
      <Card>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 800, color: A.ink }}>مدیریت مشتریان ما (کارگاه‌ها)</div>
            <div style={{ fontSize: 12, color: A.muted, marginTop: 4 }}>پس از افزودن، ویرایش، حذف یا جابجایی کارگاه‌ها، حتماً دکمه ذخیره زیر را فشار دهید.</div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn kind="outline" icon="plus" onClick={() => setEditingItem({ isNew: true, on: true, c: '#FFE8DC', orders: 0 })}>افزودن کارگاه جدید</Btn>
            <Btn kind="primary" icon="save" disabled={saving} onClick={handleSaveAll}>
              {saving ? 'در حال ذخیره...' : 'ذخیره کل تغییرات'}
            </Btn>
          </div>
        </div>
      </Card>

      {/* Stats strip */}
      <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 14 }}>
        <div style={{ display:'flex', flexDirection:'column', background:'#fff', padding:16, borderRadius:12, border:`1px solid ${A.line2}` }}>
          <span style={{ fontSize:12, color: A.muted }}>تعداد کل کارگاه‌ها</span>
          <span style={{ fontSize:22, fontWeight:800, color: A.ink, marginTop:4 }} className="num">{faNum(items.length)}</span>
        </div>
        <div style={{ display:'flex', flexDirection:'column', background:'#fff', padding:16, borderRadius:12, border:`1px solid ${A.line2}` }}>
          <span style={{ fontSize:12, color: A.muted }}>کارگاه‌های فعال (نمایش‌داده‌شده)</span>
          <span style={{ fontSize:22, fontWeight:800, color: A.green, marginTop:4 }} className="num">{faNum(totalActive)}</span>
        </div>
        <div style={{ display:'flex', flexDirection:'column', background:'#fff', padding:16, borderRadius:12, border:`1px solid ${A.line2}` }}>
          <span style={{ fontSize:12, color: A.muted }}>مجموع سفارش‌های ثبت‌شده کارگاه‌ها</span>
          <span style={{ fontSize:22, fontWeight:800, color: A.purple, marginTop:4 }} className="num">{faNum(totalOrders)}</span>
        </div>
      </div>

      {/* Customer List Card */}
      <Card padding={0}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'start' }}>
            <thead>
              <tr style={{ background: A.bg, borderBottom: `1px solid ${A.line}` }}>
                <th style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: A.muted, width: 80 }}>لوگو کارت</th>
                <th style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: A.muted }}>نام کارگاه</th>
                <th style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: A.muted }}>زیردامنه</th>
                <th style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: A.muted }}>شهر</th>
                <th style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: A.muted }}>تخصص</th>
                <th style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: A.muted, width: 100 }}>سفارشات</th>
                <th style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: A.muted, width: 100 }}>وضعیت</th>
                <th style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: A.muted, width: 180, textAlign: 'center' }}>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ padding: '32px 16px', textAlign: 'center', color: A.muted, fontSize: 13.5 }}>کارگاهی ثبت نشده است.</td>
                </tr>
              ) : (
                items.map((item, index) => {
                  const letter = item.n ? item.n.split(' ').pop()[0] : 'م';
                  return (
                    <tr key={item.id} style={{ borderBottom: `1px solid ${A.line2}`, background: item.on ? '#fff' : '#FCFDFE' }}>
                      {/* Logo Preview */}
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{
                          width: 38, height: 38, borderRadius: 10,
                          background: item.c || '#FFE8DC', color: A.ink,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 800, fontSize: 14, border: `1px solid ${A.line}`
                        }}>
                          {letter}
                        </div>
                      </td>

                      {/* Name */}
                      <td style={{ padding: '12px 16px', fontSize: 13.5, fontWeight: 700, color: item.on ? A.ink : A.muted }}>
                        {item.n}
                      </td>

                      {/* Subdomain */}
                      <td style={{ padding: '12px 16px', fontSize: 12.5, fontFamily: 'ui-monospace,monospace', direction: 'ltr', textAlign: 'right', color: A.ink2 }}>
                        {item.d}
                      </td>

                      {/* City */}
                      <td style={{ padding: '12px 16px', fontSize: 13, color: A.body }}>
                        {item.city}
                      </td>

                      {/* Specialty */}
                      <td style={{ padding: '12px 16px', fontSize: 13, color: A.body }}>
                        {item.t}
                      </td>

                      {/* Orders */}
                      <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 700 }} className="num">
                        {faNum(item.orders || 0)}
                      </td>

                      {/* Status */}
                      <td style={{ padding: '12px 16px' }}>
                        <Pill tone={item.on ? 'green' : 'gray'}>
                          {item.on ? 'فعال' : 'غیرفعال'}
                        </Pill>
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
                          <button
                            onClick={() => handleMove(index, -1)}
                            disabled={index === 0}
                            style={{
                              border: 'none', background: 'transparent', cursor: index === 0 ? 'default' : 'pointer',
                              color: index === 0 ? A.faint : A.body, padding: 4
                            }}
                            title="انتقال به بالا"
                          >
                            ▲
                          </button>
                          <button
                            onClick={() => handleMove(index, 1)}
                            disabled={index === items.length - 1}
                            style={{
                              border: 'none', background: 'transparent', cursor: index === items.length - 1 ? 'default' : 'pointer',
                              color: index === items.length - 1 ? A.faint : A.body, padding: 4
                            }}
                            title="انتقال به پایین"
                          >
                            ▼
                          </button>
                          
                          <div style={{ width: 1, height: 16, background: A.line, margin: '0 4px' }} />

                          <button
                            onClick={() => setEditingItem({ ...item })}
                            style={{
                              border: 'none', background: 'transparent', cursor: 'pointer',
                              color: A.blue, display: 'inline-flex', alignItems: 'center'
                            }}
                            title="ویرایش"
                          >
                            <AI n="pen" size={15} />
                          </button>

                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            style={{
                              border: 'none', background: 'transparent', cursor: 'pointer',
                              color: A.red, display: 'inline-flex', alignItems: 'center'
                            }}
                            title="حذف"
                          >
                            <AI n="trash" size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Editing Dialog Modal */}
      {editingItem && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(11,16,32,.55)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 24,
        }}>
          <Card style={{ width: '100%', maxWidth: 480 }} padding={20}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 18 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: A.ink }}>
                {editingItem.isNew ? 'افزودن کارگاه جدید' : 'ویرایش کارگاه'}
              </span>
              <button onClick={() => setEditingItem(null)} style={{ border:'none', background:'none', cursor:'pointer', fontSize: 16, color: A.muted }}>✕</button>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
              <Field label="نام کارگاه" required>
                <Input value={editingItem.n || ''} onChange={(val) => setEditingItem({ ...editingItem, n: val })} placeholder="مثال: مزون آرا" />
              </Field>

              <Field label="زیردامنه اختصاصی" required hint="بدون http یا پیشوند اضافی وارد کنید">
                <Input value={editingItem.d || ''} onChange={(val) => setEditingItem({ ...editingItem, d: val })} placeholder="مثال: aram.megraz.com" dir="ltr" monospace />
              </Field>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
                <Field label="شهر">
                  <Input value={editingItem.city || ''} onChange={(val) => setEditingItem({ ...editingItem, city: val })} placeholder="مثال: تهران" />
                </Field>
                <Field label="تخصص / زمینه فعالیت">
                  <Input value={editingItem.t || ''} onChange={(val) => setEditingItem({ ...editingItem, t: val })} placeholder="مثال: لباس‌های مجلسی" />
                </Field>
              </div>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
                <Field label="تعداد سفارش‌ها">
                  <Input type="number" value={editingItem.orders || 0} onChange={(val) => setEditingItem({ ...editingItem, orders: parseInt(val) || 0 })} />
                </Field>
                <Field label="وضعیت نمایش">
                  <div style={{ marginTop: 8 }}>
                    <Toggle checked={editingItem.on} onChange={(val) => setEditingItem({ ...editingItem, on: val })} label={editingItem.on ? 'فعال (نمایش در سایت)' : 'غیرفعال (مخفی)'} />
                  </div>
                </Field>
              </div>

              <Field label="رنگ کارت در سایت">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 4 }}>
                  {PRESET_COLORS.map(color => {
                    const isSelected = editingItem.c === color.code;
                    return (
                      <button
                        key={color.code}
                        onClick={() => setEditingItem({ ...editingItem, c: color.code })}
                        style={{
                          background: color.code,
                          border: isSelected ? `2px solid ${A.blue}` : `1px solid ${A.line}`,
                          borderRadius: 8,
                          padding: '8px 4px',
                          cursor: 'pointer',
                          fontSize: 11,
                          fontWeight: 700,
                          color: A.ink,
                          transition: 'all 0.12s'
                        }}
                      >
                        {color.name}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <div style={{ display:'flex', gap: 10, justifyContent:'flex-end', marginTop: 12 }}>
                <Btn kind="outline" onClick={() => setEditingItem(null)}>انصراف</Btn>
                <Btn onClick={handleSaveItem}>تایید و اعمال</Btn>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

window.AdminCustomers = AdminCustomers;
