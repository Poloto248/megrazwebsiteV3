// SINGLE ARTICLE PAGE — reads ?post=<slug>, renders body blocks,
// shows related posts. Responsive.

const ArticleBlock = ({ block, isMobile }) => {
  if (block.t === 'p') return <p style={{ fontSize: isMobile ? 16.5 : 18, lineHeight: 1.95, color: BRAND.ink2, margin: '0 0 22px' }}>{block.v}</p>;
  if (block.t === 'h2') return <h2 style={{ fontSize: isMobile ? 24 : 30, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.25, margin: '40px 0 18px', color: BRAND.ink }}>{block.v}</h2>;
  if (block.t === 'ul') return (
    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {block.v.map((li, i) => (
        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 11, fontSize: isMobile ? 16 : 17.5, lineHeight: 1.7, color: BRAND.ink2 }}>
          <span style={{ flexShrink: 0, marginTop: 2 }}><Icon name="check" size={19} color={BRAND.blue} /></span>{li}
        </li>
      ))}
    </ul>
  );
  if (block.t === 'quote') return (
    <blockquote style={{ margin: '0 0 26px', padding: isMobile ? '20px 22px' : '26px 30px', background: BRAND.blueTint, borderInlineStart: `4px solid ${BRAND.blue}`, borderRadius: 14, fontSize: isMobile ? 18 : 21, fontWeight: 700, lineHeight: 1.6, color: BRAND.ink, letterSpacing: '-0.02em' }}>«{block.v}»</blockquote>
  );
  return null;
};

const ArticlePage = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const dir = window.getLangDir(lang);
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('post');
  const postsList = window.SEED?.posts || window.BLOG_POSTS || BLOG_POSTS;
  const post = postsList.find((p) => p.slug === slug) || postsList[0];
  const related = postsList.filter((p) => p.slug !== post.slug).slice(0, 3);

  React.useEffect(() => {
    if (post) {
      document.title = post.seo_title || (post.title + " — بلاگ مگراز");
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

  return (
    <div style={{ width: '100%', background: '#fff', fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif', direction: dir, color: BRAND.ink, letterSpacing: '-0.01em', overflowX: 'hidden' }}>
      <SiteHeader active="blog" />

      {/* article header */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: isMobile ? '40px 20px 0' : '64px 32px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: BRAND.muted, marginBottom: 22 }}>
          <a href="/blog" style={{ color: BRAND.blue, textDecoration: 'none', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="arrow" size={15} /> بلاگ</a>
          <span>/</span><span>{post.category || post.cat}</span>
        </div>
        <h1 style={{ fontSize: isMobile ? 32 : 50, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.12, margin: 0, color: BRAND.ink, textWrap: 'balance' }}>{post.title}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24, fontSize: 13.5, color: BRAND.muted }}>
          <span style={{ width: 36, height: 36, borderRadius: '50%', background: BRAND.blueSoft, color: BRAND.blue, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800 }}>م</span>
          <span style={{ fontWeight: 700, color: BRAND.ink }}>{post.author}</span>
          <span>·</span><span>{post.date || post.date_text}</span>
          <span>·</span><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="history" size={14} /> {post.read || post.read_time} مطالعه</span>
        </div>
      </div>

      {/* cover */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: isMobile ? '28px 20px 0' : '40px 32px 0' }}>
        {(() => {
          const coverImageUrl = post.featured_image ? (post.featured_image.startsWith('/') || post.featured_image.startsWith('http') ? post.featured_image : `/uploads/${post.featured_image}`) : '';
          return (
            <div style={{
              height: isMobile ? 200 : 360, borderRadius: isMobile ? 18 : 24,
              background: coverImageUrl ? `url(${coverImageUrl}) center/cover no-repeat` : post.color || BRAND.blueSoft,
              position: 'relative', overflow: 'hidden', border: `1px solid ${BRAND.line}`
            }}>
              {!coverImageUrl && (
                <svg style={{ position: 'absolute', bottom: -30, insetInlineEnd: -20, opacity: .16 }} width="280" height="280" viewBox="0 0 64 64"><LogoMark size={280} color={BRAND.ink} /></svg>
              )}
            </div>
          );
        })()}
      </div>

      {/* body */}
      <article style={{ maxWidth: 760, margin: '0 auto', padding: isMobile ? '32px 20px 0' : '52px 32px 0' }}>
        {post.body && Array.isArray(post.body) ? (
          post.body.map((b, i) => {
            if (b.t === 'html') {
              return (
                <div
                  key={i}
                  className="ql-editor-content"
                  dangerouslySetInnerHTML={{ __html: b.v }}
                />
              );
            }
            return <ArticleBlock key={i} block={b} isMobile={isMobile} />;
          })
        ) : (
          <div
            className="ql-editor-content"
            dangerouslySetInnerHTML={{ __html: post.body || '' }}
          />
        )}

        {/* tags */}
        {post.tags && post.tags.split(',').map(t => t.trim()).filter(Boolean).length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24, marginBottom: 12 }}>
            {post.tags.split(',').map(t => t.trim()).filter(Boolean).map(tag => (
              <span key={tag} style={{
                fontSize: 12, fontWeight: 700, color: BRAND.blue,
                background: BRAND.blueSoft, padding: '5px 12px', borderRadius: 999
              }}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* share row */}
        <div style={{ marginTop: 40, paddingTop: 26, borderTop: `1px solid ${BRAND.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink2 }}>این مقاله را به‌اشتراک بگذارید</span>
          <div style={{ display: 'flex', gap: 8 }}>
            {['تلگرام', 'واتساپ', 'کپی لینک'].map((s) => (
              <span key={s} style={{ padding: '9px 16px', borderRadius: 999, border: `1px solid ${BRAND.line}`, fontSize: 13, fontWeight: 600, color: BRAND.ink2, cursor: 'pointer' }}>{s}</span>
            ))}
          </div>
        </div>
      </article>

      {/* CTA */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: isMobile ? '40px 20px 0' : '60px 32px 0' }}>
        <div style={{ background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.blueDeep})`, borderRadius: 22, padding: isMobile ? '30px 24px' : '44px 48px', color: '#fff', textAlign: 'center' }}>
          <h3 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 800, letterSpacing: '-0.03em', margin: 0 }}>کارگاه‌تان را با مگراز دیجیتال کنید</h3>
          <p style={{ fontSize: 15, opacity: .9, margin: '12px 0 22px', lineHeight: 1.7 }}>همین حالا رایگان شروع کنید — بدون نیاز به کارت بانکی.</p>
          <a href="/#download" style={{ display: 'inline-block', background: '#fff', color: BRAND.blue, fontSize: 15, fontWeight: 800, padding: '14px 28px', borderRadius: 13, textDecoration: 'none' }}>دانلود رایگان</a>
        </div>
      </div>

      {/* related */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: isMobile ? '52px 20px 56px' : '88px 32px 96px' }}>
        <h2 style={{ fontSize: isMobile ? 24 : 34, fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 26px' }}>مقاله‌های مرتبط</h2>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap: isMobile ? 16 : 24 }}>
          {related.map((p) => (<BlogCard key={p.slug} post={p} isMobile={isMobile} />))}
        </div>
      </div>

      <SiteFooter />
    </div>
  );
};

window.ArticlePage = ArticlePage;
