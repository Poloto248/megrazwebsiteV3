// SINGLE ARTICLE PAGE — reads ?post=<slug>, renders body blocks,
// shows related posts. Responsive.

const ArticleBlock = ({
  block,
  isMobile
}) => {
  if (block.t === 'p') return /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: isMobile ? 16.5 : 18,
      lineHeight: 1.95,
      color: BRAND.ink2,
      margin: '0 0 22px'
    }
  }, block.v);
  if (block.t === 'h2') return /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 24 : 30,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      lineHeight: 1.25,
      margin: '40px 0 18px',
      color: BRAND.ink
    }
  }, block.v);
  if (block.t === 'ul') return /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: '0 0 22px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, block.v.map((li, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 11,
      fontSize: isMobile ? 16 : 17.5,
      lineHeight: 1.7,
      color: BRAND.ink2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 19,
    color: BRAND.blue
  })), li)));
  if (block.t === 'quote') return /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: '0 0 26px',
      padding: isMobile ? '20px 22px' : '26px 30px',
      background: BRAND.blueTint,
      borderInlineStart: `4px solid ${BRAND.blue}`,
      borderRadius: 14,
      fontSize: isMobile ? 18 : 21,
      fontWeight: 700,
      lineHeight: 1.6,
      color: BRAND.ink,
      letterSpacing: '-0.02em'
    }
  }, "«", block.v, "»");
  return null;
};
const ArticlePage = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const dir = window.getLangDir(lang);
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('post');
  const postsList = window.SEED?.posts || window.BLOG_POSTS || BLOG_POSTS;
  const post = postsList.find(p => p.slug === slug) || postsList[0];
  const related = postsList.filter(p => p.slug !== post.slug).slice(0, 3);
  React.useEffect(() => {
    if (post) {
      document.title = post.seo_title || post.title + " — بلاگ مگراز";
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', post.seo_description || post.excerpt || "مقاله‌ای از بلاگ مگراز درباره‌ی مدیریت و رشد کارگاه خیاطی.");
      }
      let metaKeys = document.querySelector('meta[name="keywords"]');
      if (metaKeys) {
        metaKeys.setAttribute('content', post.seo_keywords || "");
      }
    }
  }, [post]);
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
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      padding: isMobile ? '40px 20px 0' : '64px 32px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      color: BRAND.muted,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "/blog",
    style: {
      color: BRAND.blue,
      textDecoration: 'none',
      fontWeight: 700,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow",
    size: 15
  }), " بلاگ"), /*#__PURE__*/React.createElement("span", null, "/"), /*#__PURE__*/React.createElement("span", null, post.category || post.cat)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: isMobile ? 32 : 50,
      fontWeight: 800,
      letterSpacing: '-0.04em',
      lineHeight: 1.12,
      margin: 0,
      color: BRAND.ink,
      textWrap: 'balance'
    }
  }, post.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginTop: 24,
      fontSize: 13.5,
      color: BRAND.muted
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: BRAND.blueSoft,
      color: BRAND.blue,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 14,
      fontWeight: 800
    }
  }, "م"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: BRAND.ink
    }
  }, post.author), /*#__PURE__*/React.createElement("span", null, "·"), /*#__PURE__*/React.createElement("span", null, post.date || post.date_text), /*#__PURE__*/React.createElement("span", null, "·"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "history",
    size: 14
  }), " ", post.read || post.read_time, " مطالعه"))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 900,
      margin: '0 auto',
      padding: isMobile ? '28px 20px 0' : '40px 32px 0'
    }
  }, (() => {
    const coverImageUrl = post.featured_image ? post.featured_image.startsWith('/') || post.featured_image.startsWith('http') ? post.featured_image : `/uploads/${post.featured_image}` : '';
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: isMobile ? 200 : 360,
        borderRadius: isMobile ? 18 : 24,
        background: coverImageUrl ? `url(${coverImageUrl}) center/cover no-repeat` : post.color || BRAND.blueSoft,
        position: 'relative',
        overflow: 'hidden',
        border: `1px solid ${BRAND.line}`
      }
    }, !coverImageUrl && /*#__PURE__*/React.createElement("svg", {
      style: {
        position: 'absolute',
        bottom: -30,
        insetInlineEnd: -20,
        opacity: .16
      },
      width: "280",
      height: "280",
      viewBox: "0 0 64 64"
    }, /*#__PURE__*/React.createElement(LogoMark, {
      size: 280,
      color: BRAND.ink
    })));
  })()), /*#__PURE__*/React.createElement("article", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      padding: isMobile ? '32px 20px 0' : '52px 32px 0'
    }
  }, post.body && Array.isArray(post.body) ? post.body.map((b, i) => {
    if (b.t === 'html') {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        className: "ql-editor-content",
        dangerouslySetInnerHTML: {
          __html: b.v
        }
      });
    }
    return /*#__PURE__*/React.createElement(ArticleBlock, {
      key: i,
      block: b,
      isMobile: isMobile
    });
  }) : /*#__PURE__*/React.createElement("div", {
    className: "ql-editor-content",
    dangerouslySetInnerHTML: {
      __html: post.body || ''
    }
  }), post.tags && post.tags.split(',').map(t => t.trim()).filter(Boolean).length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 24,
      marginBottom: 12
    }
  }, post.tags.split(',').map(t => t.trim()).filter(Boolean).map(tag => /*#__PURE__*/React.createElement("span", {
    key: tag,
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: BRAND.blue,
      background: BRAND.blueSoft,
      padding: '5px 12px',
      borderRadius: 999
    }
  }, "#", tag))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      paddingTop: 26,
      borderTop: `1px solid ${BRAND.line}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: BRAND.ink2
    }
  }, "این مقاله را به‌اشتراک بگذارید"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, ['تلگرام', 'واتساپ', 'کپی لینک'].map(s => /*#__PURE__*/React.createElement("span", {
    key: s,
    style: {
      padding: '9px 16px',
      borderRadius: 999,
      border: `1px solid ${BRAND.line}`,
      fontSize: 13,
      fontWeight: 600,
      color: BRAND.ink2,
      cursor: 'pointer'
    }
  }, s))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      padding: isMobile ? '40px 20px 0' : '60px 32px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.blueDeep})`,
      borderRadius: 22,
      padding: isMobile ? '30px 24px' : '44px 48px',
      color: '#fff',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: isMobile ? 24 : 32,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: 0
    }
  }, "کارگاه‌تان را با مگراز دیجیتال کنید"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      opacity: .9,
      margin: '12px 0 22px',
      lineHeight: 1.7
    }
  }, "همین حالا رایگان شروع کنید — بدون نیاز به کارت بانکی."), /*#__PURE__*/React.createElement("a", {
    href: "/#download",
    style: {
      display: 'inline-block',
      background: '#fff',
      color: BRAND.blue,
      fontSize: 15,
      fontWeight: 800,
      padding: '14px 28px',
      borderRadius: 13,
      textDecoration: 'none'
    }
  }, "دانلود رایگان"))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      padding: isMobile ? '52px 20px 56px' : '88px 32px 96px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: isMobile ? 24 : 34,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: '0 0 26px'
    }
  }, "مقاله‌های مرتبط"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)',
      gap: isMobile ? 16 : 24
    }
  }, related.map(p => /*#__PURE__*/React.createElement(BlogCard, {
    key: p.slug,
    post: p,
    isMobile: isMobile
  })))), /*#__PURE__*/React.createElement(SiteFooter, null));
};
window.ArticlePage = ArticlePage;