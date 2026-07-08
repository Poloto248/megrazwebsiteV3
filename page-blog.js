// BLOG LISTING PAGE — responsive grid of articles with category filter.

// Map static Persian category names to translation keys
const BLOG_CAT_KEY_MAP = {
  'همه': 'blog.filter.all',
  'مدیریت کارگاه': 'blog.cat.workshop',
  'فروش و بازاریابی': 'blog.cat.sales',
  'آموزش نرم‌افزار': 'blog.cat.software',
  'حسابداری': 'blog.cat.accounting'
};
const BlogCard = ({
  post,
  isMobile,
  large
}) => {
  const imageUrl = post.featured_image ? post.featured_image.startsWith('/') || post.featured_image.startsWith('http') ? post.featured_image : `/uploads/${post.featured_image}` : '';
  const catRaw = post.category || post.cat;
  const catKey = BLOG_CAT_KEY_MAP[catRaw];
  const catLabel = catKey ? window.t(catKey) : catRaw;
  return /*#__PURE__*/React.createElement("a", {
    href: `/blog?post=${post.slug}`,
    className: "mg-blog-card",
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 18,
      overflow: 'hidden',
      textDecoration: 'none',
      color: BRAND.ink,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: large && !isMobile ? 260 : 170,
      background: imageUrl ? `url(${imageUrl}) center/cover no-repeat` : post.color || BRAND.blueSoft,
      position: 'relative',
      display: 'flex',
      alignItems: 'flex-end',
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 16,
      insetInlineStart: 16,
      background: 'rgba(255,255,255,.9)',
      color: BRAND.ink,
      fontSize: 11.5,
      fontWeight: 700,
      padding: '5px 12px',
      borderRadius: 999
    }
  }, catLabel), !imageUrl && /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      bottom: -10,
      insetInlineEnd: -6,
      opacity: .14
    },
    width: "120",
    height: "120",
    viewBox: "0 0 64 64"
  }, /*#__PURE__*/React.createElement(LogoMark, {
    size: 120,
    color: BRAND.ink
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: large && !isMobile ? '26px 28px' : '18px 20px',
      display: 'flex',
      flexDirection: 'column',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: large && !isMobile ? 26 : 18,
      fontWeight: 800,
      letterSpacing: '-0.02em',
      lineHeight: 1.3,
      margin: 0
    }
  }, post.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: large && !isMobile ? 15.5 : 13.5,
      color: BRAND.muted,
      lineHeight: 1.7,
      margin: '10px 0 0',
      flex: 1
    }
  }, post.excerpt), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 18,
      fontSize: 12,
      color: BRAND.muted
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: '50%',
      background: BRAND.blueSoft,
      color: BRAND.blue,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 11,
      fontWeight: 800
    }
  }, "م"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: BRAND.ink2
    }
  }, post.author), /*#__PURE__*/React.createElement("span", null, "·"), /*#__PURE__*/React.createElement("span", null, post.date || post.date_text), /*#__PURE__*/React.createElement("span", {
    style: {
      marginInlineStart: 'auto',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "history",
    size: 13
  }), " ", post.read || post.read_time))));
};
const BlogListPage = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const dir = window.getLangDir(lang);

  // 1. Initialize category state from URL query parameter if present
  const [cat, setCat] = React.useState(() => {
    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get('category');
    if (urlCat) {
      // Find category by slug or name
      const found = (window.SEED?.categories || []).find(c => c.slug === urlCat || c.name === urlCat);
      return found ? found.name : 'همه';
    }
    return 'همه';
  });

  // 2. Sync category state change back to the URL
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (cat === 'همه') {
      params.delete('category');
    } else {
      const found = (window.SEED?.categories || []).find(c => c.name === cat);
      params.set('category', found ? found.slug : cat);
    }
    const newSearch = params.toString();
    const newUrl = window.location.pathname + (newSearch ? '?' + newSearch : '');
    window.history.replaceState(null, '', newUrl);
  }, [cat]);

  // 3. Update SEO Meta tags for the category dynamically in the client
  React.useEffect(() => {
    if (cat === 'همه') {
      // Restore default seo settings
      document.title = window.SEED?.seo?.title || "بلاگ مگراز — مقاله‌ها و راهنمای کارگاه خیاطی";
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', window.SEED?.seo?.description || "مقاله‌ها و راهنماهای کاربردی درباره‌ی مدیریت، فروش، حسابداری و دیجیتالی‌کردن کارگاه خیاطی با مگراز.");
      }
      let metaKeys = document.querySelector('meta[name="keywords"]');
      if (metaKeys) {
        metaKeys.setAttribute('content', window.SEED?.seo?.keywords || "خیاطی, مدیریت خیاطی, دفتر اندازه, پارچه");
      }
    } else {
      const found = (window.SEED?.categories || []).find(c => c.name === cat);
      if (found) {
        document.title = found.seo_title || `${found.name} — بلاگ مگراز`;
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute('content', found.seo_description || found.description || `مطالب آموزشی درباره دسته‌بندی ${found.name}`);
        }
        let metaKeys = document.querySelector('meta[name="keywords"]');
        if (metaKeys) {
          metaKeys.setAttribute('content', found.seo_keywords || `${found.name}, خیاطی, مگراز`);
        }
      }
    }
  }, [cat]);
  const postsList = window.SEED?.posts || window.BLOG_POSTS || BLOG_POSTS;
  const categoriesList = window.SEED?.categories ? ['همه', ...window.SEED.categories.map(c => c.name)] : window.BLOG_CATEGORIES || BLOG_CATEGORIES;
  const filtered = cat === 'همه' ? postsList : postsList.filter(p => p.category === cat || p.cat === cat);
  const featured = filtered.find(p => p.featured) || filtered[0];
  const rest = filtered.filter(p => p !== featured);
  const wrap = {
    maxWidth: 1240,
    margin: '0 auto',
    padding: isMobile ? '0 20px' : '0 32px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      background: '#fff',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      direction: dir,
      color: BRAND.ink,
      letterSpacing: '-0.01em',
      overflowX: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    active: "blog"
  }), /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: window.t('blog.eyebrow'),
    title: window.t('blog.hero.title'),
    subtitle: window.t('blog.hero.subtitle'),
    isMobile: isMobile
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 28 : 44
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      justifyContent: isMobile ? 'flex-start' : 'center',
      overflowX: isMobile ? 'auto' : 'visible'
    }
  }, categoriesList.map(c => {
    const transKey = BLOG_CAT_KEY_MAP[c];
    const label = transKey ? window.t(transKey) : c;
    return /*#__PURE__*/React.createElement("button", {
      key: c,
      onClick: () => setCat(c),
      className: cat === c ? 'mg-cat-btn mg-cat-active' : 'mg-cat-btn',
      style: {
        padding: '9px 16px',
        borderRadius: 999,
        fontSize: 13.5,
        fontWeight: 700,
        cursor: 'pointer',
        border: `1px solid ${cat === c ? BRAND.ink : BRAND.line}`,
        background: cat === c ? BRAND.ink : '#fff',
        color: cat === c ? '#fff' : BRAND.ink2,
        fontFamily: 'inherit',
        whiteSpace: 'nowrap',
        flexShrink: 0
      }
    }, label);
  }))), featured && /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 24 : 40
    }
  }, /*#__PURE__*/React.createElement(BlogCard, {
    post: featured,
    isMobile: isMobile,
    large: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: 24,
      paddingBottom: isMobile ? 56 : 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)',
      gap: isMobile ? 16 : 24
    }
  }, rest.map(p => /*#__PURE__*/React.createElement(BlogCard, {
    key: p.slug,
    post: p,
    isMobile: isMobile
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingBottom: isMobile ? 56 : 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: BRAND.blueTint,
      border: `1px solid ${BRAND.line}`,
      borderRadius: 22,
      padding: isMobile ? '28px 22px' : '40px 48px',
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: isMobile ? 'stretch' : 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: isMobile ? 22 : 28,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0
    }
  }, window.t('blog.newsletter.heading')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14.5,
      color: BRAND.muted,
      margin: '8px 0 0',
      lineHeight: 1.7
    }
  }, window.t('blog.newsletter.sub'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: window.t('blog.newsletter.placeholder'),
    style: {
      flex: 1,
      minWidth: isMobile ? 0 : 220,
      padding: '13px 16px',
      borderRadius: 12,
      border: `1px solid ${BRAND.line}`,
      fontFamily: 'inherit',
      fontSize: 14,
      direction: 'ltr',
      textAlign: 'right',
      background: '#fff'
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "mg-form-btn",
    style: {
      background: BRAND.blue,
      color: '#fff',
      border: 'none',
      borderRadius: 12,
      padding: '13px 22px',
      fontSize: 14,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer',
      whiteSpace: 'nowrap'
    }
  }, window.t('blog.newsletter.btn'))))), /*#__PURE__*/React.createElement(SiteFooter, null));
};
Object.assign(window, {
  BlogListPage,
  BlogCard
});