// BLOG TEASER — "from the blog" section embedded in the landing page
// (both desktop and mobile). Reads the 3 latest posts from BLOG_POSTS.

const BlogTeaser = ({
  isMobile
}) => {
  const lang = window.useMegrazLang ? window.useMegrazLang() : 'fa';
  const postsList = window.SEED?.posts || window.BLOG_POSTS || BLOG_POSTS;
  const posts = postsList.slice(0, 3);
  const wrap = isMobile ? {
    maxWidth: 520,
    margin: '0 auto',
    padding: '0 20px'
  } : {
    maxWidth: 1240,
    margin: '0 auto',
    padding: '0 32px'
  };
  const BLOG_CAT_KEY_MAP_LOCAL = {
    'همه': 'blog.filter.all',
    'مدیریت کارگاه': 'blog.cat.workshop',
    'فروش و بازاریابی': 'blog.cat.sales',
    'آموزش نرم‌افزار': 'blog.cat.software',
    'حسابداری': 'blog.cat.accounting'
  };
  const Card = ({
    p
  }) => {
    const imageUrl = p.featured_image ? p.featured_image.startsWith('/') || p.featured_image.startsWith('http') ? p.featured_image : `/uploads/${p.featured_image}` : '';
    const catRaw = p.category || p.cat;
    const catLabel = BLOG_CAT_KEY_MAP_LOCAL[catRaw] ? window.t(BLOG_CAT_KEY_MAP_LOCAL[catRaw]) : catRaw;
    return /*#__PURE__*/React.createElement("a", {
      href: `/blog?post=${p.slug}`,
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
        height: isMobile ? 150 : 170,
        background: imageUrl ? `url(${imageUrl}) center/cover no-repeat` : p.color || BRAND.blueSoft,
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        padding: 16
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: 14,
        insetInlineStart: 14,
        background: 'rgba(255,255,255,.9)',
        color: BRAND.ink,
        fontSize: 11,
        fontWeight: 700,
        padding: '5px 11px',
        borderRadius: 999
      }
    }, catLabel), !imageUrl && /*#__PURE__*/React.createElement("svg", {
      style: {
        position: 'absolute',
        bottom: -10,
        insetInlineEnd: -6,
        opacity: .14
      },
      width: "110",
      height: "110",
      viewBox: "0 0 64 64"
    }, /*#__PURE__*/React.createElement(LogoMark, {
      size: 110,
      color: BRAND.ink
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: 18,
        fontWeight: 800,
        letterSpacing: '-0.02em',
        lineHeight: 1.3,
        margin: 0
      }
    }, p.title), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13.5,
        color: BRAND.muted,
        lineHeight: 1.7,
        margin: '10px 0 0',
        flex: 1
      }
    }, p.excerpt), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginTop: 16,
        fontSize: 12,
        color: BRAND.muted
      }
    }, /*#__PURE__*/React.createElement("span", null, p.date || p.date_text), /*#__PURE__*/React.createElement("span", null, "·"), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "history",
      size: 13
    }), " ", p.read || p.read_time))));
  };
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: isMobile ? '56px 0' : '120px 0',
      background: '#FAFBFD',
      borderTop: `1px solid ${BRAND.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: isMobile ? 'flex-start' : 'flex-end',
      justifyContent: 'space-between',
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? 16 : 0,
      marginBottom: isMobile ? 28 : 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-block',
      padding: '6px 14px',
      background: BRAND.blueSoft,
      color: BRAND.blue,
      fontSize: 12.5,
      fontWeight: 700,
      borderRadius: 999,
      marginBottom: isMobile ? 14 : 20
    }
  }, window.t('blog.teaser.label')), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 29 : 50,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0,
      lineHeight: 1.1
    }
  }, window.t('blog.teaser.heading')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: isMobile ? 14.5 : 16,
      color: BRAND.muted,
      marginTop: 12,
      lineHeight: 1.7
    }
  }, window.t('blog.teaser.sub'))), /*#__PURE__*/React.createElement("a", {
    href: "/blog",
    style: {
      background: BRAND.ink,
      color: '#fff',
      padding: isMobile ? '13px 22px' : '14px 22px',
      borderRadius: 999,
      fontSize: 14,
      fontWeight: 700,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      flexShrink: 0,
      alignSelf: isMobile ? 'stretch' : 'auto',
      justifyContent: 'center'
    }
  }, window.t('blog.teaser.viewall'), " ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)',
      gap: isMobile ? 16 : 24
    }
  }, posts.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.slug,
    p: p
  })))));
};
window.BlogTeaser = BlogTeaser;