// page-help-article.jsx — Help Center: category listing OR single article viewer

// ----- Block Renderer -------------------------------------------------------
const BlockRenderer = ({
  blocks
}) => {
  if (!blocks || !blocks.length) return null;
  return React.createElement(React.Fragment, null, blocks.map((b, i) => {
    switch (b.type) {
      case 'h2':
        return /*#__PURE__*/React.createElement("h2", {
          key: i,
          style: {
            fontSize: 22,
            fontWeight: 800,
            color: BRAND.ink,
            letterSpacing: '-0.025em',
            margin: '36px 0 14px',
            lineHeight: 1.3
          }
        }, b.text);
      case 'h3':
        return /*#__PURE__*/React.createElement("h3", {
          key: i,
          style: {
            fontSize: 17,
            fontWeight: 700,
            color: BRAND.ink,
            letterSpacing: '-0.015em',
            margin: '28px 0 10px',
            lineHeight: 1.4
          }
        }, b.text);
      case 'p':
        return /*#__PURE__*/React.createElement("p", {
          key: i,
          style: {
            fontSize: 16,
            color: BRAND.muted,
            lineHeight: 1.9,
            margin: '0 0 18px'
          }
        }, b.text);
      case 'tip':
        return /*#__PURE__*/React.createElement("div", {
          key: i,
          style: {
            display: 'flex',
            gap: 14,
            padding: '16px 20px',
            background: BRAND.blueSoft || '#EEF2FE',
            border: `1px solid ${BRAND.blue}33`,
            borderRadius: 14,
            margin: '20px 0'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 20,
            flexShrink: 0,
            marginTop: 1
          }
        }, "💡"), /*#__PURE__*/React.createElement("p", {
          style: {
            fontSize: 15,
            color: BRAND.ink,
            lineHeight: 1.8,
            margin: 0,
            fontWeight: 500
          }
        }, b.text));
      case 'warning':
        return /*#__PURE__*/React.createElement("div", {
          key: i,
          style: {
            display: 'flex',
            gap: 14,
            padding: '16px 20px',
            background: '#FBF1DC',
            border: '1px solid #D98A1A33',
            borderRadius: 14,
            margin: '20px 0'
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 20,
            flexShrink: 0,
            marginTop: 1
          }
        }, "⚠️"), /*#__PURE__*/React.createElement("p", {
          style: {
            fontSize: 15,
            color: '#7A4A00',
            lineHeight: 1.8,
            margin: 0,
            fontWeight: 500
          }
        }, b.text));
      case 'code':
        return /*#__PURE__*/React.createElement("pre", {
          key: i,
          style: {
            background: '#0E1530',
            color: '#A8C0FF',
            fontSize: 13.5,
            lineHeight: 1.8,
            padding: '18px 22px',
            borderRadius: 14,
            overflowX: 'auto',
            margin: '20px 0',
            fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            direction: 'ltr',
            textAlign: 'left'
          }
        }, /*#__PURE__*/React.createElement("code", null, b.text));
      case 'steps':
        return /*#__PURE__*/React.createElement("ol", {
          key: i,
          style: {
            margin: '20px 0',
            paddingInlineStart: 0,
            listStyle: 'none'
          }
        }, (b.items || []).map((step, si) => /*#__PURE__*/React.createElement("li", {
          key: si,
          style: {
            display: 'flex',
            gap: 16,
            alignItems: 'flex-start',
            marginBottom: 14
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            flexShrink: 0,
            width: 30,
            height: 30,
            borderRadius: '50%',
            background: BRAND.blue,
            color: '#fff',
            fontSize: 13.5,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 2
          }
        }, si + 1), /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 15.5,
            color: BRAND.ink,
            lineHeight: 1.75,
            paddingTop: 4
          }
        }, step))));
      case 'image':
        return /*#__PURE__*/React.createElement("figure", {
          key: i,
          style: {
            margin: '24px 0',
            textAlign: 'center'
          }
        }, /*#__PURE__*/React.createElement("img", {
          src: b.src,
          alt: b.alt || '',
          style: {
            maxWidth: '100%',
            borderRadius: 14,
            border: `1px solid ${BRAND.line}`,
            boxShadow: '0 4px 16px rgba(11,16,32,.08)'
          }
        }), b.alt && /*#__PURE__*/React.createElement("figcaption", {
          style: {
            fontSize: 13,
            color: BRAND.muted,
            marginTop: 10
          }
        }, b.alt));
      default:
        return null;
    }
  }));
};

// ----- Article Card (in list) ------------------------------------------------
const ArticleCard = ({
  article,
  lang
}) => {
  const t = article.translations && (article.translations[lang] || article.translations['fa'] || Object.values(article.translations)[0]);
  const title = t ? t.title : article.slug;
  const excerpt = t ? t.excerpt : '';
  return /*#__PURE__*/React.createElement("a", {
    href: '/help/' + article.slug + (lang !== 'fa' ? '?lang=' + lang : ''),
    style: {
      display: 'block',
      padding: '20px 22px',
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      borderRadius: 16,
      textDecoration: 'none',
      color: BRAND.ink,
      transition: 'box-shadow .15s, transform .15s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.boxShadow = '0 8px 24px -6px rgba(61,111,245,.18)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = '';
      e.currentTarget.style.transform = '';
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: BRAND.ink,
      letterSpacing: '-0.01em',
      marginBottom: 8
    }
  }, title), excerpt && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: BRAND.muted,
      lineHeight: 1.65,
      overflow: 'hidden',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical'
    }
  }, excerpt), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 12,
      color: BRAND.blue,
      fontWeight: 700
    }
  }, "مطالعه", /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      transform: 'rotate(180deg)'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  }))));
};

// ----- Lang Switcher --------------------------------------------------------
const LangSwitcher = ({
  langs,
  currentLang,
  onSwitch
}) => {
  if (!langs || langs.length <= 1) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, langs.map(l => /*#__PURE__*/React.createElement("button", {
    key: l.code,
    onClick: () => onSwitch(l.code),
    style: {
      padding: '5px 12px',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer',
      background: l.code === currentLang ? BRAND.blue : '#fff',
      color: l.code === currentLang ? '#fff' : BRAND.body,
      border: `1px solid ${l.code === currentLang ? BRAND.blue : BRAND.line}`
    }
  }, l.flag, " ", l.name)));
};

// ----- Breadcrumb -----------------------------------------------------------
const Breadcrumb = ({
  items
}) => /*#__PURE__*/React.createElement("nav", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 13,
    color: BRAND.muted,
    flexWrap: 'wrap',
    marginBottom: 28
  }
}, items.map((item, i) => /*#__PURE__*/React.createElement(React.Fragment, {
  key: i
}, i > 0 && /*#__PURE__*/React.createElement("span", {
  style: {
    color: BRAND.line,
    fontSize: 16
  }
}, "›"), item.href ? /*#__PURE__*/React.createElement("a", {
  href: item.href,
  style: {
    color: i === items.length - 1 ? BRAND.ink : BRAND.muted,
    fontWeight: i === items.length - 1 ? 700 : 500,
    textDecoration: 'none'
  }
}, item.label) : /*#__PURE__*/React.createElement("span", {
  style: {
    color: BRAND.ink,
    fontWeight: 700
  }
}, item.label))));

// ----- Main Page ------------------------------------------------------------
const HelpArticlePage = () => {
  const uiLang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const wrap = {
    maxWidth: 1100,
    margin: '0 auto',
    padding: isMobile ? '0 20px' : '0 32px'
  };

  // Parse URL
  const params = new URLSearchParams(window.location.search);
  const urlSlug = window.location.pathname.replace(/^\/help\/?/, '').split('?')[0];
  const urlCat = params.get('cat');
  const urlLang = params.get('lang') || 'fa';
  const isPreview = params.get('preview') === '1';
  const [lang, setLang] = React.useState(urlLang);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [article, setArticle] = React.useState(null); // single article
  const [category, setCategory] = React.useState(null); // category object
  const [catArticles, setCatArticles] = React.useState([]); // articles in category (list view)
  const [relatedArticles, setRelatedArticles] = React.useState([]);
  const allLangs = window.SEED && window.SEED.languages || [{
    code: 'fa',
    name: 'فارسی',
    flag: '🇮🇷'
  }];
  React.useEffect(() => {
    if (urlSlug) {
      // Single article view
      fetch('/api/help-articles/' + encodeURIComponent(urlSlug) + '?view=1').then(r => r.ok ? r.json() : Promise.reject(r.status)).then(data => {
        setArticle(data);
        // Find category
        if (data.category_id && window.SEED && window.SEED.help_categories) {
          const cat = window.SEED.help_categories.find(c => c.id === data.category_id);
          if (cat) setCategory(cat);
        }
        // Load related articles
        if (data.category_id) {
          fetch('/api/help-articles?category=' + data.category_id + '&status=منتشر شده').then(r => r.json()).then(list => setRelatedArticles(list.filter(a => a.id !== data.id).slice(0, 5))).catch(() => {});
        }
        // Set page title
        const t = data.translations && (data.translations[lang] || data.translations['fa']);
        if (t && t.seo_title) document.title = t.seo_title;else if (t && t.title) document.title = t.title + ' — مرکز کمک مگراز';
        setLoading(false);
      }).catch(err => {
        setError('مقاله یافت نشد.');
        setLoading(false);
      });
    } else if (urlCat) {
      // Category listing view
      fetch('/api/help-articles?category=' + encodeURIComponent(urlCat) + '&status=منتشر شده').then(r => r.json()).then(list => {
        setCatArticles(list);
        // Find category info
        if (window.SEED && window.SEED.help_categories) {
          const cat = window.SEED.help_categories.find(c => c.slug === urlCat || c.id === urlCat);
          if (cat) {
            setCategory(cat);
            document.title = cat.title + ' — مرکز کمک مگراز';
          }
        } else {
          fetch('/api/help-categories').then(r => r.json()).then(cats => {
            const cat = cats.find(c => c.slug === urlCat || c.id === urlCat);
            if (cat) setCategory(cat);
          }).catch(() => {});
        }
        setLoading(false);
      }).catch(() => {
        setError('خطا در بارگذاری.');
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);
  const trans = article && article.translations && (article.translations[lang] || article.translations['fa'] || Object.values(article.translations || {})[0]);
  const availLangs = article && article.translations ? allLangs.filter(l => article.translations[l.code]) : [{
    code: 'fa',
    name: 'فارسی',
    flag: '🇮🇷'
  }];

  // Inject SEO meta if article has per-lang seo
  React.useEffect(() => {
    if (!trans) return;
    if (trans.seo_description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = trans.seo_description;
    }
  }, [trans]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      background: '#fff',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      direction: 'rtl',
      color: BRAND.ink,
      letterSpacing: '-0.01em',
      overflowX: 'hidden',
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    active: "support"
  }), loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: 80,
      paddingBottom: 80,
      textAlign: 'center',
      color: BRAND.muted
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      border: `3px solid ${BRAND.line}`,
      borderTopColor: BRAND.blue,
      borderRadius: '50%',
      animation: 'boot-spin .8s linear infinite',
      margin: '0 auto 20px'
    }
  }), "در حال بارگذاری…") : error ? /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: 80,
      paddingBottom: 80,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 48,
      marginBottom: 16
    }
  }, "😕"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 24,
      fontWeight: 800
    }
  }, error), /*#__PURE__*/React.createElement("p", {
    style: {
      color: BRAND.muted
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "/support",
    style: {
      color: BRAND.blue
    }
  }, "بازگشت به مرکز کمک"))) : urlSlug && article ?
  /*#__PURE__*/
  /* ── Single Article View ── */
  React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: BRAND.blueTint || '#F5F7FF',
      borderBottom: `1px solid ${BRAND.line}`,
      padding: isMobile ? '40px 20px 32px' : '60px 32px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 860,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: 'مرکز کمک',
      href: '/support'
    }, category && {
      label: category.title,
      href: '/help?cat=' + category.slug
    }, {
      label: trans ? trans.title : article.slug
    }].filter(Boolean)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 20,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: isMobile ? 28 : 40,
      fontWeight: 800,
      letterSpacing: '-0.035em',
      lineHeight: 1.15,
      margin: '0 0 14px',
      color: BRAND.ink
    }
  }, trans ? trans.title : article.slug), trans && trans.excerpt && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: BRAND.muted,
      lineHeight: 1.75,
      margin: 0,
      maxWidth: 640
    }
  }, trans.excerpt)), /*#__PURE__*/React.createElement(LangSwitcher, {
    langs: availLangs,
    currentLang: lang,
    onSwitch: setLang
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 32 : 56,
      paddingBottom: isMobile ? 48 : 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 280px',
      gap: isMobile ? 32 : 48,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("article", {
    style: {
      minWidth: 0
    }
  }, trans && trans.body && trans.body.length > 0 ? /*#__PURE__*/React.createElement(BlockRenderer, {
    blocks: trans.body
  }) : /*#__PURE__*/React.createElement("p", {
    style: {
      color: BRAND.muted,
      fontSize: 15
    }
  }, "محتوای این مقاله هنوز اضافه نشده."), category && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 48,
      paddingTop: 24,
      borderTop: `1px solid ${BRAND.line}`
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: '/help?cat=' + category.slug,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      color: BRAND.blue,
      fontWeight: 700,
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 18l-6-6 6-6"
  })), "بازگشت به ", category.title))), !isMobile && /*#__PURE__*/React.createElement("aside", {
    style: {
      position: 'sticky',
      top: 24
    }
  }, relatedArticles.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      background: BRAND.blueTint || '#F5F7FF',
      borderRadius: 18,
      padding: '20px 22px',
      border: `1px solid ${BRAND.line}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: BRAND.ink,
      marginBottom: 16,
      letterSpacing: '-0.01em'
    }
  }, "مقالات مرتبط"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, relatedArticles.map(a => {
    const t = a.translations && (a.translations[lang] || a.translations['fa']);
    return /*#__PURE__*/React.createElement("a", {
      key: a.id,
      href: '/help/' + a.slug,
      style: {
        fontSize: 13.5,
        color: BRAND.muted,
        padding: '8px 0',
        borderBottom: `1px solid ${BRAND.line}`,
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 5,
        height: 5,
        borderRadius: '50%',
        background: BRAND.blue,
        flexShrink: 0
      }
    }), t ? t.title : a.slug);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      background: '#fff',
      borderRadius: 18,
      padding: '20px 22px',
      border: `1px solid ${BRAND.line}`,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: BRAND.ink,
      marginBottom: 8
    }
  }, "جواب سوالت رو پیدا نکردی؟"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: BRAND.muted,
      lineHeight: 1.6,
      margin: '0 0 14px'
    }
  }, "تیم پشتیبانی ما آماده کمک است."), /*#__PURE__*/React.createElement("a", {
    href: "/contact",
    style: {
      display: 'block',
      padding: '10px 16px',
      background: BRAND.blue,
      color: '#fff',
      borderRadius: 10,
      fontSize: 13,
      fontWeight: 700,
      textDecoration: 'none'
    }
  }, "تماس با پشتیبانی")))))) :
  /*#__PURE__*/
  /* ── Category Listing View ── */
  React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "مرکز کمک",
    title: category ? category.title : 'راهنماها',
    subtitle: category ? category.description : 'همه مقالات راهنما',
    isMobile: isMobile
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: isMobile ? 32 : 56,
      paddingBottom: isMobile ? 48 : 80
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: 'مرکز کمک',
      href: '/support'
    }, {
      label: category ? category.title : 'راهنماها'
    }]
  }), catArticles.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '48px 20px',
      color: BRAND.muted
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      marginBottom: 16
    }
  }, "📄"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16
    }
  }, "هنوز مقاله‌ای در این دسته منتشر نشده.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
      gap: 16
    }
  }, catArticles.map(a => /*#__PURE__*/React.createElement(ArticleCard, {
    key: a.id,
    article: a,
    lang: lang
  }))))), /*#__PURE__*/React.createElement(SiteFooter, null));
};