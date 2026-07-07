// admin-downloads.jsx — manage app downloads per platform + source

const AdminDownloads = () => {
  const { isMobile } = window.useAdminViewport();
  const [items, setItems] = React.useState(SEED.downloads || []);
  const [settings, setSettings] = React.useState(SEED.download_settings || {
    android_source: 'direct',
    show_guide: true,
    top_message: 'مگراز روی اندروید، ویندوز و iOS (نسخهٔ وب) قابل استفاده است.'
  });
  
  const [editingItem, setEditingItem] = React.useState(null);
  const [saving, setSaving] = React.useState(false);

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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadFile(file);
    setUploadProgress(0);
    setUploadStatus('');
    setUploading(true);

    const xhr = new XMLHttpRequest();
    
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentComplete = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(percentComplete);
      }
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
        } catch (err) {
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
        count: editingItem.count || 0,
        on: editingItem.on !== undefined ? editingItem.on : true
      };
      setItems([...items, newItem]);
    } else {
      setItems(items.map(x => x.id === editingItem.id ? { ...editingItem } : x));
    }
    setEditingItem(null);
  };

  const handleDeleteItem = (id) => {
    if (!confirm('آیا از حذف این منبع دانلود اطمینان دارید؟')) return;
    setItems(items.filter(x => x.id !== id));
  };

  const handleCopyLink = (url) => {
    let finalUrl = url;
    if (url && url.startsWith('/')) {
      finalUrl = window.location.origin + url;
    }
    navigator.clipboard.writeText(finalUrl)
      .then(() => alert('لینک دانلود با موفقیت در حافظه کپی شد.'))
      .catch(() => alert('خطا در کپی لینک.'));
  };

  const handleSaveAll = () => {
    setSaving(true);
    window.saveData('/api/downloads', { downloads: items, settings }, (err, res) => {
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

  return (
    <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
      {/* Save Action Card */}
      <Card>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 800, color: A.ink }}>مدیریت پکیج‌های دانلود</div>
            <div style={{ fontSize: 12, color: A.muted, marginTop: 4 }}>پس از افزودن، ویرایش یا حذف منابع دانلود، دکمه ذخیره زیر را بفشارید.</div>
          </div>
          <Btn kind="primary" icon="save" disabled={saving} onClick={handleSaveAll}>
            {saving ? 'در حال ذخیره...' : 'ذخیره کل تغییرات'}
          </Btn>
        </div>
      </Card>

      {/* Stats strip */}
      <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: 14 }}>
        <div style={{ display:'flex', flexDirection:'column', background:'#fff', padding:16, borderRadius:12, border:`1px solid ${A.line2}` }}>
          <span style={{ fontSize:12, color:A.muted }}>دانلود کل</span>
          <span style={{ fontSize:20, fontWeight:800, color:A.ink, marginTop:6 }} className="num">
            {items.reduce((s, x) => s + (x.count || 0), 0).toLocaleString('fa-IR')}
          </span>
        </div>
        <div style={{ display:'flex', flexDirection:'column', background:'#fff', padding:16, borderRadius:12, border:`1px solid ${A.line2}` }}>
          <span style={{ fontSize:12, color:A.muted }}>منابع فعال</span>
          <span style={{ fontSize:20, fontWeight:800, color:A.ink, marginTop:6 }} className="num">
            {items.filter(i => i.on).length}
          </span>
        </div>
        <div style={{ display:'flex', flexDirection:'column', background:'#fff', padding:16, borderRadius:12, border:`1px solid ${A.line2}` }}>
          <span style={{ fontSize:12, color:A.muted }}>کل منابع تعریف شده</span>
          <span style={{ fontSize:20, fontWeight:800, color:A.ink, marginTop:6 }} className="num">
            {items.length}
          </span>
        </div>
        <div style={{ display:'flex', flexDirection:'column', background:'#fff', padding:16, borderRadius:12, border:`1px solid ${A.line2}` }}>
          <span style={{ fontSize:12, color:A.muted }}>آخرین همگام‌سازی</span>
          <span style={{ fontSize:14, fontWeight:700, color:A.ink, marginTop:10 }}>همین الان</span>
        </div>
      </div>

      {/* Per-platform groups */}
      {[
        { key: 'andro', label: 'اندروید', tone: '#3DDC84' },
        { key: 'win',   label: 'ویندوز',  tone: '#00A4EF' },
        { key: 'apple', label: 'iOS و macOS', tone: '#0B1020' },
      ].map(group => {
        const list = items.filter(i => i.platform === group.key);
        return (
          <Card key={group.key} padding={0}>
            <div style={{
              display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12,
              padding: '16px 20px', borderBottom: `1px solid ${A.line2}`,
            }}>
              <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
                <span style={{ width: 38, height: 38, borderRadius: 10, background: A.bg, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <AI n={group.key} size={22} />
                </span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: A.ink }}>{group.label}</div>
                  <div style={{ fontSize: 11.5, color: A.muted, marginTop: 2 }}>
                    <span className="num">{list.length}</span> منبع · <span className="num">{list.reduce((s, x) => s + (x.count || 0), 0).toLocaleString('fa-IR')}</span> دانلود
                  </div>
                </div>
              </div>
              <Btn kind="outline" size="sm" icon="plus" onClick={() => setEditingItem({ isNew: true, platform: group.key, on: true, count: 0 })}>منبع جدید</Btn>
            </div>

            {isMobile ? (
              <div>
                {list.map((d, i) => (
                  <div key={d.id} style={{
                    padding: 16, borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`,
                  }}>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 8 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 800, color: A.ink }}>{d.name}</div>
                      <Toggle checked={d.on} onChange={(v) => setItems(items.map(x => x.id === d.id ? { ...x, on: v } : x))} />
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 11.5 }}>
                      <RowKV k="نسخه" v={d.version} mono />
                      <RowKV k="حجم"  v={d.size} />
                      <RowKV k="منبع" v={d.source} />
                      <RowKV k="دانلود" v={(d.count || 0).toLocaleString('fa-IR')} mono / >
                    </div>
                    <div style={{ display:'flex', gap:8, marginTop:12, justifyContent:'flex-end' }}>
                      <button style={window.AdminIconRowBtn()} onClick={() => setEditingItem({ ...d })} title="ویرایش"><AI n="pen" size={14} /></button>
                      <button style={window.AdminIconRowBtn()} onClick={() => handleCopyLink(d.url)} title="کپی لینک"><AI n="link" size={14} /></button>
                      <button style={window.AdminIconRowBtn(A.red)} onClick={() => handleDeleteItem(d.id)} title="حذف"><AI n="trash" size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <table style={window.AdminTableStyle}>
                <thead>
                  <tr>
                    <th style={{ ...window.AdminThStyle, paddingInlineStart: 20 }}>عنوان</th>
                    <th style={window.AdminThStyle}>نسخه</th>
                    <th style={window.AdminThStyle}>حجم</th>
                    <th style={window.AdminThStyle}>منبع / آدرس</th>
                    <th style={{ ...window.AdminThStyle, textAlign:'end' }}>دانلود</th>
                    <th style={window.AdminThStyle}>وضعیت</th>
                    <th style={{ ...window.AdminThStyle, width: 120, paddingInlineEnd: 20 }}>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((d, i) => (
                    <tr key={d.id} style={{ borderTop: `1px solid ${A.line2}` }}>
                      <td style={{ ...window.AdminTdStyle, paddingInlineStart: 20 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: A.ink }}>{d.name}</div>
                        <div style={{ fontSize: 11, color: A.muted, marginTop: 2, direction: 'ltr', textAlign: 'right' }}>{d.url}</div>
                      </td>
                      <td style={{ ...window.AdminTdStyle }}>
                        <span className="num" style={{ fontFamily:'"JetBrains Mono", ui-monospace, monospace', fontSize: 12.5, color: A.ink2, fontWeight: 700 }}>{d.version}</span>
                      </td>
                      <td style={{ ...window.AdminTdStyle, color: A.body, fontSize: 12.5 }}>{d.size}</td>
                      <td style={{ ...window.AdminTdStyle, fontSize: 12.5, color: A.muted }}>{d.source}</td>
                      <td style={{ ...window.AdminTdStyle, textAlign:'end' }}>
                        <span className="num" style={{ fontWeight: 700, color: A.ink2 }}>{(d.count || 0).toLocaleString('fa-IR')}</span>
                      </td>
                      <td style={window.AdminTdStyle}>
                        <Toggle checked={d.on} onChange={(v) => setItems(items.map(x => x.id === d.id ? { ...x, on: v } : x))} />
                      </td>
                      <td style={{ ...window.AdminTdStyle, paddingInlineEnd: 20 }}>
                        <div style={{ display:'flex', gap: 6, justifyContent:'flex-end' }}>
                          <button style={window.AdminIconRowBtn()} onClick={() => setEditingItem({ ...d })} title="ویرایش"><AI n="pen" size={14} /></button>
                          <button style={window.AdminIconRowBtn()} onClick={() => handleCopyLink(d.url)} title="کپی لینک"><AI n="link" size={14} /></button>
                          <button style={window.AdminIconRowBtn(A.red)} onClick={() => handleDeleteItem(d.id)} title="حذف"><AI n="trash" size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>
        );
      })}

      {/* General Settings */}
      <Card header="تنظیمات صفحهٔ دانلود">
        <Field label="منبع پیشنهاد شده برای اندروید">
          <Select 
            value={settings.android_source || 'direct'} 
            options={[
              { value: 'direct', label: 'دانلود مستقیم APK' },
              { value: 'bazaar', label: 'کافه‌بازار' },
              { value: 'play',   label: 'گوگل پلی' },
            ]} 
            onChange={(val) => setSettings({ ...settings, android_source: val })}
          />
        </Field>
        <Field label="نمایش هشدار «منابع نامطمئن» در زیر دانلود APK">
          <Toggle 
            checked={settings.show_guide} 
            onChange={(val) => setSettings({ ...settings, show_guide: val })} 
            label="نمایش راهنمای نصب" 
            hint="برای کاربرانی که اپ را از خارج بازار نصب می‌کنند." 
          />
        </Field>
        <Field label="پیام بالای صفحهٔ دانلود">
          <Textarea 
            rows={2} 
            value={settings.top_message || ''} 
            onChange={(e) => setSettings({ ...settings, top_message: e.target.value })}
          />
        </Field>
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
                {editingItem.isNew ? 'افزودن منبع دانلود جدید' : 'ویرایش منبع دانلود'}
              </span>
              <button onClick={() => setEditingItem(null)} style={{ border:'none', background:'none', cursor:'pointer', fontSize: 16, color: A.muted }}>✕</button>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
              <Field label="عنوان منبع">
                <Input value={editingItem.name || ''} onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })} placeholder="مثال: اندروید (APK مستقیم)" />
              </Field>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
                <Field label="پلتفرم">
                  <Select value={editingItem.platform || 'andro'} options={[
                    { value: 'andro', label: 'اندروید' },
                    { value: 'win', label: 'ویندوز' },
                    { value: 'apple', label: 'iOS و macOS' }
                  ]} onChange={(val) => setEditingItem({ ...editingItem, platform: val })} />
                </Field>
                <Field label="منبع / دامنه">
                  <Input value={editingItem.source || ''} onChange={(e) => setEditingItem({ ...editingItem, source: e.target.value })} placeholder="مثال: دانلود مستقیم" />
                </Field>
              </div>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
                <Field label="نسخه">
                  <Input value={editingItem.version || ''} onChange={(e) => setEditingItem({ ...editingItem, version: e.target.value })} placeholder="مثال: ۴٫۲٫۱" />
                </Field>
                <Field label="حجم">
                  <Input value={editingItem.size || ''} onChange={(e) => setEditingItem({ ...editingItem, size: e.target.value })} placeholder="مثال: ۲۴ مگابایت" />
                </Field>
              </div>

              <Field label="آپلود فایل جدید روی سرور">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <input
                    type="file"
                    id="file-uploader"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                  />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Btn
                      kind="outline"
                      size="sm"
                      icon="cloud"
                      disabled={uploading}
                      onClick={() => document.getElementById('file-uploader').click()}
                    >
                      انتخاب فایل...
                    </Btn>
                    {uploadFile && (
                      <span style={{ fontSize: 12, color: A.muted, alignSelf: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 220 }}>
                        {uploadFile.name}
                      </span>
                    )}
                  </div>
                  {uploading && (
                    <div style={{ marginTop: 6 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: A.ink2, marginBottom: 4 }}>
                        <span>در حال آپلود...</span>
                        <span className="num">{uploadProgress}%</span>
                      </div>
                      <div style={{ height: 6, borderRadius: 3, background: A.bg2, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${uploadProgress}%`, background: A.blue, transition: 'width 0.1s linear' }} />
                      </div>
                    </div>
                  )}
                  {uploadStatus && (
                    <div style={{ fontSize: 12, color: uploadStatus.includes('خطا') ? A.red : A.green, marginTop: 4, fontWeight: 600 }}>
                      {uploadStatus}
                    </div>
                  )}
                </div>
              </Field>

              <Field label="آدرس دانلود (URL)">
                <Input value={editingItem.url || ''} onChange={(e) => setEditingItem({ ...editingItem, url: e.target.value })} placeholder="مثال: /uploads/megraz.apk یا لینک خارجی" />
              </Field>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
                <Field label="تعداد دانلود">
                  <Input type="number" value={editingItem.count || 0} onChange={(e) => setEditingItem({ ...editingItem, count: parseInt(e.target.value) || 0 })} />
                </Field>
                <Field label="وضعیت فعال">
                  <Toggle checked={editingItem.on} onChange={(val) => setEditingItem({ ...editingItem, on: val })} />
                </Field>
              </div>

              <div style={{ display:'flex', gap: 10, justifyContent:'flex-end', marginTop: 8 }}>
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

const RowKV = ({ k, v, mono }) => (
  <div style={{ display:'flex', justifyContent:'space-between', gap: 6 }}>
    <span style={{ color: A.muted, fontWeight: 600 }}>{k}</span>
    <span className="num" style={{ color: A.ink, fontWeight: 700, fontFamily: mono ? '"JetBrains Mono", ui-monospace, monospace' : 'inherit' }}>{v}</span>
  </div>
);

window.AdminDownloads = AdminDownloads;
