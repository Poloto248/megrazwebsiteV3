// admin-pages.jsx — content editors for static marketing pages
// AdminPageHome  — Hero + Features grid + Sections toggle
// AdminPageAbout — story / team / values
// AdminPageContact — contact info, channels, map

// Shared section header used by long-form editors
const SectionHead = ({ title, hint, right }) => (
  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12, marginBottom: 12 }}>
    <div>
      <div style={{ fontSize: 14, fontWeight: 800, color: A.ink, letterSpacing:'-0.01em' }}>{title}</div>
      {hint && <div style={{ fontSize: 11.5, color: A.muted, marginTop: 2 }}>{hint}</div>}
    </div>
    {right}
  </div>
);

// ---------------------------------------------------------------------
// HOME PAGE EDITOR
// ---------------------------------------------------------------------
const AdminPageHome = () => {
  const { isMobile, isTablet } = window.useAdminViewport();
  const [tab, setTab] = React.useState('hero');
  const [hero, setHero] = React.useState(SEED.hero);
  const [features, setFeatures] = React.useState(SEED.features || []);
  const [sections, setSections] = React.useState(SEED.sections || {
    hero: true, features: true, toolsGrid: true, screenshots: true, testimonials: true, pricing: true, downloads: true, blogTeaser: true, footer: true,
  });
  const [seoTitle, setSeoTitle] = React.useState(SEED.seo?.title || 'مگراز — نرم‌افزار مدیریت خیاطی');
  const [seoDesc, setSeoDesc] = React.useState(SEED.seo?.description || 'مگراز همه‌چیز کارگاه خیاطی شما را در یک‌جا جمع می‌کند: مشتری‌ها، سفارش‌ها، حسابداری و وب‌سایت اختصاصی.');
  const [seoKeys, setSeoKeys] = React.useState(SEED.seo?.keywords || 'خیاطی, مدیریت خیاطی, دفتر اندازه, پارچه');

  const [editingFeature, setEditingFeature] = React.useState(null);
  const [tools, setTools] = React.useState(SEED.tools || []);
  const [toolsTitle, setToolsTitle] = React.useState(SEED.tools_section?.title || '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.');
  const [toolsSubtitle, setToolsSubtitle] = React.useState(SEED.tools_section?.subtitle || 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.');
  const [editingTool, setEditingTool] = React.useState(null);

  const [uploading, setUploading] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [uploadStatus, setUploadStatus] = React.useState('');
  const [uploadFile, setUploadFile] = React.useState(null);

  React.useEffect(() => {
    setUploadFile(null);
    setUploadProgress(0);
    setUploadStatus('');
    setUploading(false);
  }, [editingFeature ? editingFeature.id : null]);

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
            setEditingFeature(prev => ({
              ...prev,
              image: response.url
            }));
          } else {
            setUploadStatus('خطا در آپلود: پاسخ ناموفق سرور');
          }
        } catch (err) {
          setUploadStatus('خطا در خواندن پاسخ سرور');
        }
      } else {
        setUploadStatus('خطا در آپلود فایل. کد: ' + xhr.status);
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

  const TABS = [
    { k: 'hero',        label: 'هیرو',           icon: 'home' },
    { k: 'features',    label: 'فیچرها',         icon: 'grid' },
    { k: 'tools',       label: 'ابزارهای حرفه‌ای', icon: 'grid' },
    { k: 'sections',    label: 'بخش‌ها',         icon: 'list' },
    { k: 'seo',         label: 'سئو و متادیتا', icon: 'globe' },
  ];

  const handlePublish = () => {
    window.saveData('/api/pages/home', {
      hero,
      sections,
      seo: { title: seoTitle, description: seoDesc, keywords: seoKeys },
      features,
      tools,
      tools_section: { title: toolsTitle, subtitle: toolsSubtitle }
    }, (err) => {
      if (!err) {
        alert('تغییرات صفحه اصلی با موفقیت منتشر شد.');
        // Update local SEED structure
        window.SEED.hero = hero;
        window.SEED.sections = sections;
        window.SEED.seo = { title: seoTitle, description: seoDesc, keywords: seoKeys };
        window.SEED.features = features;
        window.SEED.tools = tools;
        window.SEED.tools_section = { title: toolsTitle, subtitle: toolsSubtitle };
      } else {
        alert('خطا در ثبت تغییرات.');
      }
    });
  };

  const handleSaveFeature = () => {
    if (!editingFeature.t || !editingFeature.d) {
      alert('عنوان فیچر و توضیح کامل الزامی هستند.');
      return;
    }
    const cleanedBullets = (editingFeature.bullets || []).filter(b => b && b.trim() !== '');
    const targetFeature = { ...editingFeature, bullets: cleanedBullets };

    if (editingFeature.isNew) {
      const newId = 'f_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
      setFeatures([...features, { ...targetFeature, id: newId, isNew: undefined }]);
    } else {
      setFeatures(features.map(x => x.id === editingFeature.id ? { ...targetFeature } : x));
    }
    setEditingFeature(null);
  };

  const handleDeleteFeature = (id) => {
    if (!confirm('آیا از حذف این فیچر اطمینان دارید؟')) return;
    setFeatures(features.filter(x => x.id !== id));
  };

  const moveFeature = (index, direction) => {
    const newFeatures = [...features];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= features.length) return;
    const temp = newFeatures[index];
    newFeatures[index] = newFeatures[targetIndex];
    newFeatures[targetIndex] = temp;
    setFeatures(newFeatures);
  };

  const handleSaveTool = () => {
    if (!editingTool.title) {
      alert('عنوان ابزار الزامی است.');
      return;
    }
    if (editingTool.isNew) {
      const newId = 't_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
      setTools([...tools, { ...editingTool, id: newId, isNew: undefined }]);
    } else {
      setTools(tools.map(x => x.id === editingTool.id ? { ...editingTool } : x));
    }
    setEditingTool(null);
  };

  const handleDeleteTool = (id) => {
    if (!confirm('آیا از حذف این ابزار اطمینان دارید؟')) return;
    setTools(tools.filter(x => x.id !== id));
  };

  const moveTool = (index, direction) => {
    const newTools = [...tools];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= tools.length) return;
    const temp = newTools[index];
    newTools[index] = newTools[targetIndex];
    newTools[targetIndex] = temp;
    setTools(newTools);
  };

  const getAdminIconName = (icon) => {
    return ({ ruler:'list', shop:'box', sms:'chat', wallet:'box', cloud:'cube', shirt:'cube' })[icon] || icon || 'cube';
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px', gap: 18, alignItems:'start' }}>
      <div>
        <Tabs tabs={TABS} value={tab} onChange={setTab} />

        {tab === 'hero' && (
          <Card padding={22}>
            <SectionHead title="بخش هیرو" hint="اولین چیزی که بازدیدکننده می‌بیند." />
            <Field label="عنوان بالایی (Eyebrow)">
              <Input value={hero.eyebrow} onChange={(v) => setHero({ ...hero, eyebrow: v })} placeholder="مثلاً: مگراز ۴٫۲" />
            </Field>
            <Field label="تیتر اصلی" required>
              <Textarea value={hero.title} onChange={(v) => setHero({ ...hero, title: v })} rows={2} />
            </Field>
            <Field label="توضیح زیر تیتر">
              <Textarea value={hero.subtitle} onChange={(v) => setHero({ ...hero, subtitle: v })} rows={3} />
            </Field>
            <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12 }}>
              <Field label="متن دکمهٔ اصلی">
                <Input value={hero.ctaPrimary} onChange={(v) => setHero({ ...hero, ctaPrimary: v })} />
              </Field>
              <Field label="متن دکمهٔ ثانویه">
                <Input value={hero.ctaSecondary} onChange={(v) => setHero({ ...hero, ctaSecondary: v })} />
              </Field>
            </div>
            <Field label="تصویر یا اسکرین‌شات هیرو">
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12 }}>
                <PHImage height={140} label="hero-desktop.png · 1920×1080" />
                <PHImage height={140} label="hero-mobile.png · 1080×2340" />
              </div>
              <div style={{ marginTop: 10, display:'flex', gap: 8 }}>
                <Btn kind="outline" icon="upload">آپلود تصویر</Btn>
                <Btn kind="ghost" icon="image">انتخاب از کتابخانه</Btn>
              </div>
            </Field>
          </Card>
        )}

        {tab === 'features' && (
          <Card padding={6}>
            <div style={{ padding: '16px 16px 8px' }}>
              <SectionHead
                title="فهرست فیچرها"
                hint="برای جابه‌جایی فیچرها، از دکمه‌های فلش ترتیب در سمت چپ استفاده کنید."
                right={<Btn kind="primary" size="sm" icon="plus" onClick={() => setEditingFeature({ isNew: true, icon: 'ruler', tag: '', t: '', d: '', color: '#FFE8DC', bullets: [''], on: true })}>فیچر جدید</Btn>}
              />
            </div>
            <div>
              {features.map((f, i) => (
                <div key={f.id} style={{
                  display:'flex', alignItems:'center', gap: 14,
                  padding: '14px 16px',
                  borderTop: `1px solid ${A.line2}`,
                }}>
                  {/* Up/Down buttons for ordering */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                    <button disabled={i === 0} onClick={() => moveFeature(i, -1)} style={{ background: 'none', border: 'none', cursor: i === 0 ? 'not-allowed' : 'pointer', color: i === 0 ? A.faint : A.body, padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="انتقال به بالا">
                      <AI n="chev-d" size={12} style={{ transform: 'rotate(180deg)' }} />
                    </button>
                    <button disabled={i === features.length - 1} onClick={() => moveFeature(i, 1)} style={{ background: 'none', border: 'none', cursor: i === features.length - 1 ? 'not-allowed' : 'pointer', color: i === features.length - 1 ? A.faint : A.body, padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="انتقال به پایین">
                      <AI n="chev-d" size={12} />
                    </button>
                  </div>

                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: A.blueSft, color: A.blue, flexShrink: 0,
                    display:'flex', alignItems:'center', justifyContent:'center',
                  }}>
                    <AI n={getAdminIconName(f.icon)} size={20} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 800, color: A.ink, letterSpacing:'-0.01em' }}>{f.t || 'بدون عنوان'}</span>
                      {f.tag && <span style={{ fontSize: 10.5, fontWeight: 700, padding: '1px 6px', borderRadius: 4, background: f.color || A.bg, color: A.ink2 }}>{f.tag}</span>}
                    </div>
                    <div style={{ fontSize: 11.5, color: A.muted, marginTop: 4, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{f.d}</div>
                  </div>
                  <Toggle checked={f.on} onChange={(v) => setFeatures(features.map(x => x.id === f.id ? { ...x, on: v } : x))} />
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button title="ویرایش" style={iconRowBtn()} onClick={() => setEditingFeature({ ...f })}><AI n="pen" size={14} /></button>
                    <button title="حذف" style={iconRowBtn(A.red)} onClick={() => handleDeleteFeature(f.id)}><AI n="trash" size={14} /></button>
                  </div>
                </div>
              ))}

              {features.length === 0 && (
                <div style={{ padding: '32px 16px', textAlign: 'center', color: A.muted, fontSize: 13 }}>
                  هیچ فیچری تعریف نشده است. برای ایجاد اولین فیچر دکمه «فیچر جدید» را بزنید.
                </div>
              )}
            </div>
          </Card>
        )}

        {tab === 'tools' && (
          <Card padding={22}>
            <SectionHead title="تیتر بخش ابزارها" hint="تیتر و توضیح بالای بخش ابزارها در صفحه اصلی." />
            <Field label="تیتر اصلی">
              <Input value={toolsTitle} onChange={setToolsTitle} placeholder="مثلاً: ۱۵+ ابزار حرفه‌ای، در یک پلتفرم." />
            </Field>
            <Field label="توضیح زیر تیتر">
              <Textarea value={toolsSubtitle} onChange={setToolsSubtitle} rows={2} placeholder="مثلاً: تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد." />
            </Field>
            
            <div style={{ borderTop: `1px solid ${A.line2}`, marginTop: 24, paddingTop: 16 }}>
              <SectionHead
                title="لیست ابزارهای حرفه‌ای"
                hint="برای جابه‌جایی ابزارها، از دکمه‌های فلش ترتیب در سمت چپ استفاده کنید."
                right={<Btn kind="primary" size="sm" icon="plus" onClick={() => setEditingTool({ isNew: true, icon: 'ruler', title: '', on: true })}>ابزار جدید</Btn>}
              />
            </div>

            <div style={{ border: `1px solid ${A.line2}`, borderRadius: 8, overflow: 'hidden', marginTop: 12 }}>
              {tools.map((t, i) => (
                <div key={t.id || i} style={{
                  display:'flex', alignItems:'center', gap: 14,
                  padding: '12px 16px',
                  borderTop: i > 0 ? `1px solid ${A.line2}` : 'none',
                  background: t.on ? '#fff' : '#FAFBFD'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                    <button disabled={i === 0} onClick={() => moveTool(i, -1)} style={{ background: 'none', border: 'none', cursor: i === 0 ? 'not-allowed' : 'pointer', color: i === 0 ? A.faint : A.body, padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="انتقال به بالا">
                      <AI n="chev-d" size={12} style={{ transform: 'rotate(180deg)' }} />
                    </button>
                    <button disabled={i === tools.length - 1} onClick={() => moveTool(i, 1)} style={{ background: 'none', border: 'none', cursor: i === tools.length - 1 ? 'not-allowed' : 'pointer', color: i === tools.length - 1 ? A.faint : A.body, padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="انتقال به پایین">
                      <AI n="chev-d" size={12} />
                    </button>
                  </div>

                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: A.blueSft, color: A.blue, flexShrink: 0,
                    display:'flex', alignItems:'center', justifyContent:'center',
                  }}>
                    <AI n={getAdminIconName(t.icon)} size={18} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 700, color: t.on ? A.ink : A.muted }}>{t.title || 'بدون عنوان'}</span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Toggle checked={t.on} onChange={(val) => setTools(tools.map(x => x.id === t.id ? { ...x, on: val } : x))} />
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button title="ویرایش" style={iconRowBtn()} onClick={() => setEditingTool({ ...t })}><AI n="pen" size={14} /></button>
                      <button title="حذف" style={iconRowBtn(A.red)} onClick={() => handleDeleteTool(t.id)}><AI n="trash" size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}

              {tools.length === 0 && (
                <div style={{ padding: '32px 16px', textAlign: 'center', color: A.muted, fontSize: 13 }}>
                  هیچ ابزاری تعریف نشده است. برای ایجاد اولین ابزار دکمه «ابزار جدید» را بزنید.
                </div>
              )}
            </div>
          </Card>
        )}

        {tab === 'sections' && (
          <Card padding={6}>
            <div style={{ padding: '16px 16px 8px' }}>
              <SectionHead title="نمایش بخش‌های صفحهٔ اصلی" hint="هر بخش را روشن یا خاموش کنید — تغییرات بعد از انتشار اعمال می‌شوند." />
            </div>
            {[
              { k: 'hero',        label: 'بخش هیرو',                 ic: 'home' },
              { k: 'features',    label: 'گرید فیچرها',              ic: 'grid' },
              { k: 'toolsGrid',   label: 'بخش ۱۵+ ابزار حرفه‌ای',    ic: 'grid' },
              { k: 'screenshots', label: 'اسکرین‌شات‌های اپ',         ic: 'image' },
              { k: 'testimonials',label: 'نقل‌قول‌های مشتری',          ic: 'chat' },
              { k: 'pricing',     label: 'جدول قیمت‌ها',              ic: 'tag' },
              { k: 'downloads',   label: 'نوار دانلود',               ic: 'download' },
              { k: 'blogTeaser',  label: 'تیزر مقاله‌های بلاگ',        ic: 'page' },
              { k: 'footer',      label: 'فوتر',                     ic: 'box' },
            ].map((s, i, arr) => (
              <div key={s.k} style={{
                display:'flex', alignItems:'center', gap: 14, padding: '14px 16px',
                borderTop: `1px solid ${A.line2}`,
              }}>
                <AI n="drag" color={A.faint} size={18} />
                <div style={{ width: 34, height: 34, borderRadius: 9, background: A.bg, display:'flex', alignItems:'center', justifyContent:'center', color: A.body }}>
                  <AI n={s.ic} size={18} />
                </div>
                <div style={{ flex: 1, fontSize: 13.5, fontWeight: 700, color: A.ink }}>{s.label}</div>
                <Toggle checked={sections[s.k]} onChange={(v) => setSections({ ...sections, [s.k]: v })} />
              </div>
            ))}
          </Card>
        )}

        {tab === 'seo' && (
          <Card padding={22}>
            <SectionHead title="سئو و اشتراک‌گذاری" hint="این اطلاعات در نتایج گوگل و کارت‌های شبکه‌های اجتماعی نمایش داده می‌شود." />
            <Field label="عنوان مرورگر (Title)" hint="حداکثر ۶۰ کاراکتر">
              <Input value={seoTitle} onChange={setSeoTitle} />
            </Field>
            <Field label="توضیح متا (Meta Description)" hint="حداکثر ۱۶۰ کاراکتر">
              <Textarea rows={3} value={seoDesc} onChange={setSeoDesc} />
            </Field>
            <Field label="کلیدواژه‌ها" hint="با ویرگول جدا کنید">
              <Input value={seoKeys} onChange={setSeoKeys} />
            </Field>
            <Field label="تصویر اشتراک‌گذاری (OG Image)" hint="ابعاد پیشنهادی: 1200×630">
              <PHImage height={140} label="og-image.png · 1200×630" />
            </Field>
            <Field label="URL یکتا (Canonical)">
              <Input value="https://megraz.com/" dir="ltr" monospace />
            </Field>
            <Field label="ایندکس در موتورهای جستجو">
              <Toggle checked={true} label="اجازهٔ ایندکس" hint="غیرفعال شود اگر صفحه پیش‌نمایش خصوصی است." />
            </Field>
          </Card>
        )}
      </div>

      {/* Side rail — preview + publish */}
      <SidePreview onPublish={handlePublish} />

      {/* Editing Tool Dialog Modal */}
      {editingTool && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(11,16,32,.55)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 24,
        }}>
          <Card style={{ width: '100%', maxWidth: 420, maxHeight: '90vh', display: 'flex', flexDirection: 'column' }} padding={0}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding: '16px 20px', borderBottom: `1px solid ${A.line2}` }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: A.ink }}>
                {editingTool.isNew ? 'افزودن ابزار جدید' : 'ویرایش ابزار'}
              </span>
              <button onClick={() => setEditingTool(null)} style={{ border:'none', background:'none', cursor:'pointer', fontSize: 16, color: A.muted }}>✕</button>
            </div>

            <div style={{ padding: 20, overflowY: 'auto', display:'flex', flexDirection:'column', gap: 14, flex: 1 }}>
              <Field label="آیکون">
                <Select
                  value={editingTool.icon || 'ruler'}
                  options={[
                    { value: 'ruler', label: '📏 اندازه‌گیری (Ruler)' },
                    { value: 'shirt', label: '👕 لباس / تولید (Shirt)' },
                    { value: 'wallet', label: '💼 حسابداری (Wallet)' },
                    { value: 'shop', label: '🏪 فروشگاه (Shop)' },
                    { value: 'cloud', label: '☁️ ابری (Cloud)' },
                    { value: 'sms', label: '💬 پیامک (SMS)' },
                    { value: 'archive', label: '📦 بایگانی (Archive)' },
                    { value: 'tag', label: '🏷️ برچسب (Tag)' },
                    { value: 'barcode', label: '█ بارکد (Barcode)' },
                    { value: 'history', label: '🕒 تاریخچه (History)' },
                    { value: 'track', label: '🔄 رهگیری (Track)' },
                    { value: 'report', label: '📊 گزارش (Report)' },
                    { value: 'calendar', label: '📅 تقویم (Calendar)' },
                    { value: 'users', label: '👥 کاربران (Users)' },
                    { value: 'camera', label: '📷 دوربین (Camera)' },
                    { value: 'invoice', label: '🧾 فاکتور (Invoice)' },
                    { value: 'handshake', label: '🤝 همکاری (Handshake)' },
                    { value: 'design', label: '🎨 طراحی (Design)' },
                    { value: 'spark', label: '✨ ستاره (Spark)' },
                    { value: 'phone', label: '📞 تلفن (Phone)' }
                  ]}
                  onChange={(val) => setEditingTool({ ...editingTool, icon: val })}
                />
              </Field>

              <Field label="عنوان ابزار" required>
                <Input value={editingTool.title || ''} onChange={(val) => setEditingTool({ ...editingTool, title: val })} placeholder="مثال: دفتر ثبت اندازه‌ها" />
              </Field>

              <Field label="وضعیت فعال">
                <div style={{ paddingTop: 8 }}>
                  <Toggle checked={editingTool.on} onChange={(val) => setEditingTool({ ...editingTool, on: val })} label="نمایش در سایت" />
                </div>
              </Field>
            </div>

            <div style={{ display:'flex', justifyContent:'flex-end', gap: 10, padding: '16px 20px', borderTop: `1px solid ${A.line2}`, background: A.bg }}>
              <Btn kind="ghost" onClick={() => setEditingTool(null)}>انصراف</Btn>
              <Btn kind="primary" onClick={handleSaveTool}>ذخیره تغییرات</Btn>
            </div>
          </Card>
        </div>
      )}

      {/* Editing Dialog Modal */}
      {editingFeature && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(11,16,32,.55)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 24,
        }}>
          <Card style={{ width: '100%', maxWidth: 520, maxHeight: '90vh', display: 'flex', flexDirection: 'column' }} padding={0}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding: '16px 20px', borderBottom: `1px solid ${A.line2}` }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: A.ink }}>
                {editingFeature.isNew ? 'افزودن فیچر جدید' : 'ویرایش فیچر'}
              </span>
              <button onClick={() => setEditingFeature(null)} style={{ border:'none', background:'none', cursor:'pointer', fontSize: 16, color: A.muted }}>✕</button>
            </div>

            <div style={{ padding: 20, overflowY: 'auto', display:'flex', flexDirection:'column', gap: 14, flex: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Field label="آیکون">
                  <Select
                    value={editingFeature.icon || 'ruler'}
                    options={[
                      { value: 'ruler', label: '📏 اندازه‌گیری (Ruler)' },
                      { value: 'shirt', label: '👕 لباس / تولید (Shirt)' },
                      { value: 'wallet', label: '💼 حسابداری (Wallet)' },
                      { value: 'shop', label: '🏪 فروشگاه (Shop)' },
                      { value: 'cloud', label: '☁️ ابری (Cloud)' },
                      { value: 'sms', label: '💬 پیامک (SMS)' },
                      { value: 'archive', label: '📦 بایگانی (Archive)' },
                      { value: 'tag', label: '🏷️ برچسب (Tag)' },
                      { value: 'barcode', label: '█ بارکد (Barcode)' },
                      { value: 'history', label: '🕒 تاریخچه (History)' },
                      { value: 'track', label: '🔄 رهگیری (Track)' },
                      { value: 'report', label: '📊 گزارش (Report)' },
                      { value: 'calendar', label: '📅 تقویم (Calendar)' },
                      { value: 'users', label: '👥 کاربران (Users)' },
                      { value: 'camera', label: '📷 دوربین (Camera)' },
                      { value: 'invoice', label: '🧾 فاکتور (Invoice)' },
                      { value: 'handshake', label: '🤝 همکاری (Handshake)' },
                      { value: 'design', label: '🎨 طراحی (Design)' },
                      { value: 'spark', label: '✨ ستاره (Spark)' },
                      { value: 'phone', label: '📞 تلفن (Phone)' }
                    ]}
                    onChange={(val) => setEditingFeature({ ...editingFeature, icon: val })}
                  />
                </Field>
                <Field label="رنگ پس‌زمینه ماک‌آپ">
                  <Select
                    value={editingFeature.color || '#FFE8DC'}
                    options={[
                      { value: '#FFE8DC', label: '🍊 نارنجی ملایم' },
                      { value: '#DCE9FF', label: '💧 آبی ملایم' },
                      { value: '#FFF1C2', label: '🍋 زرد ملایم' },
                      { value: '#DDF3E0', label: '🍏 سبز ملایم' },
                      { value: '#F0E1FF', label: '🍇 بنفش ملایم' },
                      { value: '#FFE0E8', label: '🌸 صورتی ملایم' },
                      { value: '#F0F2F5', label: '⚙️ خاکستری ملایم' }
                    ]}
                    onChange={(val) => setEditingFeature({ ...editingFeature, color: val })}
                  />
                </Field>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Field label="تگ فیچر">
                  <Input value={editingFeature.tag || ''} onChange={(val) => setEditingFeature({ ...editingFeature, tag: val })} placeholder="مثال: حسابداری" />
                </Field>
                <Field label="وضعیت فعال">
                  <div style={{ paddingTop: 8 }}>
                    <Toggle checked={editingFeature.on} onChange={(val) => setEditingFeature({ ...editingFeature, on: val })} label="نمایش در سایت" />
                  </div>
                </Field>
              </div>

              <Field label="تیتر فیچر" required>
                <Input value={editingFeature.t || ''} onChange={(val) => setEditingFeature({ ...editingFeature, t: val })} placeholder="مثال: گزارش مالی بدون نیاز به دانش حسابداری." />
              </Field>

              <Field label="توضیح کامل" required>
                <Textarea value={editingFeature.d || ''} onChange={(val) => setEditingFeature({ ...editingFeature, d: val })} rows={3} placeholder="توضیحاتی درباره ویژگی و فواید آن بنویسید..." />
              </Field>

              <Field label="آپلود تصویر اختصاصی (بجای شبیه‌ساز موبایل)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <input
                    type="file"
                    id="feature-file-uploader"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                    accept="image/*"
                  />
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Btn
                      kind="outline"
                      size="sm"
                      icon="upload"
                      disabled={uploading}
                      onClick={() => document.getElementById('feature-file-uploader').click()}
                    >
                      {uploading ? 'در حال آپلود...' : 'انتخاب تصویر...'}
                    </Btn>
                    {editingFeature.image && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <img 
                          src={editingFeature.image} 
                          alt="preview" 
                          style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover', border: `1px solid ${A.line}` }} 
                        />
                        <button
                          onClick={() => setEditingFeature({ ...editingFeature, image: '' })}
                          style={{ border: 'none', background: 'none', color: A.red, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}
                        >
                          حذف تصویر
                        </button>
                      </div>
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

              <Field label="نکات کلیدی (بولت‌ها)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 8 }}>
                  {(editingFeature.bullets || []).map((bullet, bulletIdx) => (
                    <div key={bulletIdx} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <div style={{ flex: 1 }}>
                        <Input value={bullet} onChange={(val) => {
                          const newBullets = [...editingFeature.bullets];
                          newBullets[bulletIdx] = val;
                          setEditingFeature({ ...editingFeature, bullets: newBullets });
                        }} placeholder={`نکته ${bulletIdx + 1}`} />
                      </div>
                      <button
                        onClick={() => {
                          const newBullets = editingFeature.bullets.filter((_, idx) => idx !== bulletIdx);
                          setEditingFeature({ ...editingFeature, bullets: newBullets });
                        }}
                        style={{ border: 'none', background: 'none', color: A.red, cursor: 'pointer', padding: 4 }}
                        title="حذف نکته"
                      >
                        <AI n="trash" size={16} />
                      </button>
                    </div>
                  ))}
                </div>
                <Btn
                  kind="outline"
                  size="sm"
                  icon="plus"
                  onClick={() => setEditingFeature({ ...editingFeature, bullets: [...(editingFeature.bullets || []), ''] })}
                >
                  افزودن نکته جدید
                </Btn>
              </Field>
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', padding: '16px 20px', borderTop: `1px solid ${A.line2}`, background: A.bg }}>
              <Btn kind="outline" onClick={() => setEditingFeature(null)}>انصراف</Btn>
              <Btn kind="primary" onClick={handleSaveFeature}>تایید و ثبت</Btn>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------
// ABOUT PAGE EDITOR
// ---------------------------------------------------------------------
const AdminPageAbout = () => {
  const { isMobile, isTablet } = window.useAdminViewport();
  const aboutData = SEED.page_about || {};
  const [heroTitle, setHeroTitle] = React.useState(aboutData.heroTitle || 'ما برای خیاط‌ها ساخته شدیم');
  const [heroDesc, setHeroDesc] = React.useState(aboutData.heroDesc || 'داستان مگراز از کارگاه‌های خیاطی کوچک شروع شد و امروز در ۱۴ شهر کشور استفاده می‌شود.');
  const [story, setStory] = React.useState(aboutData.story || 'مگراز در سال ۱۴۰۰ با هدف ساده‌سازی روند کاری کارگاه‌های خیاطی متولد شد. تیم ما متشکل از طراحان، توسعه‌دهندگان و خیاطان حرفه‌ای است که سال‌ها در این صنعت فعالیت کرده‌اند.');
  const [team, setTeam] = React.useState(aboutData.team || [
    { id: 't1', name: 'علی محمدی', role: 'هم‌بنیان‌گذار و مدیرعامل', bio: 'با ۱۲ سال تجربه در توسعهٔ نرم‌افزار B2B' },
    { id: 't2', name: 'سحر کریمی', role: 'هم‌بنیان‌گذار و سرپرست محصول', bio: 'طراح محصول؛ پیش از مگراز در دو استارت‌آپ پوشاک کار کرده.' },
    { id: 't3', name: 'حسین قاسمی', role: 'سرپرست تیم پشتیبانی', bio: 'سال‌ها صاحب کارگاه خیاطی در مشهد بوده.' },
    { id: 't4', name: 'مریم احمدی', role: 'نویسندهٔ ارشد محتوا', bio: 'تخصص در آموزش‌های گام‌به‌گام نرم‌افزاری' },
  ]);
  const [values, setValues] = React.useState(aboutData.values || [
    { id: 'v1', t: 'سادگی', d: 'پیچیدگی را پشت پرده نگه می‌داریم.' },
    { id: 'v2', t: 'احترام به وقت کاربر', d: 'هر کلیک باید ارزش داشته باشد.' },
    { id: 'v3', t: 'پشتیبانی واقعی', d: 'تیکت‌های شما کمتر از ۱ ساعت پاسخ داده می‌شود.' },
  ]);

  const [editingMember, setEditingMember] = React.useState(null);
  const [editingValue, setEditingValue] = React.useState(null);

  const handleSaveMember = () => {
    if (!editingMember.name || !editingMember.role) {
      alert('نام و نقش عضو تیم الزامی هستند.');
      return;
    }
    if (editingMember.isNew) {
      const newId = 't_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
      setTeam([...team, { id: newId, name: editingMember.name, role: editingMember.role, bio: editingMember.bio || '' }]);
    } else {
      setTeam(team.map(x => x.id === editingMember.id ? { ...editingMember } : x));
    }
    setEditingMember(null);
  };

  const handleDeleteMember = (id) => {
    if (!confirm('آیا از حذف این عضو تیم اطمینان دارید؟')) return;
    setTeam(team.filter(x => x.id !== id));
  };

  const handleSaveValue = () => {
    if (!editingValue.t || !editingValue.d) {
      alert('عنوان و توضیح ارزش الزامی هستند.');
      return;
    }
    if (editingValue.isNew) {
      const newId = 'v_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
      setValues([...values, { id: newId, t: editingValue.t, d: editingValue.d }]);
    } else {
      setValues(values.map(x => x.id === editingValue.id ? { ...editingValue } : x));
    }
    setEditingValue(null);
  };

  const handleDeleteValue = (id) => {
    if (!confirm('آیا از حذف این ارزش اطمینان دارید؟')) return;
    setValues(values.filter(x => x.id !== id));
  };

  const handlePublish = () => {
    window.saveData('/api/pages/about', {
      heroTitle, heroDesc, story, team, values
    }, (err) => {
      if (!err) {
        alert('تغییرات درباره ما با موفقیت منتشر شد.');
        window.SEED.page_about = { heroTitle, heroDesc, story, team, values };
      } else {
        alert('خطا در ثبت تغییرات.');
      }
    });
  };

  return (
    <div style={{ display:'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px', gap: 18, alignItems: 'start' }}>
      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        <Card header="هیرو صفحه">
          <Field label="تیتر اصلی" required>
            <Input value={heroTitle} onChange={setHeroTitle} />
          </Field>
          <Field label="توضیح کوتاه">
            <Textarea rows={2} value={heroDesc} onChange={setHeroDesc} />
          </Field>
          <Field label="تصویر بنر">
            <PHImage height={120} label="about-banner.jpg" />
          </Field>
        </Card>

        <Card header="داستان ما">
          <Field label="متن داستان" hint="در پشتیبانی از ساده‌نویسی و پاراگراف‌های کوتاه.">
            <Textarea rows={7} value={story} onChange={setStory} />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 12 }}>
            <NumberStat label="کارگاه فعال" value="۲٬۸۴۰" />
            <NumberStat label="شهر تحت پوشش" value="۱۴" />
            <NumberStat label="سال فعالیت" value="۴" />
          </div>
        </Card>

        <Card
          header="اعضای تیم"
          headerExtra={<Btn size="sm" kind="primary" icon="plus" onClick={() => setEditingMember({ isNew: true, name: '', role: '', bio: '' })}>عضو جدید</Btn>}
          padding={0}
        >
          <div>
            {team.map((m, i) => (
              <div key={m.id} style={{
                display:'flex', alignItems:'center', gap: 14, padding: '14px 20px',
                borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`,
              }}>
                <AI n="drag" color={A.faint} size={18} />
                <Avatar name={m.name} size={42} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 800, color: A.ink }}>{m.name}</div>
                  <div style={{ fontSize: 11.5, color: A.blue, fontWeight: 700, marginTop: 1 }}>{m.role}</div>
                  <div style={{ fontSize: 11.5, color: A.muted, marginTop: 2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{m.bio}</div>
                </div>
                <button title="ویرایش" style={iconRowBtn()} onClick={() => setEditingMember({ ...m })}><AI n="pen" size={16} /></button>
                <button title="حذف" style={iconRowBtn(A.red)} onClick={() => handleDeleteMember(m.id)}><AI n="trash" size={16} /></button>
              </div>
            ))}
          </div>
        </Card>

        <Card header="ارزش‌های ما" headerExtra={<Btn size="sm" icon="plus" kind="outline" onClick={() => setEditingValue({ isNew: true, t: '', d: '' })}>ارزش جدید</Btn>}>
          <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 12 }}>
            {values.map(v => (
              <div key={v.id} style={{ padding: 14, borderRadius: 12, background: A.bg, border: `1px solid ${A.line}`, position: 'relative' }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: A.ink, marginBottom: 4, paddingLeft: 50 }}>{v.t}</div>
                <div style={{ fontSize: 12, color: A.body, lineHeight: 1.7 }}>{v.d}</div>
                <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: 4 }}>
                  <button title="ویرایش" style={{ ...iconRowBtn(), width: 22, height: 22, borderRadius: 5 }} onClick={() => setEditingValue({ ...v })}><AI n="pen" size={11} /></button>
                  <button title="حذف" style={{ ...iconRowBtn(A.red), width: 22, height: 22, borderRadius: 5 }} onClick={() => handleDeleteValue(v.id)}><AI n="trash" size={11} /></button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <SidePreview onPublish={handlePublish} />

      {/* Editing Member Modal */}
      {editingMember && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(11,16,32,.55)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 24,
        }}>
          <Card style={{ width: '100%', maxWidth: 450 }} padding={20}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 18 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: A.ink }}>
                {editingMember.isNew ? 'افزودن عضو جدید به تیم' : 'ویرایش اطلاعات عضو تیم'}
              </span>
              <button onClick={() => setEditingMember(null)} style={{ border:'none', background:'none', cursor:'pointer', fontSize: 16, color: A.muted }}>✕</button>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
              <Field label="نام و نام خانوادگی">
                <Input value={editingMember.name || ''} onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })} placeholder="مثال: علی محمدی" />
              </Field>

              <Field label="سمت / نقش">
                <Input value={editingMember.role || ''} onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })} placeholder="مثال: هم‌بنیان‌گذار و مدیرعامل" />
              </Field>

              <Field label="بیوگرافی کوتاه / توضیحات">
                <Textarea rows={3} value={editingMember.bio || ''} onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })} placeholder="مثال: با ۱۲ سال تجربه در توسعهٔ نرم‌افزار B2B" />
              </Field>

              <div style={{ display:'flex', gap: 10, justifyContent:'flex-end', marginTop: 8 }}>
                <Btn kind="outline" onClick={() => setEditingMember(null)}>انصراف</Btn>
                <Btn onClick={handleSaveMember}>تایید و اعمال</Btn>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Editing Value Modal */}
      {editingValue && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(11,16,32,.55)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 24,
        }}>
          <Card style={{ width: '100%', maxWidth: 450 }} padding={20}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 18 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: A.ink }}>
                {editingValue.isNew ? 'افزودن ارزش جدید' : 'ویرایش ارزش'}
              </span>
              <button onClick={() => setEditingValue(null)} style={{ border:'none', background:'none', cursor:'pointer', fontSize: 16, color: A.muted }}>✕</button>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
              <Field label="عنوان ارزش">
                <Input value={editingValue.t || ''} onChange={(e) => setEditingValue({ ...editingValue, t: e.target.value })} placeholder="مثال: سادگی پیش از همه" />
              </Field>

              <Field label="توضیح کوتاه">
                <Textarea rows={3} value={editingValue.d || ''} onChange={(e) => setEditingValue({ ...editingValue, d: e.target.value })} placeholder="مثال: پیچیدگی را پشت پرده نگه می‌داریم." />
              </Field>

              <div style={{ display:'flex', gap: 10, justifyContent:'flex-end', marginTop: 8 }}>
                <Btn kind="outline" onClick={() => setEditingValue(null)}>انصراف</Btn>
                <Btn onClick={handleSaveValue}>تایید و اعمال</Btn>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

const NumberStat = ({ label, value }) => (
  <div style={{ padding: 14, borderRadius: 12, background: A.blueTnt, border: `1px solid ${A.line}` }}>
    <div className="num" style={{ fontSize: 22, fontWeight: 800, color: A.blue, letterSpacing:'-0.02em' }}>{value}</div>
    <div style={{ fontSize: 12, color: A.body, marginTop: 4, fontWeight: 600 }}>{label}</div>
  </div>
);

// ---------------------------------------------------------------------
// CONTACT PAGE EDITOR
// ---------------------------------------------------------------------
const AdminPageContact = () => {
  const { isMobile, isTablet } = window.useAdminViewport();
  const contactData = SEED.contact || {};
  const [supportEmail, setSupportEmail] = React.useState(contactData.email || "support@megraz.com");
  const [salesEmail, setSalesEmail] = React.useState(contactData.salesEmail || "sales@megraz.com");
  const [phone, setPhone] = React.useState(contactData.phone || "۰۲۱ ۲۸۴۲ ۸۴۴۸");
  const [hours, setHours] = React.useState(contactData.hours || "شنبه تا چهارشنبه · ۹ تا ۱۸");
  const [address, setAddress] = React.useState(contactData.address || "تهران، خیابان ولیعصر، نرسیده به میدان ونک، پلاک ۲۱۴۰، طبقه ۴");
  const [coordinates, setCoordinates] = React.useState(contactData.coordinates || "35.7575, 51.4097");

  // Default channels if not found in db
  const defaultChannels = [
    { key: 'phone', ic: 'phone', label: 'تلفن گویا', val: '۰۲۱ ۲۸۴۲ ۸۴۴۸', on: true },
    { key: 'mail',  ic: 'mail',  label: 'ایمیل پشتیبانی', val: 'support@megraz.com', on: true },
    { key: 'telegram', ic: 'chat',  label: 'تلگرام',    val: '@megraz_support', on: true },
    { key: 'instagram', ic: 'chat',  label: 'اینستاگرام', val: 'megraz_official', on: true },
    { key: 'whatsapp', ic: 'chat',  label: 'واتساپ',    val: '+98 21 2842 8448', on: true },
    { key: 'youtube', ic: 'video',  label: 'یوتیوب',    val: 'megraz_channel', on: true },
    { key: 'eitaa',  ic: 'send',  label: 'ایتا',      val: '@megraz', on: false },
    { key: 'bale',   ic: 'send',  label: 'بله',       val: '@megraz', on: false },
  ];
  const [channels, setChannels] = React.useState(contactData.channels || defaultChannels);

  const handleChannelValChange = (key, val) => {
    setChannels(prev => prev.map(c => c.key === key ? { ...c, val } : c));
  };

  const handleChannelToggle = (key, on) => {
    setChannels(prev => prev.map(c => c.key === key ? { ...c, on } : c));
  };

  const handlePublish = () => {
    window.saveData('/api/pages/contact', {
      phone, email: supportEmail, salesEmail, hours, address, coordinates, channels
    }, (err) => {
      if (!err) {
        alert('تغییرات تماس با ما با موفقیت منتشر شد.');
        window.SEED.contact = {
          phone, email: supportEmail, salesEmail, hours, address, coordinates, channels
        };
      } else {
        alert('خطا در ثبت تغییرات.');
      }
    });
  };

  return (
    <div style={{ display:'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px', gap: 18, alignItems:'start' }}>
      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        <Card header="اطلاعات اصلی تماس">
          <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12 }}>
            <Field label="ایمیل پشتیبانی" required>
              <Input value={supportEmail} onChange={setSupportEmail} dir="ltr" monospace />
            </Field>
            <Field label="ایمیل فروش">
              <Input value={salesEmail} onChange={setSalesEmail} dir="ltr" monospace />
            </Field>
            <Field label="تلفن پشتیبانی">
              <Input value={phone} onChange={setPhone} dir="rtl" />
            </Field>
            <Field label="ساعات کاری">
              <Input value={hours} onChange={setHours} />
            </Field>
          </div>
          <Field label="آدرس دفتر">
            <Textarea rows={2} value={address} onChange={setAddress} />
          </Field>
          <Field label="مختصات نقشه (lat, lng)">
            <Input value={coordinates} onChange={setCoordinates} dir="ltr" monospace />
          </Field>
        </Card>

        <Card header="کانال‌های ارتباطی (شبکه‌های اجتماعی و تماس)" padding={6}>
          {channels.map((c, i) => (
            <div key={c.key} style={{
              display:'flex', alignItems:'center', gap: 14, padding:'14px 16px',
              borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`,
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: A.blueSft, color: A.blue, display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
                <AI n={c.ic} size={18} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: A.ink, marginBottom: 4 }}>{c.label}</div>
                <Input value={c.val} onChange={(newVal) => handleChannelValChange(c.key, newVal)} dir="ltr" monospace />
              </div>
              <div style={{ flexShrink: 0 }}>
                <Toggle checked={c.on} onChange={(newOn) => handleChannelToggle(c.key, newOn)} label="فعال" />
              </div>
            </div>
          ))}
        </Card>

        <Card header="فرم تماس">
          <Field label="عنوان بالای فرم">
            <Input value="با ما در ارتباط باشید" />
          </Field>
          <Field label="توضیح کوتاه">
            <Textarea rows={2} value="هر پیامی برسد، در کمتر از ۱ ساعت کاری بررسی می‌کنیم." />
          </Field>
          <Field label="ایمیل دریافت پیام‌ها" hint="پیام‌های ثبت‌شده در این آدرس نسخه‌برداری می‌شود.">
            <Input value="inbox@megraz.com" dir="ltr" monospace />
          </Field>
          <Field label="پاسخ خودکار">
            <Toggle checked={true} label="ارسال ایمیل اتوماتیک" hint="«پیام شما دریافت شد و در صف بررسی است.»" />
          </Field>
          <Field label="گزینه‌های موضوع پیام" hint="هر مورد را در یک خط بنویسید.">
            <Textarea rows={4} value={'پشتیبانی\nسوال فنی\nمشاوره خرید\nگزارش باگ\nهمکاری'} />
          </Field>
        </Card>
      </div>
      <SidePreview onPublish={handlePublish} />
    </div>
  );
};

// ---------------------------------------------------------------------
// FOOTER EDITOR
// ---------------------------------------------------------------------
const AdminPageFooter = () => {
  const { isMobile, isTablet } = window.useAdminViewport();
  const footerData = SEED.footer_settings || {};
  const [description, setDescription] = React.useState(footerData.description || "نرم‌افزار جامع مدیریت کارگاه‌های خیاطی. از اندازه‌گیری تا تحویل، با شما در هر مرحله.");
  const [demoText, setDemoText] = React.useState(footerData.demo_btn?.text || "درخواست دموی رایگان");
  const [demoLink, setDemoLink] = React.useState(footerData.demo_btn?.link || "/contact");
  const [demoNewTab, setDemoNewTab] = React.useState(footerData.demo_btn?.new_tab || false);
  const [demoShow, setDemoShow] = React.useState(footerData.demo_btn?.show !== false);

  const [menus, setMenus] = React.useState(footerData.menus || []);

  const handlePublish = () => {
    const updatedFooter = {
      description,
      demo_btn: {
        text: demoText,
        link: demoLink,
        new_tab: demoNewTab,
        show: demoShow
      },
      menus
    };
    window.saveData('/api/settings/footer', { footer_settings: updatedFooter }, (err) => {
      if (!err) {
        alert('تغییرات فوتر با موفقیت منتشر شد.');
        window.SEED.footer_settings = updatedFooter;
      } else {
        alert('خطا در ثبت تغییرات فوتر.');
      }
    });
  };

  const handleAddColumn = () => {
    setMenus([...menus, { title: 'عنوان ستون جدید', items: [] }]);
  };

  const handleRemoveColumn = (colIndex) => {
    if (confirm('آیا از حذف این ستون و تمام منوهای آن مطمئن هستید؟')) {
      setMenus(menus.filter((_, idx) => idx !== colIndex));
    }
  };

  const handleColumnTitleChange = (colIndex, title) => {
    const next = [...menus];
    next[colIndex].title = title;
    setMenus(next);
  };

  const handleAddItem = (colIndex) => {
    const next = [...menus];
    next[colIndex].items.push({ label: 'عنوان منو', link: '#', new_tab: false });
    setMenus(next);
  };

  const handleRemoveItem = (colIndex, itemIndex) => {
    const next = [...menus];
    next[colIndex].items = next[colIndex].items.filter((_, idx) => idx !== itemIndex);
    setMenus(next);
  };

  const handleItemFieldChange = (colIndex, itemIndex, field, value) => {
    const next = [...menus];
    next[colIndex].items[itemIndex][field] = value;
    setMenus(next);
  };

  return (
    <div style={{ display:'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px', gap: 18, alignItems:'start' }}>
      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        <Card header="توضیحات و عمومی فوتر">
          <Field label="توضیحات فوتر" hint="متن کوتاهی که در ستون اول فوتر زیر لوگو نمایش داده می‌شود.">
            <Textarea rows={3} value={description} onChange={setDescription} />
          </Field>
        </Card>

        <Card header="تنظیمات دکمه درخواست دمو">
          <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <Field label="متن دکمه">
              <Input value={demoText} onChange={setDemoText} />
            </Field>
            <Field label="لینک دکمه">
              <Input value={demoLink} onChange={setDemoLink} dir="ltr" />
            </Field>
          </div>
          <div style={{ display:'flex', gap: 20, flexWrap: 'wrap' }}>
            <Toggle checked={demoShow} onChange={setDemoShow} label="نمایش دکمه در فوتر" />
            <Toggle checked={demoNewTab} onChange={setDemoNewTab} label="باز شدن در تب جدید" />
          </div>
        </Card>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: A.ink }}>ستون‌های منوی فوتر</div>
          <Btn size="sm" kind="primary" icon="plus" onClick={handleAddColumn}>افزودن ستون منو</Btn>
        </div>

        {menus.length === 0 ? (
          <Card>
            <div style={{ textAlign: 'center', padding: '40px 20px', color: A.muted }}>
              هیچ ستون منویی تعریف نشده است. برای افزودن اولین ستون دکمه بالا را بزنید.
            </div>
          </Card>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {menus.map((col, colIdx) => (
              <Card key={colIdx} padding={20} header={
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: A.muted, whiteSpace: 'nowrap' }}>ستون {colIdx + 1}:</span>
                  <input
                    value={col.title}
                    onChange={(e) => handleColumnTitleChange(colIdx, e.target.value)}
                    style={{
                      border: 'none', borderBottom: `2px dashed ${A.line}`,
                      background: 'transparent', fontSize: 14, fontWeight: 800,
                      color: A.ink, padding: '4px 8px', outline: 'none', width: 200
                    }}
                  />
                  <div style={{ flex: 1 }} />
                  <Btn size="sm" kind="outline" icon="plus" onClick={() => handleAddItem(colIdx)}>افزودن منو</Btn>
                  <button
                    onClick={() => handleRemoveColumn(colIdx)}
                    style={{
                      background: 'transparent', border: 'none', color: A.red,
                      cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 4
                    }}
                    title="حذف ستون"
                  >
                    <AI n="trash" size={16} />
                  </button>
                </div>
              }>
                {col.items.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '20px 10px', color: A.muted, fontSize: 13 }}>
                    هیچ منویی در این ستون تعریف نشده است.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {col.items.map((item, itemIdx) => (
                      <div key={itemIdx} style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : '1.5fr 2fr auto auto',
                        gap: 10, alignItems: 'center',
                        padding: '8px 12px', background: A.bg, borderRadius: 10,
                        border: `1px solid ${A.line}`
                      }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span style={{ fontSize: 11, color: A.muted }}>عنوان منو</span>
                          <input
                            value={item.label}
                            onChange={(e) => handleItemFieldChange(colIdx, itemIdx, 'label', e.target.value)}
                            style={{
                              padding: '8px 10px', borderRadius: 8, border: `1px solid ${A.line2}`,
                              fontSize: 13, background: '#fff', outline: 'none'
                            }}
                          />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span style={{ fontSize: 11, color: A.muted }}>لینک مقصد</span>
                          <input
                            value={item.link}
                            onChange={(e) => handleItemFieldChange(colIdx, itemIdx, 'link', e.target.value)}
                            dir="ltr"
                            style={{
                              padding: '8px 10px', borderRadius: 8, border: `1px solid ${A.line2}`,
                              fontSize: 13, background: '#fff', outline: 'none'
                            }}
                          />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, alignSelf: 'center', marginTop: isMobile ? 8 : 16 }}>
                          <input
                            type="checkbox"
                            id={`cb-${colIdx}-${itemIdx}`}
                            checked={item.new_tab || false}
                            onChange={(e) => handleItemFieldChange(colIdx, itemIdx, 'new_tab', e.target.checked)}
                            style={{ width: 16, height: 16 }}
                          />
                          <label htmlFor={`cb-${colIdx}-${itemIdx}`} style={{ fontSize: 12, cursor: 'pointer', fontWeight: 600, color: A.ink }}>تب جدید</label>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(colIdx, itemIdx)}
                          style={{
                            background: 'transparent', border: 'none', color: A.red,
                            cursor: 'pointer', marginTop: isMobile ? 8 : 16, display: 'flex',
                            alignItems: 'center', padding: 8
                          }}
                          title="حذف منو"
                        >
                          <AI n="trash" size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
      <SidePreview onPublish={handlePublish} />
    </div>
  );
};

// ---------------------------------------------------------------------
// Shared bits
// ---------------------------------------------------------------------
function iconRowBtn(color) {
  return {
    width: 30, height: 30, borderRadius: 8,
    background: 'transparent', border: `1px solid ${A.line}`,
    color: color || A.body, cursor:'pointer',
    display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0,
  };
}

const Tabs = ({ tabs, value, onChange }) => (
  <div style={{
    display:'flex', gap: 4, padding: 4,
    background: '#fff', borderRadius: 12, border: `1px solid ${A.line}`,
    marginBottom: 14, overflowX: 'auto',
  }}>
    {tabs.map(t => {
      const active = value === t.k;
      return (
        <button key={t.k} onClick={() => onChange(t.k)} style={{
          flex: 1, minWidth: 100,
          padding: '9px 12px', borderRadius: 9, border: 'none',
          background: active ? A.blueSft : 'transparent',
          color: active ? A.blue : A.body,
          fontSize: 13, fontWeight: 700, cursor:'pointer', fontFamily:'inherit',
          display:'flex', alignItems:'center', justifyContent:'center', gap: 8,
          whiteSpace: 'nowrap',
        }}>
          <AI n={t.icon} size={16} />
          {t.label}
        </button>
      );
    })}
  </div>
);

const SidePreview = ({ onPublish }) => (
  <div style={{ display:'flex', flexDirection:'column', gap: 14, position: 'sticky', top: 84 }}>
    <Card padding={18}>
      <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 12 }}>
        <Pill tone="amber">پیش‌نویس</Pill>
        <span style={{ fontSize: 11.5, color: A.muted, fontWeight: 600 }}>آخرین ذخیره: همین حالا</span>
      </div>
      <div style={{ fontSize: 13, color: A.body, lineHeight: 1.8, marginBottom: 14 }}>
        تغییرات شما به‌صورت خودکار ذخیره می‌شود. برای نمایش روی سایت، پس از بازبینی منتشر کنید.
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
        <Btn kind="primary" full icon="check" onClick={onPublish}>انتشار تغییرات</Btn>
        <Btn kind="outline" full icon="eye">پیش‌نمایش زنده</Btn>
        <Btn kind="ghost" full icon="ext">باز کردن صفحه روی سایت</Btn>
      </div>
    </Card>
    <Card header="تاریخچه نسخه" padding={6}>
      {[
        { v: 'پیش‌نویس فعلی', who: 'علی محمدی', ago: 'همین حالا', cur: true },
        { v: 'نسخهٔ ۱۲', who: 'سحر کریمی', ago: 'دیروز ۱۴:۲۰' },
        { v: 'نسخهٔ ۱۱', who: 'علی محمدی', ago: '۳ روز پیش' },
        { v: 'نسخهٔ ۱۰', who: 'سحر کریمی', ago: 'هفتهٔ گذشته' },
      ].map((h, i, arr) => (
        <div key={i} style={{
          display:'flex', alignItems:'center', gap: 12, padding: '11px 14px',
          borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`,
        }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: h.cur ? A.green : A.faint, flexShrink: 0,
          }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: A.ink }}>{h.v}</div>
            <div style={{ fontSize: 11, color: A.muted, marginTop: 1 }}>{h.who} · {h.ago}</div>
          </div>
          {!h.cur && <button style={{ background:'transparent', border:'none', color: A.blue, cursor:'pointer', fontSize: 11.5, fontWeight: 700, fontFamily:'inherit' }}>بازگردانی</button>}
        </div>
      ))}
    </Card>
  </div>
);

window.AdminPageHome = AdminPageHome;
window.AdminPageAbout = AdminPageAbout;
window.AdminPageContact = AdminPageContact;
window.AdminPageFooter = AdminPageFooter;
window.AdminTabs = Tabs;
window.AdminSidePreview = SidePreview;
window.AdminSectionHead = SectionHead;
window.AdminIconRowBtn = iconRowBtn;
