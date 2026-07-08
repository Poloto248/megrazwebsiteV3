// admin-pages.jsx — content editors for static marketing pages
// AdminPageHome  — Hero + Features grid + Sections toggle
// AdminPageAbout — story / team / values
// AdminPageContact — contact info, channels, map

// Shared section header used by long-form editors
const SectionHead = ({
  title,
  hint,
  right
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 14,
    fontWeight: 800,
    color: A.ink,
    letterSpacing: '-0.01em'
  }
}, title), hint && /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 11.5,
    color: A.muted,
    marginTop: 2
  }
}, hint)), right);

// ---------------------------------------------------------------------
// HOME PAGE EDITOR
// ---------------------------------------------------------------------
const AdminPageHome = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const [tab, setTab] = React.useState('hero');
  const [hero, setHero] = React.useState(SEED.hero);
  const desktopInputRef = React.useRef(null);
  const mobileInputRef = React.useRef(null);
  const [pickerOpen, setPickerOpen] = React.useState(false);
  const [pickerTarget, setPickerTarget] = React.useState(null); // 'imageDesktop' or 'imageMobile'

  const [heroUploading, setHeroUploading] = React.useState(null); // 'imageDesktop' | 'imageMobile' | null

  const uploadHeroImage = (file, target) => {
    if (!file) return;
    setHeroUploading(target);
    const xhr = new XMLHttpRequest();
    xhr.onload = () => {
      setHeroUploading(null);
      if (xhr.status === 200) {
        try {
          const response = JSON.parse(xhr.responseText);
          if (response.success) {
            const url = response.url;
            setHero(prev => ({
              ...prev,
              [target]: url
            }));
            // Auto-save to DB immediately so image persists without manual publish
            const body = {};
            body[target === 'imageDesktop' ? 'imageDesktop' : 'imageMobile'] = url;
            fetch('/api/settings/hero-image', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(body)
            }).catch(() => {});
          } else {
            alert('خطا در آپلود تصویر هیرو');
          }
        } catch (err) {
          alert('خطا در خواندن پاسخ سرور');
        }
      } else {
        alert('خطا در آپلود فایل. کد: ' + xhr.status);
      }
    };
    xhr.onerror = () => {
      setHeroUploading(null);
      alert('خطا در ارتباط با سرور.');
    };
    xhr.open('POST', '/api/upload-file', true);
    xhr.setRequestHeader('X-File-Name', encodeURIComponent(file.name));
    xhr.send(file);
  };
  const removeHeroImage = target => {
    setHero(prev => ({
      ...prev,
      [target]: ''
    }));
    const body = {};
    body[target === 'imageDesktop' ? 'imageDesktop' : 'imageMobile'] = '';
    fetch('/api/settings/hero-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    }).catch(() => {});
  };
  const [features, setFeatures] = React.useState(SEED.features || []);
  const [sections, setSections] = React.useState(SEED.sections || {
    hero: true,
    features: true,
    toolsGrid: true,
    screenshots: true,
    testimonials: true,
    pricing: true,
    downloads: true,
    blogTeaser: true,
    footer: true
  });
  const [seoTitle, setSeoTitle] = React.useState(SEED.seo?.title || 'مگراز — نرم‌افزار مدیریت خیاطی');
  const [seoDesc, setSeoDesc] = React.useState(SEED.seo?.description || 'مگراز همه‌چیز کارگاه خیاطی شما را در یک‌جا جمع می‌کند: مشتری‌ها، سفارش‌ها، حسابداری و وب‌سایت اختصاصی.');
  const [seoKeys, setSeoKeys] = React.useState(SEED.seo?.keywords || 'خیاطی, مدیریت خیاطی, دفتر اندازه, پارچه');
  const [ogImage, setOgImage] = React.useState(SEED.seo?.ogImage || '');
  const [canonical, setCanonical] = React.useState(SEED.seo?.canonical || 'https://megraz.com/');
  const [seoRobots, setSeoRobots] = React.useState(SEED.seo?.robots !== false);
  const [showOgPicker, setShowOgPicker] = React.useState(false);
  const [editingFeature, setEditingFeature] = React.useState(null);
  const [tools, setTools] = React.useState(SEED.tools || []);
  const [toolsTitle, setToolsTitle] = React.useState(SEED.tools_section?.title || '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.');
  const [toolsSubtitle, setToolsSubtitle] = React.useState(SEED.tools_section?.subtitle || 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.');
  const [editingTool, setEditingTool] = React.useState(null);
  const [heroStats, setHeroStats] = React.useState(SEED.hero?.stats || []);
  const [editingHeroStat, setEditingHeroStat] = React.useState(null);
  const [keyPoints, setKeyPoints] = React.useState(SEED.key_points || [{
    icon: 'tag',
    t: 'وب‌سایت اختصاصی',
    d: 'با نام و برند خودتان'
  }, {
    icon: 'arrow',
    t: 'ثبت سفارش آنلاین',
    d: 'هم‌اکنون فعال'
  }, {
    icon: 'track',
    t: 'رهگیری زنده سفارش',
    d: 'برای مشتریان شما'
  }, {
    icon: 'ruler',
    t: 'اندازه‌گیری گرافیکی',
    d: 'نقشه‌ی بدن دقیق'
  }]);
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
  const handleFileChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadFile(file);
    setUploadProgress(0);
    setUploadStatus('');
    setUploading(true);
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = event => {
      if (event.lengthComputable) {
        const percentComplete = Math.round(event.loaded / event.total * 100);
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
  const TABS = [{
    k: 'hero',
    label: 'هیرو',
    icon: 'home'
  }, {
    k: 'stats',
    label: 'آمار هیرو',
    icon: 'chart'
  }, {
    k: 'keypoints',
    label: 'نکات کلیدی',
    icon: 'tag'
  }, {
    k: 'features',
    label: 'فیچرها',
    icon: 'grid'
  }, {
    k: 'tools',
    label: 'ابزارهای حرفه‌ای',
    icon: 'grid'
  }, {
    k: 'sections',
    label: 'بخش‌ها',
    icon: 'list'
  }, {
    k: 'seo',
    label: 'سئو و متادیتا',
    icon: 'globe'
  }];
  const handlePublish = () => {
    window.saveData('/api/pages/home', {
      hero: {
        ...hero,
        stats: heroStats
      },
      sections,
      seo: {
        title: seoTitle,
        description: seoDesc,
        keywords: seoKeys,
        ogImage,
        canonical,
        robots: seoRobots
      },
      features,
      tools,
      tools_section: {
        title: toolsTitle,
        subtitle: toolsSubtitle
      },
      key_points: keyPoints
    }, err => {
      if (!err) {
        alert('تغییرات صفحه اصلی با موفقیت منتشر شد.');
        window.SEED.hero = {
          ...hero,
          stats: heroStats
        };
        window.SEED.sections = sections;
        window.SEED.seo = {
          title: seoTitle,
          description: seoDesc,
          keywords: seoKeys,
          ogImage,
          canonical,
          robots: seoRobots
        };
        window.SEED.features = features;
        window.SEED.tools = tools;
        window.SEED.tools_section = {
          title: toolsTitle,
          subtitle: toolsSubtitle
        };
        window.SEED.key_points = keyPoints;
      } else {
        alert('خطا در ثبت تغییرات.');
      }
    });
  };
  const handleSaveHeroStat = () => {
    if (!editingHeroStat.value || !editingHeroStat.label) {
      alert('عدد و برچسب آمار الزامی هستند.');
      return;
    }
    if (editingHeroStat.isNew) {
      const newId = 'hs_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
      setHeroStats([...heroStats, {
        ...editingHeroStat,
        id: newId,
        isNew: undefined
      }]);
    } else {
      setHeroStats(heroStats.map(x => x.id === editingHeroStat.id ? {
        ...editingHeroStat
      } : x));
    }
    setEditingHeroStat(null);
  };
  const handleDeleteHeroStat = id => {
    if (!confirm('آیا از حذف این آمار اطمینان دارید؟')) return;
    setHeroStats(heroStats.filter(x => x.id !== id));
  };
  const moveHeroStat = (index, direction) => {
    const arr = [...heroStats];
    const target = index + direction;
    if (target < 0 || target >= arr.length) return;
    [arr[index], arr[target]] = [arr[target], arr[index]];
    setHeroStats(arr);
  };
  const handleSaveFeature = () => {
    if (!editingFeature.t || !editingFeature.d) {
      alert('عنوان فیچر و توضیح کامل الزامی هستند.');
      return;
    }
    const cleanedBullets = (editingFeature.bullets || []).filter(b => b && b.trim() !== '');
    const targetFeature = {
      ...editingFeature,
      bullets: cleanedBullets
    };
    if (editingFeature.isNew) {
      const newId = 'f_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
      setFeatures([...features, {
        ...targetFeature,
        id: newId,
        isNew: undefined
      }]);
    } else {
      setFeatures(features.map(x => x.id === editingFeature.id ? {
        ...targetFeature
      } : x));
    }
    setEditingFeature(null);
  };
  const handleDeleteFeature = id => {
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
      setTools([...tools, {
        ...editingTool,
        id: newId,
        isNew: undefined
      }]);
    } else {
      setTools(tools.map(x => x.id === editingTool.id ? {
        ...editingTool
      } : x));
    }
    setEditingTool(null);
  };
  const handleDeleteTool = id => {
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
  const getAdminIconName = icon => {
    return {
      ruler: 'list',
      shop: 'box',
      sms: 'chat',
      wallet: 'box',
      cloud: 'cube',
      shirt: 'cube'
    }[icon] || icon || 'cube';
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px',
      gap: 18,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tabs, {
    tabs: TABS,
    value: tab,
    onChange: setTab
  }), tab === 'hero' && /*#__PURE__*/React.createElement(Card, {
    padding: 22
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "بخش هیرو",
    hint: "اولین چیزی که بازدیدکننده می‌بیند."
  }), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان بالایی (Eyebrow)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: hero.eyebrow,
    onChange: v => setHero({
      ...hero,
      eyebrow: v
    }),
    placeholder: "مثلاً: مگراز ۴٫۲"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تیتر اصلی",
    required: true
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: hero.title,
    onChange: v => setHero({
      ...hero,
      title: v
    }),
    rows: 2
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح زیر تیتر"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: hero.subtitle,
    onChange: v => setHero({
      ...hero,
      subtitle: v
    }),
    rows: 3
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن دکمهٔ اصلی"
  }, /*#__PURE__*/React.createElement(Input, {
    value: hero.ctaPrimary,
    onChange: v => setHero({
      ...hero,
      ctaPrimary: v
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "متن دکمهٔ ثانویه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: hero.ctaSecondary,
    onChange: v => setHero({
      ...hero,
      ctaSecondary: v
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 16,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "تصویر هیرو (نسخه دسکتاپ)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 160,
      borderRadius: 12,
      border: `1px solid ${A.line}`,
      background: A.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative',
      marginBottom: 8
    }
  }, heroUploading === 'imageDesktop' ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      color: A.muted
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: '50%',
      border: '3px solid #E6ECF5',
      borderTopColor: '#3D6FF5',
      animation: 'spin .8s linear infinite',
      margin: '0 auto 8px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700
    }
  }, "در حال آپلود…")) : hero.imageDesktop ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    src: hero.imageDesktop,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => removeHeroImage('imageDesktop'),
    style: {
      position: 'absolute',
      top: 8,
      insetInlineEnd: 8,
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: A.red,
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    title: "حذف تصویر"
  }, "✕"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 6,
      insetInlineStart: 8,
      background: 'rgba(14,158,92,.15)',
      color: '#0E9E5C',
      borderRadius: 6,
      padding: '2px 9px',
      fontSize: 10.5,
      fontWeight: 700
    }
  }, "ذخیره شد ✓")) : /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: 12,
      color: A.muted
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "image",
    size: 32,
    color: A.faint
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      marginTop: 4,
      fontWeight: 700
    }
  }, "شبیه‌ساز پیش‌فرض دسکتاپ فعال است"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "outline",
    icon: "upload",
    onClick: () => desktopInputRef.current.click(),
    disabled: !!heroUploading
  }, "آپلود دسکتاپ"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    icon: "image",
    onClick: () => {
      setPickerTarget('imageDesktop');
      setPickerOpen(true);
    },
    disabled: !!heroUploading
  }, "کتابخانه")), /*#__PURE__*/React.createElement("input", {
    type: "file",
    ref: desktopInputRef,
    accept: "image/*",
    style: {
      display: 'none'
    },
    onChange: e => {
      if (e.target.files[0]) uploadHeroImage(e.target.files[0], 'imageDesktop');
      e.target.value = '';
    }
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تصویر هیرو (نسخه موبایل)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 160,
      borderRadius: 12,
      border: `1px solid ${A.line}`,
      background: A.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative',
      marginBottom: 8
    }
  }, heroUploading === 'imageMobile' ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      color: A.muted
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: '50%',
      border: '3px solid #E6ECF5',
      borderTopColor: '#3D6FF5',
      animation: 'spin .8s linear infinite',
      margin: '0 auto 8px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700
    }
  }, "در حال آپلود…")) : hero.imageMobile ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    src: hero.imageMobile,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => removeHeroImage('imageMobile'),
    style: {
      position: 'absolute',
      top: 8,
      insetInlineEnd: 8,
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: A.red,
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    title: "حذف تصویر"
  }, "✕"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 6,
      insetInlineStart: 8,
      background: 'rgba(14,158,92,.15)',
      color: '#0E9E5C',
      borderRadius: 6,
      padding: '2px 9px',
      fontSize: 10.5,
      fontWeight: 700
    }
  }, "ذخیره شد ✓")) : /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: 12,
      color: A.muted
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "image",
    size: 32,
    color: A.faint
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      marginTop: 4,
      fontWeight: 700
    }
  }, "شبیه‌ساز پیش‌فرض موبایل فعال است"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "outline",
    icon: "upload",
    onClick: () => mobileInputRef.current.click(),
    disabled: !!heroUploading
  }, "آپلود موبایل"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "ghost",
    icon: "image",
    onClick: () => {
      setPickerTarget('imageMobile');
      setPickerOpen(true);
    },
    disabled: !!heroUploading
  }, "کتابخانه")), /*#__PURE__*/React.createElement("input", {
    type: "file",
    ref: mobileInputRef,
    accept: "image/*",
    style: {
      display: 'none'
    },
    onChange: e => {
      if (e.target.files[0]) uploadHeroImage(e.target.files[0], 'imageMobile');
      e.target.value = '';
    }
  })))), tab === 'stats' && /*#__PURE__*/React.createElement(Card, {
    padding: 6
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 8px'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "آمار و ارقام بخش هیرو",
    hint: "این اعداد به‌عنوان social proof در بخش هیرو سایت نمایش داده می‌شوند.",
    right: /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      size: "sm",
      icon: "plus",
      onClick: () => setEditingHeroStat({
        isNew: true,
        value: '',
        label: '',
        icon: 'star',
        on: true
      })
    }, "آمار جدید")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '0 16px 16px',
      background: 'linear-gradient(135deg, #0E1530 0%, #1A2550 100%)',
      borderRadius: 12,
      padding: '18px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: isMobile ? 12 : 28,
      flexWrap: 'wrap'
    }
  }, heroStats.filter(s => s.on).map(s => /*#__PURE__*/React.createElement("div", {
    key: s.id,
    style: {
      textAlign: 'center',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 22,
      fontWeight: 800,
      letterSpacing: '-0.02em'
    }
  }, s.value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'rgba(255,255,255,.6)',
      marginTop: 3,
      fontWeight: 600
    }
  }, s.label))), heroStats.filter(s => s.on).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.4)',
      fontSize: 12
    }
  }, "هیچ آماری فعال نیست")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 6px',
      fontSize: 11,
      color: A.muted
    }
  }, "پیش‌نمایش نمایش آمار در هیرو سایت"), heroStats.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      borderTop: `1px solid ${A.line2}`,
      background: s.on ? '#fff' : '#FAFBFD'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("button", {
    disabled: i === 0,
    onClick: () => moveHeroStat(i, -1),
    style: {
      background: 'none',
      border: 'none',
      cursor: i === 0 ? 'not-allowed' : 'pointer',
      color: i === 0 ? A.faint : A.body,
      padding: 2
    },
    title: "انتقال به بالا"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 12,
    style: {
      transform: 'rotate(180deg)'
    }
  })), /*#__PURE__*/React.createElement("button", {
    disabled: i === heroStats.length - 1,
    onClick: () => moveHeroStat(i, 1),
    style: {
      background: 'none',
      border: 'none',
      cursor: i === heroStats.length - 1 ? 'not-allowed' : 'pointer',
      color: i === heroStats.length - 1 ? A.faint : A.body,
      padding: 2
    },
    title: "انتقال به پایین"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: A.blueSft,
      color: A.blue,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 13,
      fontWeight: 800,
      lineHeight: 1.1
    }
  }, s.value)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: s.on ? A.ink : A.muted
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 2
    }
  }, "عدد: ", s.value, " · آیکون: ", s.icon)), /*#__PURE__*/React.createElement(Toggle, {
    checked: s.on,
    onChange: v => setHeroStats(heroStats.map(x => x.id === s.id ? {
      ...x,
      on: v
    } : x))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "ویرایش",
    style: iconRowBtn(),
    onClick: () => setEditingHeroStat({
      ...s
    })
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    style: iconRowBtn(A.red),
    onClick: () => handleDeleteHeroStat(s.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  }))))), heroStats.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 16px',
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "هیچ آماری تعریف نشده. برای شروع دکمه «آمار جدید» را بزنید.")), tab === 'keypoints' && /*#__PURE__*/React.createElement(Card, {
    padding: 22
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "نکات کلیدی هیرو",
    hint: "۴ آیتم زیر هیرو که ویژگی‌های اصلی محصول را خلاصه می‌کنند."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, keyPoints.map((kp, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    style: {
      border: `1px solid ${A.line2}`,
      borderRadius: 10,
      padding: '14px 16px',
      background: '#FAFBFD'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: A.muted,
      marginBottom: 10
    }
  }, "آیتم ", idx + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '160px 1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "آیکون"
  }, /*#__PURE__*/React.createElement(Select, {
    value: kp.icon || 'tag',
    options: [{
      value: 'tag',
      label: '🏷️ برچسب (Tag)'
    }, {
      value: 'arrow',
      label: '→ فلش (Arrow)'
    }, {
      value: 'track',
      label: '🔄 رهگیری (Track)'
    }, {
      value: 'ruler',
      label: '📏 اندازه‌گیری (Ruler)'
    }, {
      value: 'shop',
      label: '🏪 فروشگاه (Shop)'
    }, {
      value: 'sms',
      label: '💬 پیامک (SMS)'
    }, {
      value: 'wallet',
      label: '💼 حسابداری (Wallet)'
    }, {
      value: 'cloud',
      label: '☁️ ابری (Cloud)'
    }, {
      value: 'shirt',
      label: '👕 لباس (Shirt)'
    }, {
      value: 'report',
      label: '📊 گزارش (Report)'
    }, {
      value: 'users',
      label: '👥 کاربران (Users)'
    }, {
      value: 'design',
      label: '🎨 طراحی (Design)'
    }, {
      value: 'spark',
      label: '✨ ستاره (Spark)'
    }, {
      value: 'calendar',
      label: '📅 تقویم (Calendar)'
    }, {
      value: 'phone',
      label: '📞 تلفن (Phone)'
    }],
    onChange: val => {
      const updated = [...keyPoints];
      updated[idx] = {
        ...updated[idx],
        icon: val
      };
      setKeyPoints(updated);
    }
  })), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: kp.t,
    onChange: val => {
      const updated = [...keyPoints];
      updated[idx] = {
        ...updated[idx],
        t: val
      };
      setKeyPoints(updated);
    },
    placeholder: "مثال: وب‌سایت اختصاصی"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: kp.d,
    onChange: val => {
      const updated = [...keyPoints];
      updated[idx] = {
        ...updated[idx],
        d: val
      };
      setKeyPoints(updated);
    },
    placeholder: "مثال: با نام و برند خودتان"
  }))))))), tab === 'features' && /*#__PURE__*/React.createElement(Card, {
    padding: 6
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 8px'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "فهرست فیچرها",
    hint: "برای جابه‌جایی فیچرها، از دکمه‌های فلش ترتیب در سمت چپ استفاده کنید.",
    right: /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      size: "sm",
      icon: "plus",
      onClick: () => setEditingFeature({
        isNew: true,
        icon: 'ruler',
        tag: '',
        t: '',
        d: '',
        color: '#FFE8DC',
        bullets: [''],
        on: true
      })
    }, "فیچر جدید")
  })), /*#__PURE__*/React.createElement("div", null, features.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: f.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      borderTop: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    disabled: i === 0,
    onClick: () => moveFeature(i, -1),
    style: {
      background: 'none',
      border: 'none',
      cursor: i === 0 ? 'not-allowed' : 'pointer',
      color: i === 0 ? A.faint : A.body,
      padding: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    title: "انتقال به بالا"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 12,
    style: {
      transform: 'rotate(180deg)'
    }
  })), /*#__PURE__*/React.createElement("button", {
    disabled: i === features.length - 1,
    onClick: () => moveFeature(i, 1),
    style: {
      background: 'none',
      border: 'none',
      cursor: i === features.length - 1 ? 'not-allowed' : 'pointer',
      color: i === features.length - 1 ? A.faint : A.body,
      padding: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    title: "انتقال به پایین"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 10,
      background: A.blueSft,
      color: A.blue,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: getAdminIconName(f.icon),
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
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
      fontSize: 13.5,
      fontWeight: 800,
      color: A.ink,
      letterSpacing: '-0.01em'
    }
  }, f.t || 'بدون عنوان'), f.tag && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10.5,
      fontWeight: 700,
      padding: '1px 6px',
      borderRadius: 4,
      background: f.color || A.bg,
      color: A.ink2
    }
  }, f.tag)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 4,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, f.d)), /*#__PURE__*/React.createElement(Toggle, {
    checked: f.on,
    onChange: v => setFeatures(features.map(x => x.id === f.id ? {
      ...x,
      on: v
    } : x))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "ویرایش",
    style: iconRowBtn(),
    onClick: () => setEditingFeature({
      ...f
    })
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    style: iconRowBtn(A.red),
    onClick: () => handleDeleteFeature(f.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  }))))), features.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 16px',
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "هیچ فیچری تعریف نشده است. برای ایجاد اولین فیچر دکمه «فیچر جدید» را بزنید."))), tab === 'tools' && /*#__PURE__*/React.createElement(Card, {
    padding: 22
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "تیتر بخش ابزارها",
    hint: "تیتر و توضیح بالای بخش ابزارها در صفحه اصلی."
  }), /*#__PURE__*/React.createElement(Field, {
    label: "تیتر اصلی"
  }, /*#__PURE__*/React.createElement(Input, {
    value: toolsTitle,
    onChange: setToolsTitle,
    placeholder: "مثلاً: ۱۵+ ابزار حرفه‌ای، در یک پلتفرم."
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح زیر تیتر"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: toolsSubtitle,
    onChange: setToolsSubtitle,
    rows: 2,
    placeholder: "مثلاً: تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1px solid ${A.line2}`,
      marginTop: 24,
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "لیست ابزارهای حرفه‌ای",
    hint: "برای جابه‌جایی ابزارها، از دکمه‌های فلش ترتیب در سمت چپ استفاده کنید.",
    right: /*#__PURE__*/React.createElement(Btn, {
      kind: "primary",
      size: "sm",
      icon: "plus",
      onClick: () => setEditingTool({
        isNew: true,
        icon: 'ruler',
        title: '',
        on: true
      })
    }, "ابزار جدید")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      border: `1px solid ${A.line2}`,
      borderRadius: 8,
      overflow: 'hidden',
      marginTop: 12
    }
  }, tools.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: t.id || i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '12px 16px',
      borderTop: i > 0 ? `1px solid ${A.line2}` : 'none',
      background: t.on ? '#fff' : '#FAFBFD'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    disabled: i === 0,
    onClick: () => moveTool(i, -1),
    style: {
      background: 'none',
      border: 'none',
      cursor: i === 0 ? 'not-allowed' : 'pointer',
      color: i === 0 ? A.faint : A.body,
      padding: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    title: "انتقال به بالا"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 12,
    style: {
      transform: 'rotate(180deg)'
    }
  })), /*#__PURE__*/React.createElement("button", {
    disabled: i === tools.length - 1,
    onClick: () => moveTool(i, 1),
    style: {
      background: 'none',
      border: 'none',
      cursor: i === tools.length - 1 ? 'not-allowed' : 'pointer',
      color: i === tools.length - 1 ? A.faint : A.body,
      padding: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    title: "انتقال به پایین"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 8,
      background: A.blueSft,
      color: A.blue,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: getAdminIconName(t.icon),
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: t.on ? A.ink : A.muted
    }
  }, t.title || 'بدون عنوان')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: t.on,
    onChange: val => setTools(tools.map(x => x.id === t.id ? {
      ...x,
      on: val
    } : x))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "ویرایش",
    style: iconRowBtn(),
    onClick: () => setEditingTool({
      ...t
    })
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 14
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    style: iconRowBtn(A.red),
    onClick: () => handleDeleteTool(t.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  })))))), tools.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 16px',
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "هیچ ابزاری تعریف نشده است. برای ایجاد اولین ابزار دکمه «ابزار جدید» را بزنید."))), tab === 'sections' && /*#__PURE__*/React.createElement(Card, {
    padding: 6
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 8px'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "نمایش بخش‌های صفحهٔ اصلی",
    hint: "هر بخش را روشن یا خاموش کنید — تغییرات بعد از انتشار اعمال می‌شوند."
  })), [{
    k: 'hero',
    label: 'بخش هیرو',
    ic: 'home'
  }, {
    k: 'features',
    label: 'گرید فیچرها',
    ic: 'grid'
  }, {
    k: 'toolsGrid',
    label: 'بخش ۱۵+ ابزار حرفه‌ای',
    ic: 'grid'
  }, {
    k: 'screenshots',
    label: 'اسکرین‌شات‌های اپ',
    ic: 'image'
  }, {
    k: 'testimonials',
    label: 'نقل‌قول‌های مشتری',
    ic: 'chat'
  }, {
    k: 'pricing',
    label: 'جدول قیمت‌ها',
    ic: 'tag'
  }, {
    k: 'downloads',
    label: 'نوار دانلود',
    ic: 'download'
  }, {
    k: 'blogTeaser',
    label: 'تیزر مقاله‌های بلاگ',
    ic: 'page'
  }, {
    k: 'footer',
    label: 'فوتر',
    ic: 'box'
  }].map((s, i, arr) => /*#__PURE__*/React.createElement("div", {
    key: s.k,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      borderTop: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "drag",
    color: A.faint,
    size: 18
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 9,
      background: A.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: A.body
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: s.ic,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 13.5,
      fontWeight: 700,
      color: A.ink
    }
  }, s.label), /*#__PURE__*/React.createElement(Toggle, {
    checked: sections[s.k],
    onChange: v => setSections({
      ...sections,
      [s.k]: v
    })
  })))), tab === 'seo' && /*#__PURE__*/React.createElement(Card, {
    padding: 22
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "سئو و اشتراک‌گذاری",
    hint: "این اطلاعات در نتایج گوگل و کارت‌های شبکه‌های اجتماعی نمایش داده می‌شود."
  }), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان مرورگر (Title)",
    hint: `${seoTitle.length}/60 کاراکتر`
  }, /*#__PURE__*/React.createElement(Input, {
    value: seoTitle,
    onChange: setSeoTitle,
    maxLength: 60
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح متا (Meta Description)",
    hint: `${seoDesc.length}/160 کاراکتر`
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 3,
    value: seoDesc,
    onChange: setSeoDesc,
    maxLength: 160
  })), /*#__PURE__*/React.createElement(Field, {
    label: "کلیدواژه‌ها",
    hint: "با ویرگول جدا کنید"
  }, /*#__PURE__*/React.createElement(Input, {
    value: seoKeys,
    onChange: setSeoKeys
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تصویر اشتراک‌گذاری (OG Image)",
    hint: "ابعاد پیشنهادی: 1200×630 پیکسل — برای توییتر و لینکدین"
  }, ogImage ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 10,
      overflow: 'hidden',
      border: '1px solid #E6E8EF'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: ogImage.startsWith('http') || ogImage.startsWith('/') ? ogImage : `/uploads/${ogImage}`,
    alt: "OG Image",
    style: {
      width: '100%',
      height: 160,
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 8,
      left: 8,
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowOgPicker(true),
    style: {
      background: 'rgba(255,255,255,.92)',
      border: 'none',
      borderRadius: 7,
      padding: '5px 12px',
      fontSize: 12,
      fontWeight: 700,
      cursor: 'pointer',
      color: '#2F6BFF'
    }
  }, "تغییر"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOgImage(''),
    style: {
      background: 'rgba(255,255,255,.92)',
      border: 'none',
      borderRadius: 7,
      padding: '5px 12px',
      fontSize: 12,
      fontWeight: 700,
      cursor: 'pointer',
      color: '#D93025'
    }
  }, "حذف")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      right: 8,
      background: 'rgba(11,16,32,.55)',
      color: '#fff',
      borderRadius: 6,
      padding: '3px 10px',
      fontSize: 11
    }
  }, "1200×630")) : /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowOgPicker(true),
    style: {
      width: '100%',
      height: 120,
      borderRadius: 10,
      border: '2px dashed #C8D0E0',
      background: '#F5F7FB',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      color: '#7A8499'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "28",
    height: "28",
    fill: "none",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "4",
    stroke: "#C8D0E0",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 15l4-4 3 3 4-5 7 8",
    stroke: "#C8D0E0",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "8.5",
    r: "1.5",
    fill: "#C8D0E0"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, "انتخاب تصویر OG از کتابخانه رسانه"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11
    }
  }, "1200×630 پیکسل پیشنهادی"))), /*#__PURE__*/React.createElement(Field, {
    label: "URL یکتا (Canonical)",
    hint: "آدرس کانونی صفحه — از دوبار ایندکس شدن جلوگیری می‌کند"
  }, /*#__PURE__*/React.createElement(Input, {
    value: canonical,
    onChange: setCanonical,
    dir: "ltr",
    placeholder: "https://megraz.com/"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "ایندکس در موتورهای جستجو"
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: seoRobots,
    onChange: setSeoRobots,
    label: "اجازهٔ ایندکس (index, follow)",
    hint: "غیرفعال کنید اگر این صفحه نباید در گوگل نمایش داده شود."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      padding: 16,
      background: '#F8F9FC',
      borderRadius: 12,
      border: '1px solid #E6E8EF'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: '#7A8499',
      marginBottom: 10,
      letterSpacing: '.04em'
    }
  }, "پیش‌نمایش گوگل"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: '#1A0DAB',
      fontWeight: 600,
      marginBottom: 3,
      direction: 'ltr',
      textAlign: 'left'
    }
  }, seoTitle || 'عنوان صفحه'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: '#006621',
      direction: 'ltr',
      textAlign: 'left',
      marginBottom: 4
    }
  }, canonical || 'https://megraz.com'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: '#545454',
      direction: 'rtl',
      lineHeight: 1.6
    }
  }, seoDesc ? seoDesc.length > 155 ? seoDesc.slice(0, 155) + '…' : seoDesc : 'توضیح صفحه در اینجا نمایش داده می‌شود.'))), /*#__PURE__*/React.createElement(HeroMediaPickerModal, {
    isOpen: showOgPicker,
    onClose: () => setShowOgPicker(false),
    onSelect: item => {
      const url = item.name.startsWith('http') || item.name.startsWith('/') ? item.name : `/uploads/${item.name}`;
      setOgImage(url);
      setShowOgPicker(false);
    },
    mediaList: SEED.media
  })), /*#__PURE__*/React.createElement(SidePreview, {
    onPublish: handlePublish
  }), editingTool && /*#__PURE__*/React.createElement("div", {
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
      maxWidth: 420,
      maxHeight: '90vh',
      display: 'flex',
      flexDirection: 'column'
    },
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      color: A.ink
    }
  }, editingTool.isNew ? 'افزودن ابزار جدید' : 'ویرایش ابزار'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditingTool(null),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontSize: 16,
      color: A.muted
    }
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "آیکون"
  }, /*#__PURE__*/React.createElement(Select, {
    value: editingTool.icon || 'ruler',
    options: [{
      value: 'ruler',
      label: '📏 اندازه‌گیری (Ruler)'
    }, {
      value: 'shirt',
      label: '👕 لباس / تولید (Shirt)'
    }, {
      value: 'wallet',
      label: '💼 حسابداری (Wallet)'
    }, {
      value: 'shop',
      label: '🏪 فروشگاه (Shop)'
    }, {
      value: 'cloud',
      label: '☁️ ابری (Cloud)'
    }, {
      value: 'sms',
      label: '💬 پیامک (SMS)'
    }, {
      value: 'archive',
      label: '📦 بایگانی (Archive)'
    }, {
      value: 'tag',
      label: '🏷️ برچسب (Tag)'
    }, {
      value: 'barcode',
      label: '█ بارکد (Barcode)'
    }, {
      value: 'history',
      label: '🕒 تاریخچه (History)'
    }, {
      value: 'track',
      label: '🔄 رهگیری (Track)'
    }, {
      value: 'report',
      label: '📊 گزارش (Report)'
    }, {
      value: 'calendar',
      label: '📅 تقویم (Calendar)'
    }, {
      value: 'users',
      label: '👥 کاربران (Users)'
    }, {
      value: 'camera',
      label: '📷 دوربین (Camera)'
    }, {
      value: 'invoice',
      label: '🧾 فاکتور (Invoice)'
    }, {
      value: 'handshake',
      label: '🤝 همکاری (Handshake)'
    }, {
      value: 'design',
      label: '🎨 طراحی (Design)'
    }, {
      value: 'spark',
      label: '✨ ستاره (Spark)'
    }, {
      value: 'phone',
      label: '📞 تلفن (Phone)'
    }],
    onChange: val => setEditingTool({
      ...editingTool,
      icon: val
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان ابزار",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingTool.title || '',
    onChange: val => setEditingTool({
      ...editingTool,
      title: val
    }),
    placeholder: "مثال: دفتر ثبت اندازه‌ها"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "وضعیت فعال"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: editingTool.on,
    onChange: val => setEditingTool({
      ...editingTool,
      on: val
    }),
    label: "نمایش در سایت"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10,
      padding: '16px 20px',
      borderTop: `1px solid ${A.line2}`,
      background: A.bg
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    onClick: () => setEditingTool(null)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    onClick: handleSaveTool
  }, "ذخیره تغییرات")))), editingFeature && /*#__PURE__*/React.createElement("div", {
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
      maxWidth: 520,
      maxHeight: '90vh',
      display: 'flex',
      flexDirection: 'column'
    },
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      color: A.ink
    }
  }, editingFeature.isNew ? 'افزودن فیچر جدید' : 'ویرایش فیچر'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditingFeature(null),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontSize: 16,
      color: A.muted
    }
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "آیکون"
  }, /*#__PURE__*/React.createElement(Select, {
    value: editingFeature.icon || 'ruler',
    options: [{
      value: 'ruler',
      label: '📏 اندازه‌گیری (Ruler)'
    }, {
      value: 'shirt',
      label: '👕 لباس / تولید (Shirt)'
    }, {
      value: 'wallet',
      label: '💼 حسابداری (Wallet)'
    }, {
      value: 'shop',
      label: '🏪 فروشگاه (Shop)'
    }, {
      value: 'cloud',
      label: '☁️ ابری (Cloud)'
    }, {
      value: 'sms',
      label: '💬 پیامک (SMS)'
    }, {
      value: 'archive',
      label: '📦 بایگانی (Archive)'
    }, {
      value: 'tag',
      label: '🏷️ برچسب (Tag)'
    }, {
      value: 'barcode',
      label: '█ بارکد (Barcode)'
    }, {
      value: 'history',
      label: '🕒 تاریخچه (History)'
    }, {
      value: 'track',
      label: '🔄 رهگیری (Track)'
    }, {
      value: 'report',
      label: '📊 گزارش (Report)'
    }, {
      value: 'calendar',
      label: '📅 تقویم (Calendar)'
    }, {
      value: 'users',
      label: '👥 کاربران (Users)'
    }, {
      value: 'camera',
      label: '📷 دوربین (Camera)'
    }, {
      value: 'invoice',
      label: '🧾 فاکتور (Invoice)'
    }, {
      value: 'handshake',
      label: '🤝 همکاری (Handshake)'
    }, {
      value: 'design',
      label: '🎨 طراحی (Design)'
    }, {
      value: 'spark',
      label: '✨ ستاره (Spark)'
    }, {
      value: 'phone',
      label: '📞 تلفن (Phone)'
    }],
    onChange: val => setEditingFeature({
      ...editingFeature,
      icon: val
    })
  })), /*#__PURE__*/React.createElement(Field, {
    label: "رنگ پس‌زمینه ماک‌آپ"
  }, /*#__PURE__*/React.createElement(Select, {
    value: editingFeature.color || '#FFE8DC',
    options: [{
      value: '#FFE8DC',
      label: '🍊 نارنجی ملایم'
    }, {
      value: '#DCE9FF',
      label: '💧 آبی ملایم'
    }, {
      value: '#FFF1C2',
      label: '🍋 زرد ملایم'
    }, {
      value: '#DDF3E0',
      label: '🍏 سبز ملایم'
    }, {
      value: '#F0E1FF',
      label: '🍇 بنفش ملایم'
    }, {
      value: '#FFE0E8',
      label: '🌸 صورتی ملایم'
    }, {
      value: '#F0F2F5',
      label: '⚙️ خاکستری ملایم'
    }],
    onChange: val => setEditingFeature({
      ...editingFeature,
      color: val
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "تگ فیچر"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingFeature.tag || '',
    onChange: val => setEditingFeature({
      ...editingFeature,
      tag: val
    }),
    placeholder: "مثال: حسابداری"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "وضعیت فعال"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: editingFeature.on,
    onChange: val => setEditingFeature({
      ...editingFeature,
      on: val
    }),
    label: "نمایش در سایت"
  })))), /*#__PURE__*/React.createElement(Field, {
    label: "تیتر فیچر",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingFeature.t || '',
    onChange: val => setEditingFeature({
      ...editingFeature,
      t: val
    }),
    placeholder: "مثال: گزارش مالی بدون نیاز به دانش حسابداری."
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کامل",
    required: true
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: editingFeature.d || '',
    onChange: val => setEditingFeature({
      ...editingFeature,
      d: val
    }),
    rows: 3,
    placeholder: "توضیحاتی درباره ویژگی و فواید آن بنویسید..."
  })), /*#__PURE__*/React.createElement(Field, {
    label: "آپلود تصویر اختصاصی (بجای شبیه‌ساز موبایل)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "file",
    id: "feature-file-uploader",
    style: {
      display: 'none'
    },
    onChange: handleFileChange,
    accept: "image/*"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    size: "sm",
    icon: "upload",
    disabled: uploading,
    onClick: () => document.getElementById('feature-file-uploader').click()
  }, uploading ? 'در حال آپلود...' : 'انتخاب تصویر...'), editingFeature.image && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: editingFeature.image,
    alt: "preview",
    style: {
      width: 44,
      height: 44,
      borderRadius: 6,
      objectFit: 'cover',
      border: `1px solid ${A.line}`
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditingFeature({
      ...editingFeature,
      image: ''
    }),
    style: {
      border: 'none',
      background: 'none',
      color: A.red,
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 700
    }
  }, "حذف تصویر"))), uploading && /*#__PURE__*/React.createElement("div", {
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
    label: "نکات کلیدی (بولت‌ها)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginBottom: 8
    }
  }, (editingFeature.bullets || []).map((bullet, bulletIdx) => /*#__PURE__*/React.createElement("div", {
    key: bulletIdx,
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Input, {
    value: bullet,
    onChange: val => {
      const newBullets = [...editingFeature.bullets];
      newBullets[bulletIdx] = val;
      setEditingFeature({
        ...editingFeature,
        bullets: newBullets
      });
    },
    placeholder: `نکته ${bulletIdx + 1}`
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const newBullets = editingFeature.bullets.filter((_, idx) => idx !== bulletIdx);
      setEditingFeature({
        ...editingFeature,
        bullets: newBullets
      });
    },
    style: {
      border: 'none',
      background: 'none',
      color: A.red,
      cursor: 'pointer',
      padding: 4
    },
    title: "حذف نکته"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 16
  }))))), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    size: "sm",
    icon: "plus",
    onClick: () => setEditingFeature({
      ...editingFeature,
      bullets: [...(editingFeature.bullets || []), '']
    })
  }, "افزودن نکته جدید"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      padding: '16px 20px',
      borderTop: `1px solid ${A.line2}`,
      background: A.bg
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    onClick: () => setEditingFeature(null)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    onClick: handleSaveFeature
  }, "تایید و ثبت")))), /*#__PURE__*/React.createElement(HeroMediaPickerModal, {
    isOpen: pickerOpen,
    onClose: () => setPickerOpen(false),
    onSelect: url => {
      setHero(prev => ({
        ...prev,
        [pickerTarget]: url
      }));
      const body = {};
      body[pickerTarget === 'imageDesktop' ? 'imageDesktop' : 'imageMobile'] = url;
      fetch('/api/settings/hero-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      }).catch(() => {});
      setPickerOpen(false);
    },
    mediaList: SEED.media
  }), editingHeroStat && /*#__PURE__*/React.createElement("div", {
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
      maxWidth: 440
    },
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      color: A.ink
    }
  }, editingHeroStat.isNew ? 'افزودن آمار جدید' : 'ویرایش آمار'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditingHeroStat(null),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontSize: 16,
      color: A.muted
    }
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عدد / مقدار",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingHeroStat.value || '',
    onChange: v => setEditingHeroStat({
      ...editingHeroStat,
      value: v
    }),
    placeholder: "مثال: ۲٬۴۰۰+"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "آیکون"
  }, /*#__PURE__*/React.createElement(Select, {
    value: editingHeroStat.icon || 'star',
    options: [{
      value: 'star',
      label: '⭐ ستاره (امتیاز)'
    }, {
      value: 'users',
      label: '👥 کاربران'
    }, {
      value: 'globe',
      label: '🌍 جهانی (کشور)'
    }, {
      value: 'grid',
      label: '⚙️ ابزار / فیچر'
    }, {
      value: 'thumb',
      label: '👍 رضایت'
    }, {
      value: 'download',
      label: '📥 دانلود'
    }, {
      value: 'eye',
      label: '👁 بازدید'
    }, {
      value: 'chart',
      label: '📊 رشد'
    }, {
      value: 'tag',
      label: '🏷️ برچسب'
    }, {
      value: 'spark',
      label: '✨ موفقیت'
    }],
    onChange: v => setEditingHeroStat({
      ...editingHeroStat,
      icon: v
    })
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "برچسب (توضیح زیر عدد)",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingHeroStat.label || '',
    onChange: v => setEditingHeroStat({
      ...editingHeroStat,
      label: v
    }),
    placeholder: "مثال: خیاطی فعال"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "وضعیت نمایش"
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: editingHeroStat.on,
    onChange: v => setEditingHeroStat({
      ...editingHeroStat,
      on: v
    }),
    label: "نمایش در سایت"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 20px',
      borderRadius: 12,
      background: '#0E1530',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 24,
      fontWeight: 800,
      color: '#fff',
      letterSpacing: '-0.02em'
    }
  }, editingHeroStat.value || '—'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'rgba(255,255,255,.55)',
      marginTop: 4,
      fontWeight: 600
    }
  }, editingHeroStat.label || 'برچسب'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10,
      padding: '14px 20px',
      borderTop: `1px solid ${A.line2}`,
      background: A.bg
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    onClick: () => setEditingHeroStat(null)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    onClick: handleSaveHeroStat
  }, "ذخیره")))));
};

// ---------------------------------------------------------------------
// ABOUT PAGE EDITOR
// ---------------------------------------------------------------------
const AdminPageAbout = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const aboutData = SEED.page_about || {};
  const [heroTitle, setHeroTitle] = React.useState(aboutData.heroTitle || 'ما برای خیاط‌ها ساخته شدیم');
  const [heroDesc, setHeroDesc] = React.useState(aboutData.heroDesc || 'داستان مگراز از کارگاه‌های خیاطی کوچک شروع شد و امروز در ۱۴ شهر کشور استفاده می‌شود.');
  const [story, setStory] = React.useState(aboutData.story || 'مگراز در سال ۱۴۰۰ با هدف ساده‌سازی روند کاری کارگاه‌های خیاطی متولد شد. تیم ما متشکل از طراحان، توسعه‌دهندگان و خیاطان حرفه‌ای است که سال‌ها در این صنعت فعالیت کرده‌اند.');
  const [team, setTeam] = React.useState(aboutData.team || [{
    id: 't1',
    name: 'علی محمدی',
    role: 'هم‌بنیان‌گذار و مدیرعامل',
    bio: 'با ۱۲ سال تجربه در توسعهٔ نرم‌افزار B2B'
  }, {
    id: 't2',
    name: 'سحر کریمی',
    role: 'هم‌بنیان‌گذار و سرپرست محصول',
    bio: 'طراح محصول؛ پیش از مگراز در دو استارت‌آپ پوشاک کار کرده.'
  }, {
    id: 't3',
    name: 'حسین قاسمی',
    role: 'سرپرست تیم پشتیبانی',
    bio: 'سال‌ها صاحب کارگاه خیاطی در مشهد بوده.'
  }, {
    id: 't4',
    name: 'مریم احمدی',
    role: 'نویسندهٔ ارشد محتوا',
    bio: 'تخصص در آموزش‌های گام‌به‌گام نرم‌افزاری'
  }]);
  const [values, setValues] = React.useState(aboutData.values || [{
    id: 'v1',
    t: 'سادگی',
    d: 'پیچیدگی را پشت پرده نگه می‌داریم.'
  }, {
    id: 'v2',
    t: 'احترام به وقت کاربر',
    d: 'هر کلیک باید ارزش داشته باشد.'
  }, {
    id: 'v3',
    t: 'پشتیبانی واقعی',
    d: 'تیکت‌های شما کمتر از ۱ ساعت پاسخ داده می‌شود.'
  }]);
  const defaultAboutStats = [{
    id: 'as1',
    value: '۲٬۴۰۰+',
    label: 'کارگاه فعال'
  }, {
    id: 'as2',
    value: '۵',
    label: 'کشور'
  }, {
    id: 'as3',
    value: '۵',
    label: 'زبان پشتیبانی'
  }, {
    id: 'as4',
    value: '۴٫۸',
    label: 'امتیاز کاربران'
  }];
  const [stats, setStats] = React.useState(aboutData.stats || defaultAboutStats);
  const [editingMember, setEditingMember] = React.useState(null);
  const [editingValue, setEditingValue] = React.useState(null);
  const [editingAboutStat, setEditingAboutStat] = React.useState(null);
  const handleSaveMember = () => {
    if (!editingMember.name || !editingMember.role) {
      alert('نام و نقش عضو تیم الزامی هستند.');
      return;
    }
    if (editingMember.isNew) {
      const newId = 't_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
      setTeam([...team, {
        id: newId,
        name: editingMember.name,
        role: editingMember.role,
        bio: editingMember.bio || ''
      }]);
    } else {
      setTeam(team.map(x => x.id === editingMember.id ? {
        ...editingMember
      } : x));
    }
    setEditingMember(null);
  };
  const handleDeleteMember = id => {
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
      setValues([...values, {
        id: newId,
        t: editingValue.t,
        d: editingValue.d
      }]);
    } else {
      setValues(values.map(x => x.id === editingValue.id ? {
        ...editingValue
      } : x));
    }
    setEditingValue(null);
  };
  const handleDeleteValue = id => {
    if (!confirm('آیا از حذف این ارزش اطمینان دارید؟')) return;
    setValues(values.filter(x => x.id !== id));
  };
  const handleSaveAboutStat = () => {
    if (!editingAboutStat.value || !editingAboutStat.label) {
      alert('عدد و برچسب آمار الزامی هستند.');
      return;
    }
    if (editingAboutStat.isNew) {
      const newId = 'as_' + Date.now();
      setStats([...stats, {
        ...editingAboutStat,
        id: newId,
        isNew: undefined
      }]);
    } else {
      setStats(stats.map(x => x.id === editingAboutStat.id ? {
        ...editingAboutStat
      } : x));
    }
    setEditingAboutStat(null);
  };
  const handleDeleteAboutStat = id => {
    if (!confirm('آیا از حذف این آمار اطمینان دارید؟')) return;
    setStats(stats.filter(x => x.id !== id));
  };
  const handlePublish = () => {
    window.saveData('/api/pages/about', {
      heroTitle,
      heroDesc,
      story,
      team,
      values,
      stats
    }, err => {
      if (!err) {
        alert('تغییرات درباره ما با موفقیت منتشر شد.');
        window.SEED.page_about = {
          heroTitle,
          heroDesc,
          story,
          team,
          values,
          stats
        };
      } else {
        alert('خطا در ثبت تغییرات.');
      }
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px',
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
    header: "هیرو صفحه"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "تیتر اصلی",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: heroTitle,
    onChange: setHeroTitle
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 2,
    value: heroDesc,
    onChange: setHeroDesc
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تصویر بنر"
  }, /*#__PURE__*/React.createElement(PHImage, {
    height: 120,
    label: "about-banner.jpg"
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "داستان ما"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن داستان",
    hint: "در پشتیبانی از ساده‌نویسی و پاراگراف‌های کوتاه."
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 7,
    value: story,
    onChange: setStory
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "آمار و ارقام",
    headerExtra: /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "primary",
      icon: "plus",
      onClick: () => setEditingAboutStat({
        isNew: true,
        value: '',
        label: ''
      })
    }, "آمار جدید")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
      gap: 12
    }
  }, stats.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.id,
    style: {
      padding: 14,
      borderRadius: 12,
      background: A.blueTnt,
      border: `1px solid ${A.line}`,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 22,
      fontWeight: 800,
      color: A.blue,
      letterSpacing: '-0.02em'
    }
  }, s.value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: A.body,
      marginTop: 4,
      fontWeight: 600
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 8,
      left: 8,
      display: 'flex',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "ویرایش",
    style: {
      ...iconRowBtn(),
      width: 22,
      height: 22,
      borderRadius: 5
    },
    onClick: () => setEditingAboutStat({
      ...s
    })
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 11
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    style: {
      ...iconRowBtn(A.red),
      width: 22,
      height: 22,
      borderRadius: 5
    },
    onClick: () => handleDeleteAboutStat(s.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 11
  }))))), stats.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      padding: '28px 16px',
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "هیچ آماری تعریف نشده. برای شروع دکمه «آمار جدید» را بزنید."))), /*#__PURE__*/React.createElement(Card, {
    header: "اعضای تیم",
    headerExtra: /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "primary",
      icon: "plus",
      onClick: () => setEditingMember({
        isNew: true,
        name: '',
        role: '',
        bio: ''
      })
    }, "عضو جدید"),
    padding: 0
  }, /*#__PURE__*/React.createElement("div", null, team.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: m.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 20px',
      borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "drag",
    color: A.faint,
    size: 18
  }), /*#__PURE__*/React.createElement(Avatar, {
    name: m.name,
    size: 42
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
  }, m.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.blue,
      fontWeight: 700,
      marginTop: 1
    }
  }, m.role), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 2,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, m.bio)), /*#__PURE__*/React.createElement("button", {
    title: "ویرایش",
    style: iconRowBtn(),
    onClick: () => setEditingMember({
      ...m
    })
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 16
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    style: iconRowBtn(A.red),
    onClick: () => handleDeleteMember(m.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 16
  })))))), /*#__PURE__*/React.createElement(Card, {
    header: "ارزش‌های ما",
    headerExtra: /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      icon: "plus",
      kind: "outline",
      onClick: () => setEditingValue({
        isNew: true,
        t: '',
        d: ''
      })
    }, "ارزش جدید")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: 12
    }
  }, values.map(v => /*#__PURE__*/React.createElement("div", {
    key: v.id,
    style: {
      padding: 14,
      borderRadius: 12,
      background: A.bg,
      border: `1px solid ${A.line}`,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: A.ink,
      marginBottom: 4,
      paddingLeft: 50
    }
  }, v.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: A.body,
      lineHeight: 1.7
    }
  }, v.d), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 10,
      left: 10,
      display: 'flex',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "ویرایش",
    style: {
      ...iconRowBtn(),
      width: 22,
      height: 22,
      borderRadius: 5
    },
    onClick: () => setEditingValue({
      ...v
    })
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 11
  })), /*#__PURE__*/React.createElement("button", {
    title: "حذف",
    style: {
      ...iconRowBtn(A.red),
      width: 22,
      height: 22,
      borderRadius: 5
    },
    onClick: () => handleDeleteValue(v.id)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 11
  })))))))), /*#__PURE__*/React.createElement(SidePreview, {
    onPublish: handlePublish
  }), editingMember && /*#__PURE__*/React.createElement("div", {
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
      maxWidth: 450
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
  }, editingMember.isNew ? 'افزودن عضو جدید به تیم' : 'ویرایش اطلاعات عضو تیم'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditingMember(null),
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
    label: "نام و نام خانوادگی"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingMember.name || '',
    onChange: v => setEditingMember({
      ...editingMember,
      name: v
    }),
    placeholder: "مثال: علی محمدی"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "سمت / نقش"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingMember.role || '',
    onChange: v => setEditingMember({
      ...editingMember,
      role: v
    }),
    placeholder: "مثال: هم‌بنیان‌گذار و مدیرعامل"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "بیوگرافی کوتاه / توضیحات"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 3,
    value: editingMember.bio || '',
    onChange: v => setEditingMember({
      ...editingMember,
      bio: v
    }),
    placeholder: "مثال: با ۱۲ سال تجربه در توسعهٔ نرم‌افزار B2B"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    onClick: () => setEditingMember(null)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    onClick: handleSaveMember
  }, "تایید و اعمال"))))), editingValue && /*#__PURE__*/React.createElement("div", {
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
      maxWidth: 450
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
  }, editingValue.isNew ? 'افزودن ارزش جدید' : 'ویرایش ارزش'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditingValue(null),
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
    label: "عنوان ارزش"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingValue.t || '',
    onChange: v => setEditingValue({
      ...editingValue,
      t: v
    }),
    placeholder: "مثال: سادگی پیش از همه"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 3,
    value: editingValue.d || '',
    onChange: v => setEditingValue({
      ...editingValue,
      d: v
    }),
    placeholder: "مثال: پیچیدگی را پشت پرده نگه می‌داریم."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    onClick: () => setEditingValue(null)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    onClick: handleSaveValue
  }, "تایید و اعمال"))))), editingAboutStat && /*#__PURE__*/React.createElement("div", {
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
      maxWidth: 400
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
  }, editingAboutStat.isNew ? 'افزودن آمار جدید' : 'ویرایش آمار'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditingAboutStat(null),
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
    label: "عدد / مقدار",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingAboutStat.value || '',
    onChange: v => setEditingAboutStat({
      ...editingAboutStat,
      value: v
    }),
    placeholder: "مثال: ۲٬۴۰۰+"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "برچسب (توضیح)",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingAboutStat.label || '',
    onChange: v => setEditingAboutStat({
      ...editingAboutStat,
      label: v
    }),
    placeholder: "مثال: کارگاه فعال"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 20px',
      borderRadius: 12,
      background: A.blueTnt,
      textAlign: 'center',
      border: `1px solid ${A.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 30,
      fontWeight: 800,
      color: A.blue,
      letterSpacing: '-0.03em'
    }
  }, editingAboutStat.value || '—'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: A.body,
      marginTop: 4,
      fontWeight: 600
    }
  }, editingAboutStat.label || 'برچسب')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    onClick: () => setEditingAboutStat(null)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    onClick: handleSaveAboutStat
  }, "ذخیره"))))));
};
const NumberStat = ({
  label,
  value
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    padding: 14,
    borderRadius: 12,
    background: A.blueTnt,
    border: `1px solid ${A.line}`
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "num",
  style: {
    fontSize: 22,
    fontWeight: 800,
    color: A.blue,
    letterSpacing: '-0.02em'
  }
}, value), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12,
    color: A.body,
    marginTop: 4,
    fontWeight: 600
  }
}, label));

// ---------------------------------------------------------------------
// CONTACT PAGE EDITOR
// ---------------------------------------------------------------------
const AdminPageContact = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const contactData = SEED.contact || {};
  const [supportEmail, setSupportEmail] = React.useState(contactData.email || "support@megraz.com");
  const [salesEmail, setSalesEmail] = React.useState(contactData.salesEmail || "sales@megraz.com");
  const [phone, setPhone] = React.useState(contactData.phone || "۰۲۱ ۲۸۴۲ ۸۴۴۸");
  const [whatsapp, setWhatsapp] = React.useState(contactData.whatsapp || "۰۹۱۲۰۰۰۰۰۰۰");
  const [hours, setHours] = React.useState(contactData.hours || "شنبه تا چهارشنبه · ۹ تا ۱۸");
  const [address, setAddress] = React.useState(contactData.address || "تهران، خیابان ولیعصر، نرسیده به میدان ونک، پلاک ۲۱۴۰، طبقه ۴");
  const [coordinates, setCoordinates] = React.useState(contactData.coordinates || "35.7575, 51.4097");

  // Form settings from DB
  const formData = contactData.form || {};
  const [formTitle, setFormTitle] = React.useState(formData.title || "با ما در ارتباط باشید");
  const [formDesc, setFormDesc] = React.useState(formData.description || "هر پیامی برسد، در کمتر از ۱ ساعت کاری بررسی می‌کنیم.");
  const [inboxEmail, setInboxEmail] = React.useState(formData.inboxEmail || "inbox@megraz.com");
  const [autoReply, setAutoReply] = React.useState(formData.autoReply !== false);
  const [formSubjectsText, setFormSubjectsText] = React.useState((formData.subjects || ["مشاوره و خرید", "درخواست وب‌سایت اختصاصی", "پشتیبانی فنی", "همکاری و نمایندگی", "سایر"]).join('\n'));

  // Channels
  const defaultChannels = [{
    key: 'phone',
    ic: 'phone',
    label: 'تلفن گویا',
    val: '۰۲۱ ۲۸۴۲ ۸۴۴۸',
    on: true
  }, {
    key: 'mail',
    ic: 'mail',
    label: 'ایمیل پشتیبانی',
    val: 'support@megraz.com',
    on: true
  }, {
    key: 'telegram',
    ic: 'chat',
    label: 'تلگرام',
    val: '@megraz_support',
    on: true
  }, {
    key: 'instagram',
    ic: 'chat',
    label: 'اینستاگرام',
    val: 'megraz_official',
    on: true
  }, {
    key: 'whatsapp',
    ic: 'chat',
    label: 'واتساپ',
    val: '+98 21 2842 8448',
    on: true
  }, {
    key: 'youtube',
    ic: 'video',
    label: 'یوتیوب',
    val: 'megraz_channel',
    on: true
  }, {
    key: 'eitaa',
    ic: 'send',
    label: 'ایتا',
    val: '@megraz',
    on: false
  }, {
    key: 'bale',
    ic: 'send',
    label: 'بله',
    val: '@megraz',
    on: false
  }];
  const [channels, setChannels] = React.useState(contactData.channels && contactData.channels.length > 0 ? contactData.channels : defaultChannels);
  const [addingChannel, setAddingChannel] = React.useState(false);
  const [newChannel, setNewChannel] = React.useState({
    key: '',
    ic: 'chat',
    label: '',
    val: '',
    on: true
  });
  const handleChannelValChange = (key, val) => {
    setChannels(prev => prev.map(c => c.key === key ? {
      ...c,
      val
    } : c));
  };
  const handleChannelToggle = (key, on) => {
    setChannels(prev => prev.map(c => c.key === key ? {
      ...c,
      on
    } : c));
  };
  const handleDeleteChannel = key => {
    if (!confirm('آیا از حذف این کانال اطمینان دارید؟')) return;
    setChannels(prev => prev.filter(c => c.key !== key));
  };
  const handleAddChannel = () => {
    if (!newChannel.key || !newChannel.label) {
      alert('کلید یکتا و نام کانال الزامی هستند.');
      return;
    }
    if (channels.find(c => c.key === newChannel.key)) {
      alert('کلید کانال تکراری است. یک کلید یکتا انتخاب کنید.');
      return;
    }
    setChannels(prev => [...prev, {
      ...newChannel
    }]);
    setNewChannel({
      key: '',
      ic: 'chat',
      label: '',
      val: '',
      on: true
    });
    setAddingChannel(false);
  };
  const handlePublish = () => {
    const formSubjects = formSubjectsText.split('\n').map(s => s.trim()).filter(Boolean);
    const contactPayload = {
      phone,
      email: supportEmail,
      whatsapp,
      salesEmail,
      hours,
      address,
      coordinates,
      channels,
      form: {
        title: formTitle,
        description: formDesc,
        inboxEmail,
        autoReply,
        subjects: formSubjects
      }
    };
    window.saveData('/api/pages/contact', contactPayload, err => {
      if (!err) {
        alert('تغییرات تماس با ما با موفقیت منتشر شد.');
        window.SEED.contact = contactPayload;
      } else {
        alert('خطا در ثبت تغییرات.');
      }
    });
  };
  const channelIconOptions = [{
    value: 'phone',
    label: 'تلفن'
  }, {
    value: 'mail',
    label: 'ایمیل'
  }, {
    value: 'chat',
    label: 'چت / شبکه اجتماعی'
  }, {
    value: 'send',
    label: 'ارسال / پیام'
  }, {
    value: 'video',
    label: 'ویدیو'
  }, {
    value: 'globe',
    label: 'وب / اینترنت'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px',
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
    header: "اطلاعات اصلی تماس"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "ایمیل پشتیبانی",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: supportEmail,
    onChange: setSupportEmail,
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "ایمیل فروش"
  }, /*#__PURE__*/React.createElement(Input, {
    value: salesEmail,
    onChange: setSalesEmail,
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "تلفن پشتیبانی"
  }, /*#__PURE__*/React.createElement(Input, {
    value: phone,
    onChange: setPhone,
    dir: "rtl"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "واتساپ"
  }, /*#__PURE__*/React.createElement(Input, {
    value: whatsapp,
    onChange: setWhatsapp,
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "ساعات کاری"
  }, /*#__PURE__*/React.createElement(Input, {
    value: hours,
    onChange: setHours
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "آدرس دفتر"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 2,
    value: address,
    onChange: setAddress
  })), /*#__PURE__*/React.createElement(Field, {
    label: "مختصات نقشه (lat, lng)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: coordinates,
    onChange: setCoordinates,
    dir: "ltr",
    monospace: true
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "کانال‌های ارتباطی",
    headerExtra: /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "outline",
      icon: "plus",
      onClick: () => setAddingChannel(true)
    }, "کانال جدید"),
    padding: 6
  }, channels.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: c.key,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`,
      background: c.on ? '#fff' : '#FAFBFD'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: A.blueSft,
      color: A.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: c.ic,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: A.ink,
      marginBottom: 4
    }
  }, c.label), /*#__PURE__*/React.createElement(Input, {
    value: c.val,
    onChange: newVal => handleChannelValChange(c.key, newVal),
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: c.on,
    onChange: newOn => handleChannelToggle(c.key, newOn),
    label: "فعال"
  }), /*#__PURE__*/React.createElement("button", {
    title: "حذف کانال",
    style: iconRowBtn(A.red),
    onClick: () => handleDeleteChannel(c.key)
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 14
  }))))), channels.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 16px',
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, "هیچ کانالی تعریف نشده. با دکمه «کانال جدید» اضافه کنید.")), /*#__PURE__*/React.createElement(Card, {
    header: "فرم تماس"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عنوان بالای فرم"
  }, /*#__PURE__*/React.createElement(Input, {
    value: formTitle,
    onChange: setFormTitle,
    placeholder: "با ما در ارتباط باشید"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه"
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 2,
    value: formDesc,
    onChange: setFormDesc,
    placeholder: "هر پیامی برسد، در کمتر از ۱ ساعت کاری بررسی می‌کنیم."
  })), /*#__PURE__*/React.createElement(Field, {
    label: "ایمیل دریافت پیام‌ها",
    hint: "پیام‌های ثبت‌شده در این آدرس نسخه‌برداری می‌شود."
  }, /*#__PURE__*/React.createElement(Input, {
    value: inboxEmail,
    onChange: setInboxEmail,
    dir: "ltr",
    monospace: true
  })), /*#__PURE__*/React.createElement(Field, {
    label: "پاسخ خودکار"
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: autoReply,
    onChange: setAutoReply,
    label: "ارسال ایمیل اتوماتیک",
    hint: "«پیام شما دریافت شد و در صف بررسی است.»"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "گزینه‌های موضوع پیام",
    hint: "هر مورد را در یک خط بنویسید."
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 5,
    value: formSubjectsText,
    onChange: setFormSubjectsText
  })))), /*#__PURE__*/React.createElement(SidePreview, {
    onPublish: handlePublish
  }), addingChannel && /*#__PURE__*/React.createElement("div", {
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
      maxWidth: 440
    },
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      color: A.ink
    }
  }, "افزودن کانال جدید"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setAddingChannel(false),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontSize: 16,
      color: A.muted
    }
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "کلید یکتا (key)",
    required: true,
    hint: "مثال: linkedin"
  }, /*#__PURE__*/React.createElement(Input, {
    value: newChannel.key,
    onChange: v => setNewChannel({
      ...newChannel,
      key: v.toLowerCase().replace(/\s/g, '_')
    }),
    dir: "ltr",
    placeholder: "linkedin"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "آیکون"
  }, /*#__PURE__*/React.createElement(Select, {
    value: newChannel.ic,
    options: channelIconOptions,
    onChange: v => setNewChannel({
      ...newChannel,
      ic: v
    })
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "نام نمایشی",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: newChannel.label,
    onChange: v => setNewChannel({
      ...newChannel,
      label: v
    }),
    placeholder: "لینکدین"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "مقدار (آدرس / شناسه)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: newChannel.val,
    onChange: v => setNewChannel({
      ...newChannel,
      val: v
    }),
    dir: "ltr",
    placeholder: "megraz_official"
  })), /*#__PURE__*/React.createElement(Toggle, {
    checked: newChannel.on,
    onChange: v => setNewChannel({
      ...newChannel,
      on: v
    }),
    label: "فعال از همان ابتدا"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10,
      padding: '16px 20px',
      borderTop: `1px solid ${A.line2}`,
      background: A.bg
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "ghost",
    onClick: () => setAddingChannel(false)
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    onClick: handleAddChannel
  }, "افزودن کانال")))));
};

// ---------------------------------------------------------------------
// FOOTER EDITOR
// ---------------------------------------------------------------------
const AdminPageFooter = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const footerData = SEED.footer_settings || {};
  const [description, setDescription] = React.useState(footerData.description || "نرم‌افزار جامع مدیریت کارگاه‌های خیاطی. از اندازه‌گیری تا تحویل، با شما در هر مرحله.");
  const [demoText, setDemoText] = React.useState(footerData.demo_btn?.text || "درخواست دموی رایگان");
  const [demoLink, setDemoLink] = React.useState(footerData.demo_btn?.link || "/contact");
  const [demoNewTab, setDemoNewTab] = React.useState(footerData.demo_btn?.new_tab || false);
  const [demoShow, setDemoShow] = React.useState(footerData.demo_btn?.show !== false);
  const [copyright, setCopyright] = React.useState(footerData.copyright || "© ۱۴۰۴ مگراز — تمام حقوق محفوظ است.");
  const [creditText, setCreditText] = React.useState(footerData.credit_text || "شرکت چابک پرداز میران");
  const [creditLink, setCreditLink] = React.useState(footerData.credit_link || "https://cpmiran.ir");
  const [creditShow, setCreditShow] = React.useState(footerData.credit_show !== false);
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
      copyright,
      credit_text: creditText,
      credit_link: creditLink,
      credit_show: creditShow,
      menus
    };
    window.saveData('/api/settings/footer', {
      footer_settings: updatedFooter
    }, err => {
      if (!err) {
        alert('تغییرات فوتر با موفقیت منتشر شد.');
        window.SEED.footer_settings = updatedFooter;
      } else {
        alert('خطا در ثبت تغییرات فوتر.');
      }
    });
  };
  const handleAddColumn = () => {
    setMenus([...menus, {
      title: 'عنوان ستون جدید',
      items: []
    }]);
  };
  const handleRemoveColumn = colIndex => {
    if (confirm('آیا از حذف این ستون و تمام منوهای آن مطمئن هستید؟')) {
      setMenus(menus.filter((_, idx) => idx !== colIndex));
    }
  };
  const handleColumnTitleChange = (colIndex, title) => {
    const next = [...menus];
    next[colIndex].title = title;
    setMenus(next);
  };
  const handleAddItem = colIndex => {
    const next = [...menus];
    next[colIndex].items.push({
      label: 'عنوان منو',
      link: '#',
      new_tab: false
    });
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px',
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
    header: "توضیحات و عمومی فوتر"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "توضیحات فوتر",
    hint: "متن کوتاهی که در ستون اول فوتر زیر لوگو نمایش داده می‌شود."
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 3,
    value: description,
    onChange: setDescription
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "نوشته پایین فوتر (کپی‌رایت و اعتبار)"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن کپی‌رایت",
    hint: "جمله‌ای که در پایین‌ترین قسمت فوتر نمایش داده می‌شود."
  }, /*#__PURE__*/React.createElement(Input, {
    value: copyright,
    onChange: setCopyright
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "نام شرکت/سازنده (اعتبار)",
    hint: "در کنار کپی‌رایت با لینک نمایش داده می‌شود."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Input, {
    value: creditText,
    onChange: setCreditText,
    placeholder: "شرکت چابک پرداز میران"
  }), /*#__PURE__*/React.createElement(Input, {
    value: creditLink,
    onChange: setCreditLink,
    dir: "ltr",
    placeholder: "https://cpmiran.ir"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: creditShow,
    onChange: setCreditShow,
    label: "نمایش نام شرکت/سازنده در فوتر"
  })))), /*#__PURE__*/React.createElement(Card, {
    header: "تنظیمات دکمه درخواست دمو"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 12,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن دکمه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: demoText,
    onChange: setDemoText
  })), /*#__PURE__*/React.createElement(Field, {
    label: "لینک دکمه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: demoLink,
    onChange: setDemoLink,
    dir: "ltr"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: demoShow,
    onChange: setDemoShow,
    label: "نمایش دکمه در فوتر"
  }), /*#__PURE__*/React.createElement(Toggle, {
    checked: demoNewTab,
    onChange: setDemoNewTab,
    label: "باز شدن در تب جدید"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      color: A.ink
    }
  }, "ستون‌های منوی فوتر"), /*#__PURE__*/React.createElement(Btn, {
    size: "sm",
    kind: "primary",
    icon: "plus",
    onClick: handleAddColumn
  }, "افزودن ستون منو")), menus.length === 0 ? /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '40px 20px',
      color: A.muted
    }
  }, "هیچ ستون منویی تعریف نشده است. برای افزودن اولین ستون دکمه بالا را بزنید.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, menus.map((col, colIdx) => /*#__PURE__*/React.createElement(Card, {
    key: colIdx,
    padding: 20,
    header: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: A.muted,
        whiteSpace: 'nowrap'
      }
    }, "ستون ", colIdx + 1, ":"), /*#__PURE__*/React.createElement("input", {
      value: col.title,
      onChange: e => handleColumnTitleChange(colIdx, e.target.value),
      style: {
        border: 'none',
        borderBottom: `2px dashed ${A.line}`,
        background: 'transparent',
        fontSize: 14,
        fontWeight: 800,
        color: A.ink,
        padding: '4px 8px',
        outline: 'none',
        width: 200
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement(Btn, {
      size: "sm",
      kind: "outline",
      icon: "plus",
      onClick: () => handleAddItem(colIdx)
    }, "افزودن منو"), /*#__PURE__*/React.createElement("button", {
      onClick: () => handleRemoveColumn(colIdx),
      style: {
        background: 'transparent',
        border: 'none',
        color: A.red,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: 4
      },
      title: "حذف ستون"
    }, /*#__PURE__*/React.createElement(AI, {
      n: "trash",
      size: 16
    })))
  }, col.items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '20px 10px',
      color: A.muted,
      fontSize: 13
    }
  }, "هیچ منویی در این ستون تعریف نشده است.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, col.items.map((item, itemIdx) => /*#__PURE__*/React.createElement("div", {
    key: itemIdx,
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1.5fr 2fr auto auto',
      gap: 10,
      alignItems: 'center',
      padding: '8px 12px',
      background: A.bg,
      borderRadius: 10,
      border: `1px solid ${A.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: A.muted
    }
  }, "عنوان منو"), /*#__PURE__*/React.createElement("input", {
    value: item.label,
    onChange: e => handleItemFieldChange(colIdx, itemIdx, 'label', e.target.value),
    style: {
      padding: '8px 10px',
      borderRadius: 8,
      border: `1px solid ${A.line2}`,
      fontSize: 13,
      background: '#fff',
      outline: 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: A.muted
    }
  }, "لینک مقصد"), /*#__PURE__*/React.createElement("input", {
    value: item.link,
    onChange: e => handleItemFieldChange(colIdx, itemIdx, 'link', e.target.value),
    dir: "ltr",
    style: {
      padding: '8px 10px',
      borderRadius: 8,
      border: `1px solid ${A.line2}`,
      fontSize: 13,
      background: '#fff',
      outline: 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      alignSelf: 'center',
      marginTop: isMobile ? 8 : 16
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    id: `cb-${colIdx}-${itemIdx}`,
    checked: item.new_tab || false,
    onChange: e => handleItemFieldChange(colIdx, itemIdx, 'new_tab', e.target.checked),
    style: {
      width: 16,
      height: 16
    }
  }), /*#__PURE__*/React.createElement("label", {
    htmlFor: `cb-${colIdx}-${itemIdx}`,
    style: {
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 600,
      color: A.ink
    }
  }, "تب جدید")), /*#__PURE__*/React.createElement("button", {
    onClick: () => handleRemoveItem(colIdx, itemIdx),
    style: {
      background: 'transparent',
      border: 'none',
      color: A.red,
      cursor: 'pointer',
      marginTop: isMobile ? 8 : 16,
      display: 'flex',
      alignItems: 'center',
      padding: 8
    },
    title: "حذف منو"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 16
  }))))))))), /*#__PURE__*/React.createElement(SidePreview, {
    onPublish: handlePublish
  }));
};

// ---------------------------------------------------------------------
// Shared bits
// ---------------------------------------------------------------------
function iconRowBtn(color) {
  return {
    width: 30,
    height: 30,
    borderRadius: 8,
    background: 'transparent',
    border: `1px solid ${A.line}`,
    color: color || A.body,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  };
}
const Tabs = ({
  tabs,
  value,
  onChange
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 4,
    padding: 4,
    background: '#fff',
    borderRadius: 12,
    border: `1px solid ${A.line}`,
    marginBottom: 14,
    overflowX: 'auto'
  }
}, tabs.map(t => {
  const active = value === t.k;
  return /*#__PURE__*/React.createElement("button", {
    key: t.k,
    onClick: () => onChange(t.k),
    style: {
      flex: 1,
      minWidth: 100,
      padding: '9px 12px',
      borderRadius: 9,
      border: 'none',
      background: active ? A.blueSft : 'transparent',
      color: active ? A.blue : A.body,
      fontSize: 13,
      fontWeight: 700,
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: t.icon,
    size: 16
  }), t.label);
}));
const SidePreview = ({
  onPublish
}) => /*#__PURE__*/React.createElement("div", {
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
    alignItems: 'center',
    gap: 10,
    marginBottom: 12
  }
}, /*#__PURE__*/React.createElement(Pill, {
  tone: "amber"
}, "پیش‌نویس"), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 11.5,
    color: A.muted,
    fontWeight: 600
  }
}, "آخرین ذخیره: همین حالا")), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 13,
    color: A.body,
    lineHeight: 1.8,
    marginBottom: 14
  }
}, "تغییرات شما به‌صورت خودکار ذخیره می‌شود. برای نمایش روی سایت، پس از بازبینی منتشر کنید."), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8
  }
}, /*#__PURE__*/React.createElement(Btn, {
  kind: "primary",
  full: true,
  icon: "check",
  onClick: onPublish
}, "انتشار تغییرات"), /*#__PURE__*/React.createElement(Btn, {
  kind: "outline",
  full: true,
  icon: "eye"
}, "پیش‌نمایش زنده"), /*#__PURE__*/React.createElement(Btn, {
  kind: "ghost",
  full: true,
  icon: "ext"
}, "باز کردن صفحه روی سایت"))), /*#__PURE__*/React.createElement(Card, {
  header: "تاریخچه نسخه",
  padding: 6
}, [{
  v: 'پیش‌نویس فعلی',
  who: 'علی محمدی',
  ago: 'همین حالا',
  cur: true
}, {
  v: 'نسخهٔ ۱۲',
  who: 'سحر کریمی',
  ago: 'دیروز ۱۴:۲۰'
}, {
  v: 'نسخهٔ ۱۱',
  who: 'علی محمدی',
  ago: '۳ روز پیش'
}, {
  v: 'نسخهٔ ۱۰',
  who: 'سحر کریمی',
  ago: 'هفتهٔ گذشته'
}].map((h, i, arr) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '11px 14px',
    borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: h.cur ? A.green : A.faint,
    flexShrink: 0
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12.5,
    fontWeight: 700,
    color: A.ink
  }
}, h.v), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 11,
    color: A.muted,
    marginTop: 1
  }
}, h.who, " · ", h.ago)), !h.cur && /*#__PURE__*/React.createElement("button", {
  style: {
    background: 'transparent',
    border: 'none',
    color: A.blue,
    cursor: 'pointer',
    fontSize: 11.5,
    fontWeight: 700,
    fontFamily: 'inherit'
  }
}, "بازگردانی")))));

// ---------------------------------------------------------------------
// PRINTER INTERFACE INSTALL GUIDE PAGE EDITOR
// ---------------------------------------------------------------------
const AdminPagePrinterGuide = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const guideData = window.SEED.printer_guide || {};
  const [eyebrow, setEyebrow] = React.useState(guideData.eyebrow || 'راهنمای نصب');
  const [title, setTitle] = React.useState(guideData.title || 'نصب و اجرای رابط پرینتر حرارتی');
  const [subtitle, setSubtitle] = React.useState(guideData.subtitle || 'رابط پرینتر برای اتصال به پرینترهای حرارتی فیش، به یک پیش‌نیاز و اجرای همیشگی با دسترسی مدیر نیاز دارد. این ۴ مرحله را یک‌بار انجام دهید.');
  const [steps, setSteps] = React.useState(guideData.steps || []);
  const [editingStep, setEditingStep] = React.useState(null);
  const [editingStepIdx, setEditingStepIdx] = React.useState(-1);
  const handlePublish = () => {
    window.saveData('/api/pages/printer-guide', {
      eyebrow,
      title,
      subtitle,
      steps
    }, err => {
      if (!err) {
        alert('تغییرات راهنمای پرینتر با موفقیت منتشر شد.');
        window.SEED.printer_guide = {
          eyebrow,
          title,
          subtitle,
          steps
        };
      } else {
        alert('خطا در ثبت تغییرات.');
      }
    });
  };
  const handleSaveStep = () => {
    if (!editingStep.title) {
      alert('عنوان مرحله الزامی است.');
      return;
    }

    // Clean lists
    const cleanedList = (editingStep.list || []).filter(item => item && item.trim() !== '');
    const updatedStep = {
      ...editingStep,
      list: cleanedList
    };
    if (editingStepIdx === -1) {
      // New Step
      setSteps([...steps, updatedStep]);
    } else {
      // Edit Step
      setSteps(steps.map((x, idx) => idx === editingStepIdx ? updatedStep : x));
    }
    setEditingStep(null);
    setEditingStepIdx(-1);
  };
  const handleDeleteStep = index => {
    if (!confirm('آیا از حذف این مرحله اطمینان دارید؟')) return;
    setSteps(steps.filter((_, idx) => idx !== index));
  };
  const moveStep = (index, direction) => {
    const newSteps = [...steps];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= steps.length) return;
    const temp = newSteps[index];
    newSteps[index] = newSteps[targetIndex];
    newSteps[targetIndex] = temp;
    setSteps(newSteps);
  };
  const openNewStep = () => {
    setEditingStep({
      title: '',
      description: '',
      alertText: '',
      alertLinkText: '',
      alertLinkUrl: '',
      btnText: '',
      btnLink: '',
      list: [],
      noteText: ''
    });
    setEditingStepIdx(-1);
  };
  const openEditStep = (step, index) => {
    setEditingStep({
      ...step
    });
    setEditingStepIdx(index);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px',
      gap: 18,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Card, {
    header: "سربرگ و عنوان صفحه",
    padding: 18
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "پیش‌عنوان (Eyebrow)",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: eyebrow,
    onChange: setEyebrow,
    placeholder: "مثال: راهنمای نصب"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان اصلی صفحه (Title)",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: title,
    onChange: setTitle,
    placeholder: "مثال: نصب و اجرای رابط پرینتر حرارتی"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه صفحه (Subtitle)",
    required: true
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: subtitle,
    onChange: setSubtitle,
    rows: 3,
    placeholder: "توضیح کوتاهی درباره مراحل نصب بنویسید..."
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 18
    }
  }), /*#__PURE__*/React.createElement(Card, {
    header: "مراحل راهنمای نصب",
    padding: 18,
    right: /*#__PURE__*/React.createElement(Btn, {
      kind: "outline",
      size: "sm",
      icon: "plus",
      onClick: openNewStep
    }, "افزودن مرحله جدید")
  }, steps.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '40px 0',
      color: A.muted,
      fontSize: 13.5
    }
  }, "هیچ مرحله‌ای ثبت نشده است. با دکمه بالا یک مرحله اضافه کنید.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, steps.map((step, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '12px 16px',
      borderRadius: 12,
      border: `1.5px solid ${A.line}`,
      background: '#fff',
      transition: 'border-color .15s'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      background: A.blueSft,
      color: A.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 800,
      fontSize: 14
    }
  }, idx + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, step.title), step.description && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: A.muted,
      marginTop: 4,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, step.description)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => moveStep(idx, -1),
    disabled: idx === 0,
    style: {
      border: 'none',
      background: 'none',
      color: idx === 0 ? A.faint : A.ink2,
      cursor: idx === 0 ? 'default' : 'pointer',
      padding: 4
    },
    title: "انتقال به بالا"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 16,
    style: {
      transform: 'rotate(180deg)'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => moveStep(idx, 1),
    disabled: idx === steps.length - 1,
    style: {
      border: 'none',
      background: 'none',
      color: idx === steps.length - 1 ? A.faint : A.ink2,
      cursor: idx === steps.length - 1 ? 'default' : 'pointer',
      padding: 4
    },
    title: "انتقال به پایین"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "chev-d",
    size: 16
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => openEditStep(step, idx),
    style: {
      border: 'none',
      background: 'none',
      color: A.blue,
      cursor: 'pointer',
      padding: 4
    },
    title: "ویرایش مرحله"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "pen",
    size: 16
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => handleDeleteStep(idx),
    style: {
      border: 'none',
      background: 'none',
      color: A.red,
      cursor: 'pointer',
      padding: 4
    },
    title: "حذف مرحله"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 16
  })))))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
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
      alignItems: 'center',
      gap: 10,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: A.greenSft,
      color: A.green,
      fontSize: 11.5,
      fontWeight: 700,
      padding: '2px 8px',
      borderRadius: 999
    }
  }, "فعال در سایت"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      fontWeight: 600
    }
  }, "آخرین ذخیره: همین حالا")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: A.body,
      lineHeight: 1.8,
      marginBottom: 14
    }
  }, "تغییرات شما پس از ذخیره، به‌صورت مستقیم روی صفحه راهنمای نصب پرینتر در سایت منتشر می‌شوند."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    full: true,
    icon: "check",
    onClick: handlePublish
  }, "ذخیره و انتشار تغییرات"), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    full: true,
    icon: "ext",
    onClick: () => window.open('/printer-guide')
  }, "مشاهده صفحه در سایت"))))), editingStep && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(11,16,32,.55)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement(Card, {
    header: editingStepIdx === -1 ? 'افزودن مرحله جدید' : `ویرایش مرحله ${editingStepIdx + 1}`,
    padding: 20,
    style: {
      width: '100%',
      maxWidth: 640,
      maxHeight: '90vh',
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عنوان مرحله",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingStep.title,
    onChange: val => setEditingStep({
      ...editingStep,
      title: val
    }),
    placeholder: "مثال: دانلود رابط پرینتر"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه مرحله"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: editingStep.description,
    onChange: val => setEditingStep({
      ...editingStep,
      description: val
    }),
    rows: 2,
    placeholder: "توضیحاتی برای این مرحله بنویسید..."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1.5px solid ${A.line2}`,
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "دکمه اقدام (Call to Action)",
    hint: "اختیاری - برای افزودن لینک دانلود یا اقدام خاص"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن دکمه"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingStep.btnText || '',
    onChange: val => setEditingStep({
      ...editingStep,
      btnText: val
    }),
    placeholder: "مثال: دانلود رابط پرینتر"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "لینک دکمه (آدرس یا #)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingStep.btnLink || '',
    onChange: val => setEditingStep({
      ...editingStep,
      btnLink: val
    }),
    placeholder: "مثال: #"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1.5px solid ${A.line2}`,
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "باکس هشدار یا راهنمایی (Alert Box)",
    hint: "اختیاری - نمایش یک باکس نارنجی رنگ هشدار"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "متن هشدار"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: editingStep.alertText || '',
    onChange: val => setEditingStep({
      ...editingStep,
      alertText: val
    }),
    rows: 2,
    placeholder: "متن هشدار یا راهنما..."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن لینک در هشدار"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingStep.alertLinkText || '',
    onChange: val => setEditingStep({
      ...editingStep,
      alertLinkText: val
    }),
    placeholder: "مثال: این راهنما"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "لینک هشدار"
  }, /*#__PURE__*/React.createElement(Input, {
    value: editingStep.alertLinkUrl || '',
    onChange: val => setEditingStep({
      ...editingStep,
      alertLinkUrl: val
    }),
    placeholder: "مثال: /prereq-guide"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1.5px solid ${A.line2}`,
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "لیست کارهای مرحله (List Items)",
    hint: "اختیاری - لیست گام‌به‌گام کارهایی که در این مرحله باید انجام شود"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginBottom: 8
    }
  }, (editingStep.list || []).map((item, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: A.blueSft,
      color: A.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 11,
      fontWeight: 700
    }
  }, idx + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Input, {
    value: item,
    onChange: val => {
      const newList = [...editingStep.list];
      newList[idx] = val;
      setEditingStep({
        ...editingStep,
        list: newList
      });
    },
    placeholder: `مورد ${idx + 1}`
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const newList = editingStep.list.filter((_, i) => i !== idx);
      setEditingStep({
        ...editingStep,
        list: newList
      });
    },
    style: {
      border: 'none',
      background: 'none',
      color: A.red,
      cursor: 'pointer',
      padding: 4
    },
    title: "حذف مورد"
  }, /*#__PURE__*/React.createElement(AI, {
    n: "trash",
    size: 16
  }))))), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    size: "sm",
    icon: "plus",
    onClick: () => setEditingStep({
      ...editingStep,
      list: [...(editingStep.list || []), '']
    })
  }, "افزودن مورد به لیست")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1.5px solid ${A.line2}`,
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "یادداشت امنیتی/پایانی (Shield Note)",
    hint: "اختیاری - نمایش یک کادر آبی رنگ به همراه آیکون سپر"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "متن یادداشت"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: editingStep.noteText || '',
    onChange: val => setEditingStep({
      ...editingStep,
      noteText: val
    }),
    rows: 2,
    placeholder: "متن یادداشت..."
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end',
      marginTop: 20,
      paddingTop: 14,
      borderTop: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    onClick: () => {
      setEditingStep(null);
      setEditingStepIdx(-1);
    }
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    onClick: handleSaveStep
  }, "تایید و ذخیره مرحله")))));
};

// ---------------------------------------------------------------------
// PREREQ GUIDE PAGE EDITOR
// ---------------------------------------------------------------------
const AdminPagePrereqGuide = () => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const data = window.SEED.prereq_guide || {};
  const [eyebrow, setEyebrow] = React.useState(data.eyebrow || 'رفع خطای اجرا');
  const [title, setTitle] = React.useState(data.title || 'با این خطا هنگام باز کردن مگراز مواجه شدید؟');
  const [subtitle, setSubtitle] = React.useState(data.subtitle || 'نسخه‌ی ویندوز و رابط پرینتر مگراز به یک پیش‌نیاز نیاز دارند. اگر نصب نشده باشد، برنامه با پیغام زیر باز نمی‌شود.');
  const [step1Title, setStep1Title] = React.useState(data.step1?.title || 'پیش‌نیاز را دانلود و نصب کنید');
  const [step1Desc, setStep1Desc] = React.useState(data.step1?.description || 'دلیل این خطا نبود «Microsoft .NET Desktop Runtime ۶» روی سیستم شماست. آن را دانلود کرده و فایل نصب را اجرا کنید؛ نصب کمتر از یک دقیقه طول می‌کشد.');
  const [step1BtnText, setStep1BtnText] = React.useState(data.step1?.btnText || 'دانلود پیش‌نیاز (۵۶ مگابایت)');
  const [step1BtnLink, setStep1BtnLink] = React.useState(data.step1?.btnLink || '#');
  const [step2Title, setStep2Title] = React.useState(data.step2?.title || 'مگراز را دوباره باز کنید');
  const [step2Desc, setStep2Desc] = React.useState(data.step2?.description || 'بعد از پایان نصب پیش‌نیاز، دوباره برنامه‌ی ویندوز یا رابط پرینتر را اجرا کنید. این بار باید بدون خطا باز شود.');
  const [infoText, setInfoText] = React.useState(data.infoText || 'رابط پرینتر علاوه بر این پیش‌نیاز، به دسترسی مدیر (Run as administrator) هم نیاز دارد. برای راهنمای کامل نصب و اجرای آن، این صفحه را ببینید.');
  const [infoLinkText, setInfoLinkText] = React.useState(data.infoLinkText || 'این صفحه');
  const [infoLinkUrl, setInfoLinkUrl] = React.useState(data.infoLinkUrl || '/printer-guide');
  const handlePublish = () => {
    const payload = {
      eyebrow,
      title,
      subtitle,
      step1: {
        title: step1Title,
        description: step1Desc,
        btnText: step1BtnText,
        btnLink: step1BtnLink
      },
      step2: {
        title: step2Title,
        description: step2Desc
      },
      infoText,
      infoLinkText,
      infoLinkUrl
    };
    window.saveData('/api/pages/prereq-guide', payload, err => {
      if (!err) {
        alert('تغییرات راهنمای پیش‌نیاز با موفقیت منتشر شد.');
        window.SEED.prereq_guide = payload;
      } else {
        alert('خطا در ثبت تغییرات.');
      }
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 360px',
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
    header: "سربرگ صفحه",
    padding: 18
  }, /*#__PURE__*/React.createElement(Field, {
    label: "پیش‌عنوان (Eyebrow)"
  }, /*#__PURE__*/React.createElement(Input, {
    value: eyebrow,
    onChange: setEyebrow,
    placeholder: "مثال: رفع خطای اجرا"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "عنوان اصلی",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: title,
    onChange: setTitle,
    placeholder: "عنوان صفحه"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح کوتاه"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: subtitle,
    onChange: setSubtitle,
    rows: 3
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "مرحله ۱ — دانلود و نصب پیش‌نیاز",
    padding: 18
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عنوان مرحله",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: step1Title,
    onChange: setStep1Title
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: step1Desc,
    onChange: setStep1Desc,
    rows: 3
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن دکمه دانلود"
  }, /*#__PURE__*/React.createElement(Input, {
    value: step1BtnText,
    onChange: setStep1BtnText,
    placeholder: "مثال: دانلود پیش‌نیاز (۵۶ مگابایت)"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "لینک دکمه دانلود"
  }, /*#__PURE__*/React.createElement(Input, {
    value: step1BtnLink,
    onChange: setStep1BtnLink,
    dir: "ltr",
    placeholder: "# یا آدرس فایل"
  })))), /*#__PURE__*/React.createElement(Card, {
    header: "مرحله ۲ — باز کردن مجدد مگراز",
    padding: 18
  }, /*#__PURE__*/React.createElement(Field, {
    label: "عنوان مرحله",
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    value: step2Title,
    onChange: setStep2Title
  })), /*#__PURE__*/React.createElement(Field, {
    label: "توضیح"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: step2Desc,
    onChange: setStep2Desc,
    rows: 3
  }))), /*#__PURE__*/React.createElement(Card, {
    header: "کادر راهنمایی پایین صفحه",
    padding: 18
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن کادر اطلاعات",
    hint: "متن کامل را بنویسید — لینک درون‌متنی جداگانه تعریف می‌شود."
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: infoText,
    onChange: setInfoText,
    rows: 3
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "متن لینک درون‌متنی",
    hint: "این متن باید داخل متن بالا وجود داشته باشد"
  }, /*#__PURE__*/React.createElement(Input, {
    value: infoLinkText,
    onChange: setInfoLinkText,
    placeholder: "مثال: این صفحه"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "آدرس لینک"
  }, /*#__PURE__*/React.createElement(Input, {
    value: infoLinkUrl,
    onChange: setInfoLinkUrl,
    dir: "ltr",
    placeholder: "مثال: /printer-guide"
  }))))), /*#__PURE__*/React.createElement("div", {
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
      alignItems: 'center',
      gap: 10,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: A.greenSft,
      color: A.green,
      fontSize: 11.5,
      fontWeight: 700,
      padding: '2px 8px',
      borderRadius: 999
    }
  }, "فعال در سایت"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      fontWeight: 600
    }
  }, "آخرین ذخیره: همین حالا")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: A.body,
      lineHeight: 1.8,
      marginBottom: 14
    }
  }, "تغییرات پس از ذخیره روی صفحه راهنمای پیش‌نیاز نصب منتشر می‌شوند."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    full: true,
    icon: "check",
    onClick: handlePublish
  }, "ذخیره و انتشار تغییرات"), /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    full: true,
    icon: "ext",
    onClick: () => window.open('/prereq-guide')
  }, "مشاهده صفحه در سایت")))));
};
window.AdminPageHome = AdminPageHome;
window.AdminPageAbout = AdminPageAbout;
window.AdminPageContact = AdminPageContact;
window.AdminPagePrinterGuide = AdminPagePrinterGuide;
window.AdminPagePrereqGuide = AdminPagePrereqGuide;
window.AdminPageFooter = AdminPageFooter;
window.AdminTabs = Tabs;
window.AdminSidePreview = SidePreview;
window.AdminSectionHead = SectionHead;
window.AdminIconRowBtn = iconRowBtn;

// ---------------------------------------------------------------------
// HERO MEDIA PICKER MODAL
// ---------------------------------------------------------------------
const HeroMediaPickerModal = ({
  isOpen,
  onClose,
  onSelect,
  mediaList = []
}) => {
  const [search, setSearch] = React.useState('');
  const [selectedItem, setSelectedItem] = React.useState(null);
  React.useEffect(() => {
    if (isOpen) {
      setSelectedItem(null);
      setSearch('');
    }
  }, [isOpen]);
  if (!isOpen) return null;

  // Filter only images from the media list
  const images = (mediaList || []).filter(m => {
    const nameStr = m.name || '';
    const matchesSearch = nameStr.toLowerCase().includes(search.toLowerCase());
    const isImage = m.type === 'image' || ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].some(ext => nameStr.toLowerCase().endsWith(ext));
    return matchesSearch && isImage;
  });
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 3000,
      background: 'rgba(11,16,32,.6)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: 600,
      background: '#fff',
      color: '#0B1020',
      borderRadius: 20,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '85vh',
      boxShadow: '0 30px 80px -20px rgba(11,16,32,.5)'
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
      fontWeight: 800
    }
  }, "انتخاب تصویر از کتابخانه رسانه"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      border: 'none',
      cursor: 'pointer',
      background: '#EEF2FE',
      color: '#7A8499',
      fontSize: 16,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, "✕")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "جستجو در تصاویر…",
    value: search,
    onChange: setSearch
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      minHeight: 280,
      padding: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
      gap: 12
    }
  }, images.map(img => {
    const imgUrl = img.name.startsWith('http') || img.name.startsWith('/uploads/') ? img.name : `/uploads/${img.name}`;
    const isSel = selectedItem && selectedItem.id === img.id;
    return /*#__PURE__*/React.createElement("button", {
      key: img.id,
      onClick: () => setSelectedItem(img),
      style: {
        background: 'transparent',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        aspectRatio: '1 / 1',
        borderRadius: 10,
        overflow: 'hidden',
        border: isSel ? '3px solid #3D6FF5' : '1px solid #E6E8EF',
        background: '#F5F7FB',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: imgUrl,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }
    })), /*#__PURE__*/React.createElement("div", {
      dir: "ltr",
      style: {
        fontSize: 11,
        color: '#2A2F45',
        marginTop: 4,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        width: '100%',
        padding: '0 4px',
        textAlign: 'center',
        fontFamily: '"JetBrains Mono", monospace'
      }
    }, img.name));
  }), images.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      textAlign: 'center',
      padding: '48px 0',
      color: '#7A8499',
      fontSize: 13
    }
  }, "هیچ تصویری یافت نشد. می‌توانید از بخش کتابخانه رسانه تصاویر جدید آپلود کنید."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10,
      marginTop: 20,
      borderTop: '1px solid #EEF0F6',
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    onClick: onClose
  }, "انصراف"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    disabled: !selectedItem,
    onClick: () => {
      if (selectedItem) {
        const imgUrl = selectedItem.name.startsWith('http') || selectedItem.name.startsWith('/uploads/') ? selectedItem.name : `/uploads/${selectedItem.name}`;
        onSelect(imgUrl);
        onClose();
      }
    }
  }, "تایید و انتخاب"))));
};