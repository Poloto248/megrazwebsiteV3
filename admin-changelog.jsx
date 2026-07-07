// admin-changelog.jsx — version timeline editor
// Each entry has version, title, latest-flag, and a list of typed items.

const TYPE_LABELS = {
  feature:     { label: 'ویژگی جدید', tone: 'green',  symbol: 'جدید' },
  improvement: { label: 'بهبود',       tone: 'blue',   symbol: 'بهبود' },
  fix:         { label: 'رفع باگ',     tone: 'amber',  symbol: 'رفع' },
};

const AdminChangelog = () => {
  const { isMobile, isTablet } = window.useAdminViewport();
  const [versions, setVersions] = React.useState(SEED.changelog || []);
  const [adding, setAdding] = React.useState(false);
  const [editingId, setEditingId] = React.useState(null);

  const [newVer, setNewVer] = React.useState('');
  const [newTitle, setNewTitle] = React.useState('');
  const [newItems, setNewItems] = React.useState([{ type: 'feature', text: '' }]);

  const handleAddItem = () => setNewItems([...newItems, { type: 'feature', text: '' }]);
  const handleRemoveItem = (index) => setNewItems(newItems.filter((_, idx) => idx !== index));
  const handleItemChange = (index, key, val) => {
    setNewItems(newItems.map((item, idx) => idx === index ? { ...item, [key]: val } : item));
  };

  const handleCancel = () => {
    setAdding(false);
    setEditingId(null);
    setNewVer('');
    setNewTitle('');
    setNewItems([{ type: 'feature', text: '' }]);
  };

  const handleEditVersion = (ver) => {
    setEditingId(ver.id);
    setNewVer(ver.v || ver.version || '');
    setNewTitle(ver.title || '');
    setNewItems((ver.items || []).map(item => ({ type: item.t || item.type, text: item.x || item.text })));
    setAdding(true);
  };

  const handleCopyVersion = (ver) => {
    setEditingId(null);
    setNewVer((ver.v || ver.version || '') + '-کپی');
    setNewTitle((ver.title || '') + ' (کپی)');
    setNewItems((ver.items || []).map(item => ({ type: item.t || item.type, text: item.x || item.text })));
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
          newVersionsList = versions.map(v => v.id === editingId ? { ...v, ...result } : v);
        } else {
          const updatedVersions = versions.map(v => ({ ...v, latest: false }));
          const savedVer = { ...versionData, id: result.id };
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

  const handleDeleteVersion = (id) => {
    if (!confirm('آیا از حذف این نسخه اطمینان دارید؟')) return;
    fetch('/api/changelog/' + id, { method: 'DELETE' })
      .then(res => res.json())
      .then(() => {
        alert('نسخه با موفقیت حذف شد.');
        const newVersionsList = versions.filter(v => v.id !== id);
        SEED.changelog = newVersionsList;
        setVersions(newVersionsList);
      })
      .catch(err => {
        console.error("Error deleting changelog version:", err);
        alert('خطا در حذف نسخه.');
      });
  };

  return (
    <div style={{ display:'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 340px', gap: 18, alignItems:'start' }}>
      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        {/* Toolbar */}
        <Card padding={0}>
          <div style={{
            display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12, flexWrap:'wrap',
            padding: '16px 20px',
          }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: A.ink }}>تاریخچهٔ نسخه‌ها</div>
              <div style={{ fontSize: 11.5, color: A.muted, marginTop: 4 }}>
                <span className="num">{versions.length}</span> نسخهٔ منتشر شده · جدیدترین: <b style={{ color: A.ink }}>{versions[0]?.v || '—'}</b>
              </div>
            </div>
            <Btn kind="primary" icon="plus" onClick={() => { setEditingId(null); setAdding(true); }}>نسخهٔ جدید</Btn>
          </div>
        </Card>

        {/* Add new — inline composer */}
        {adding && (
          <Card padding={20}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: A.ink }}>{editingId ? 'ویرایش نسخهٔ ثبت‌شده' : 'افزودن نسخهٔ جدید'}</div>
              <button onClick={handleCancel} style={{ background:'transparent', border:'none', cursor:'pointer', color: A.muted, padding: 4 }}>
                <AI n="close" size={18} />
              </button>
            </div>
            <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr', gap: 12 }}>
              <Field label="شماره نسخه" required>
                <Input value={newVer} onChange={setNewVer} placeholder="۴٫۲٫۲" />
              </Field>
              <Field label="عنوان نسخه" required>
                <Input value={newTitle} onChange={setNewTitle} placeholder="یک عنوان کوتاه و گویا…" />
              </Field>
            </div>
            <Field label="آیتم‌های این نسخه" hint="حداقل یک ویژگی، بهبود یا رفع باگ اضافه کنید.">
              <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
                {newItems.map((item, index) => (
                  <div key={index} style={{ display:'flex', gap: 8 }}>
                    <div style={{ width: 140 }}>
                      <Select value={item.type} onChange={(val) => handleItemChange(index, 'type', val)} options={[
                        { value: 'feature', label: '🟢 ویژگی جدید' },
                        { value: 'improvement', label: '🔵 بهبود' },
                        { value: 'fix', label: '🟡 رفع باگ' },
                      ]} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <Input value={item.text} onChange={(val) => handleItemChange(index, 'text', val)} placeholder="توضیح کوتاه این تغییر…" />
                    </div>
                    {newItems.length > 1 && (
                      <button onClick={() => handleRemoveItem(index)} style={window.AdminIconRowBtn(A.red)}><AI n="trash" size={14} /></button>
                    )}
                  </div>
                ))}
                <button onClick={handleAddItem} style={{
                  display:'inline-flex', alignItems:'center', gap: 6, padding: '10px 14px',
                  border: `1px dashed ${A.line}`, borderRadius: 10, color: A.blue,
                  background:'transparent', cursor:'pointer', fontFamily:'inherit', fontSize: 12.5, fontWeight: 700,
                  alignSelf:'flex-start',
                }}>
                  <AI n="plus" size={14} /> افزودن آیتم
                </button>
              </div>
            </Field>
            <div style={{ display:'flex', gap: 8 }}>
              <Btn kind="primary" icon="check" onClick={handlePublishVersion}>{editingId ? 'ذخیره تغییرات' : 'انتشار نسخه'}</Btn>
              <Btn kind="ghost" onClick={handleCancel}>انصراف</Btn>
            </div>
          </Card>
        )}

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position:'absolute', top: 14, bottom: 14,
            insetInlineStart: 22,
            width: 2, background: A.line, borderRadius: 2,
          }} />

          {versions.map((ver, idx) => (
            <div key={ver.v} style={{
              position: 'relative',
              paddingInlineStart: 56, paddingBottom: 18,
            }}>
              {/* Dot */}
              <div style={{
                position:'absolute', top: 16, insetInlineStart: 15,
                width: 16, height: 16, borderRadius: '50%',
                background: ver.latest ? A.blue : '#fff',
                border: `3px solid ${ver.latest ? A.blue : A.line}`,
                boxShadow: ver.latest ? `0 0 0 4px ${A.blueSft}` : 'none',
              }} />

              <Card padding={0}>
                <div style={{
                  display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12, flexWrap: 'wrap',
                  padding: '14px 20px',
                  borderBottom: `1px solid ${A.line2}`,
                  background: ver.latest ? `linear-gradient(90deg, ${A.blueTnt}, #fff)` : '#fff',
                }}>
                  <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
                    <span className="num" style={{
                      padding: '4px 10px', borderRadius: 8,
                      background: ver.latest ? A.blue : A.bg,
                      color: ver.latest ? '#fff' : A.ink2,
                      fontSize: 13, fontWeight: 800, fontFamily:'"JetBrains Mono", ui-monospace, monospace',
                    }}>v{ver.v}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: A.ink, letterSpacing:'-0.01em' }}>{ver.title}</div>
                      <div style={{ fontSize: 11, color: A.muted, marginTop: 2, display:'flex', gap: 8 }}>
                        <span>{ver.items.length} تغییر</span>
                        {ver.latest && <Pill tone="blue">آخرین نسخه</Pill>}
                      </div>
                    </div>
                  </div>
                  <div style={{ display:'flex', gap: 6 }}>
                    <button style={window.AdminIconRowBtn()} title="ویرایش" onClick={() => handleEditVersion(ver)}><AI n="pen" size={14} /></button>
                    <button style={window.AdminIconRowBtn()} title="کپی" onClick={() => handleCopyVersion(ver)}><AI n="copy" size={14} /></button>
                    <button style={window.AdminIconRowBtn(A.red)} title="حذف" onClick={() => handleDeleteVersion(ver.id)}><AI n="trash" size={14} /></button>
                  </div>
                </div>
                <div style={{ padding: '6px 0' }}>
                  {ver.items.map((it, i) => {
                    const typeKey = it.t || it.type;
                    const textVal = it.x || it.text;
                    const meta = TYPE_LABELS[typeKey] || { label: 'تغییر', tone: 'blue', symbol: 'تغییر' };
                    return (
                      <div key={i} style={{
                        display:'flex', alignItems:'flex-start', gap: 12,
                        padding: '10px 20px',
                      }}>
                        <span style={{
                          marginTop: 3, flexShrink: 0,
                          padding: '2px 9px', borderRadius: 999,
                          fontSize: 10.5, fontWeight: 800, letterSpacing: '0.01em',
                          color: ({ green: A.green, blue: A.blue, amber: A.amber })[meta.tone] || A.blue,
                          background: ({ green: A.greenSft, blue: A.blueSft, amber: A.amberSft })[meta.tone] || A.blueSft,
                        }}>{meta.symbol}</span>
                        <div style={{ flex: 1, fontSize: 13, color: A.ink2, lineHeight: 1.7 }}>{textVal}</div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Side */}
      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        <Card padding={18}>
          <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 14 }}>
            <span style={{ width: 38, height: 38, borderRadius: 10, background: A.blueSft, color: A.blue, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <AI n="spark" size={20} />
            </span>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: A.ink }}>اعلان نسخهٔ جدید</div>
              <div style={{ fontSize: 11, color: A.muted }}>به همهٔ کاربران ارسال شود</div>
            </div>
          </div>
          <Toggle checked={true} label="ارسال پوش‌نوتیفیکیشن" hint="در اپ اندروید نمایش داده می‌شود." />
          <div style={{ height: 10 }} />
          <Toggle checked={true} label="ارسال ایمیل" hint="به همهٔ کاربران فعال در ۹۰ روز اخیر." />
          <div style={{ height: 10 }} />
          <Toggle checked={false} label="ارسال پیامک" hint="فقط برای کاربران پلن سازمانی." />
        </Card>

        <Card header="اعداد و آمار">
          <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
            <RowStat label="کل نسخه‌ها" value={`${versions.length}`} />
            <RowStat label="آخرین نسخه" value={versions[0].v} mono />
            <RowStat label="کل ویژگی‌های جدید" value="۲۸" />
            <RowStat label="کل رفع باگ‌ها" value="۴۶" />
          </div>
        </Card>

        <Card header="پلتفرم‌ها">
          <div style={{ display:'flex', flexDirection:'column', gap: 12 }}>
            {[
              { ic:'andro', l:'اندروید', v:'۴٫۲٫۱' },
              { ic:'win',   l:'ویندوز',  v:'۴٫۲٫۰' },
              { ic:'apple', l:'iOS وب',  v:'۴٫۲٫۱' },
            ].map(p => (
              <div key={p.l} style={{ display:'flex', alignItems:'center', gap: 10 }}>
                <AI n={p.ic} size={20} />
                <span style={{ flex: 1, fontSize: 12.5, color: A.ink, fontWeight: 700 }}>{p.l}</span>
                <span className="num" style={{ fontSize: 12, color: A.muted, fontFamily:'"JetBrains Mono", ui-monospace, monospace' }}>v{p.v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

const RowStat = ({ label, value, mono }) => (
  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding: '6px 0', borderBottom: `1px solid ${A.line2}` }}>
    <span style={{ fontSize: 12, color: A.muted, fontWeight: 600 }}>{label}</span>
    <span className="num" style={{ fontSize: 13, fontWeight: 800, color: A.ink, fontFamily: mono ? '"JetBrains Mono", ui-monospace, monospace' : 'inherit' }}>{value}</span>
  </div>
);

window.AdminChangelog = AdminChangelog;
