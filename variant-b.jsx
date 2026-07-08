// VARIATION B — "Bold Product" (Figma / Notion vibe)
// Strong typography, two-column hero, color-blocked sections,
// pill-shaped tags, slightly more colorful UI.

const VarB = () => {
  const [openFaq, setOpenFaq] = React.useState(0);
  const [androidOpen, setAndroidOpen] = React.useState(false);
  const lang = useMegrazLang();

  React.useEffect(() => {
    const id = 'cpm-credit-styles';
    if (document.getElementById(id)) return;
    const s = document.createElement('style');
    s.id = id;
    s.textContent = `
      @keyframes cpm-heartbeat {
        0%,100% { transform: scale(1); }
        14%      { transform: scale(1.45); }
        28%      { transform: scale(1); }
        42%      { transform: scale(1.25); }
        56%      { transform: scale(1); }
      }
      @keyframes cpm-pulse-glow {
        0%,100% { text-shadow: 0 0 0px rgba(255,77,109,0); }
        50%     { text-shadow: 0 0 8px rgba(255,77,109,.65); }
      }
      .cpm-credit-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        text-decoration: none;
        color: rgba(255,255,255,.45);
        font-size: 12px;
        border-radius: 20px;
        padding: 3px 10px 3px 8px;
        transition: color .3s, background .3s, box-shadow .3s, letter-spacing .3s;
        position: relative;
        overflow: hidden;
      }
      .cpm-credit-link::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(120deg, transparent 30%, rgba(255,77,109,.12) 50%, transparent 70%);
        transform: translateX(-100%);
        transition: transform .6s ease;
      }
      .cpm-credit-link:hover::before { transform: translateX(100%); }
      .cpm-credit-link:hover {
        color: rgba(255,255,255,.92);
        background: rgba(255,77,109,.1);
        box-shadow: 0 0 0 1px rgba(255,77,109,.25);
        letter-spacing: .4px;
      }
      .cpm-credit-heart {
        display: inline-block;
        color: #ff4d6d;
        font-style: normal;
        line-height: 1;
        animation: cpm-heartbeat 2.4s ease-in-out infinite, cpm-pulse-glow 2.4s ease-in-out infinite;
        transition: transform .2s;
        will-change: transform;
      }
      .cpm-credit-link:hover .cpm-credit-heart {
        animation: cpm-heartbeat .7s ease-in-out infinite, cpm-pulse-glow .7s ease-in-out infinite;
      }
    `;
    document.head.appendChild(s);
  }, []);

  const seed = window.SEED || {};
  const hero = seed.hero || {
    title: 'خیاطی‌ت رو با مگراز مدیریت کن.',
    subtitle: 'نرم‌افزار کامل خیاطی روی ویندوز، اندروید و وب iOS — اندازه‌گیری، سفارش‌گیری و حسابداری. به‌علاوه یک وب‌سایت اختصاصی با نام و برند خودتان که مشتری از همان‌جا سفارش آنلاین ثبت می‌کند.',
    ctaPrimary: 'دانلود برای ویندوز',
  };
  const sections = seed.sections || {
    hero: true, features: true, screenshots: true, testimonials: true, pricing: true, downloads: true, blogTeaser: true, footer: true,
  };
  const dbFeatures = seed.features || [];
  const defaultFeatures = [
    { i: 'ruler', tag: 'اندازه‌گیری', t: 'دفتر اندازه‌های دیجیتال، با تاریخچه و عکس.', d: 'به‌جای دفترهای کاغذی و گوشه‌ی میز، تمام اندازه‌ها در پروفایل هر مشتری ذخیره می‌شوند. می‌توانید تاریخچه‌ی تغییرات را ببینید، عکس بپیوندید و حتی اعضای خانواده را به یک پروفایل اضافه کنید.', color: '#FFE8DC', bullets: ['ثبت نامحدود مشتری و اندازه', 'تاریخچه‌ی کامل تغییرات', 'پروفایل اعضای خانواده'] },
    { i: 'shop', tag: 'فروشگاه پارچه', t: 'فروش پارچه با کسر خودکار از موجودی.', d: 'مدیریت کامل فروشگاه پارچه و اکسسوری: ثبت رنگ‌بندی، متراژ، قیمت‌های متفاوت برای مشتری و عمده. کسر خودکار از انبار، گزارش فروش روزانه و سود ناخالص هر کالا.', color: '#DCE9FF', bullets: ['کسر خودکار از انبار', 'قیمت‌گذاری مشتری و عمده', 'گزارش سود ناخالص هر کالا'] },
    { i: 'wallet', tag: 'حسابداری', t: 'گزارش مالی بدون نیاز به دانش حسابداری.', d: 'گزارش کامل از درآمد، بدهی مشتریان، دستمزد کارکنان، فاکتورها و حساب کلی کارگاه. تنها چیزی که نیاز دارید، یک نگاه روزانه است.', color: '#FFF1C2', bullets: ['درآمد و بدهی مشتریان', 'محاسبه‌ی دستمزد کارکنان', 'صدور فاکتور حرفه‌ای'] },
    { i: 'track', tag: 'رهگیری', t: 'صفحه‌ی رهگیری اختصاصی هر کارگاه.', d: 'به هر کارگاه یک لندینگ پیج اختصاصی می‌دهیم. مشتری با یک لینک می‌تواند مراحل سفارشش را رهگیری کند — بدون نصب اپ. شما هم مشتری بیشتری جذب می‌کنید.', color: '#DDF3E0', bullets: ['دامنه‌ی اختصاصی برای هر کارگاه', 'بدون نیاز به نصب اپ', 'پیامک خودکار با لینک رهگیری'] },
    { i: 'sms', tag: 'پیامک خودکار', t: 'مشتری همیشه از وضعیت سفارش باخبر است.', d: 'با هر تغییر وضعیت سفارش، پیامک حرفه‌ای به مشتری ارسال می‌شود. ثبت، کارگاه، آماده، تحویل — هرکدام پیامک قابل‌سفارشی‌سازی دارند.', color: '#F0E1FF', bullets: ['متن پیامک قابل سفارشی‌سازی', 'ارسال در هر مرحله‌ی سفارش', 'گزارش تحویل پیامک'] },
    { i: 'cloud', tag: 'ابری و چندزبانه', t: 'همه‌جا، هر زبان، روی هر دستگاه.', d: 'داده‌های شما در سرورهای ابری امن ذخیره می‌شوند. در فارسی، انگلیسی، عربی، کوردی و بلوچی قابل استفاده است — مناسب برای کارگاه‌های چندفرهنگه.', color: '#FFE0E8', bullets: ['۵ زبان: فارسی، انگلیسی، عربی، کوردی، بلوچی', 'بک‌آپ خودکار روزانه', 'دسترسی از هر دستگاه'] },
  ];
  const activeFeatures = dbFeatures.length > 0
    ? dbFeatures.filter(f => f.on).map(f => ({
        i: f.icon,
        tag: f.tag || (f.icon === 'ruler' ? 'اندازه‌گیری' : f.icon === 'shop' ? 'فروشگاه پارچه' : f.icon === 'wallet' ? 'حسابداری' : f.icon === 'track' ? 'رهگیری' : f.icon === 'sms' ? 'پیامک خودکار' : 'ابری و چندزبانه'),
        t: f.t,
        d: f.d,
        color: f.color || '#F0F2F5',
        bullets: f.bullets || [],
        image: f.image || ''
      }))
    : defaultFeatures;

  const dir = window.getLangDir(lang);

  return (
    <div style={{
      width: 1440,
      background: '#fff',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      direction: dir,
      color: BRAND.ink,
      letterSpacing: '-0.01em',
    }}>
      {/* ===== NAV (bold, pill style) ===== */}
      <header style={{ padding: '20px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1340, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', gap: 16 }}>
          <Wordmark size={22} />
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <nav style={{
              display: 'flex', gap: 2, padding: 4,
              background: '#F4F6FB', borderRadius: 999,
              fontSize: 13.5, fontWeight: 600,
            }}>
              {SITE_NAV.map((n) => (
                <a key={n.key} href={n.href} className="mg-nav-link" style={{
                  color: BRAND.ink2,
                  textDecoration: 'none', padding: '10px 18px', borderRadius: 999,
                  background: 'transparent',
                  boxShadow: 'none',
                }}>{window.t(n.tKey)}</a>
              ))}
            </nav>
          </div>
          <LangPill variant="b" />
          <a href="https://admin.megraz.com/manager/login" target="_blank" rel="noopener noreferrer" className="mg-login-link" style={{ color: BRAND.ink2, fontSize: 13.5, fontWeight: 600, textDecoration: 'none', padding: '10px 16px', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Icon name="login" size={16} /> {window.t('header.login')}
          </a>
          <a href="#download" className="mg-btn-blue" style={{
            background: BRAND.blue, color: '#fff', fontSize: 14, fontWeight: 700,
            textDecoration: 'none', padding: '12px 22px', borderRadius: 999,
            boxShadow: `0 6px 14px -4px ${BRAND.blue}80`,
          }}>{window.t('header.download')}</a>
        </div>
      </header>

      {/* ===== HERO — split: copy + showcase together ===== */}
      {sections.hero && (
      <section style={{ padding: '32px 0 72px', position: 'relative', overflow: 'hidden' }}>
        {/* soft blue backdrop */}
        <div style={{
          position: 'absolute', top: 60, insetInlineStart: -120,
          width: 760, height: 620, background: `radial-gradient(closest-side, ${BRAND.blueSoft}, transparent)`,
          filter: 'blur(30px)', opacity: .9, pointerEvents: 'none', zIndex: 0,
        }} />

        <div style={{ maxWidth: 1340, margin: '0 auto', padding: '0 32px', position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.02fr 1.08fr', gap: 48, alignItems: 'center' }}>

            {/* ---- COPY (right in RTL) ---- */}
            <div>
              {/* platform badge — multi-platform incl. iOS web */}
              <div className="mg-platform-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 11, padding: '8px 16px', borderRadius: 999, background: '#fff', border: `1px solid ${BRAND.line}`, boxShadow: '0 4px 14px -4px rgba(11,16,32,.08)', fontSize: 12.5, fontWeight: 600, color: BRAND.ink2, marginBottom: 26 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><PlatformLogo name="windows" size={14} /> ویندوز</span>
                <span style={{ width: 1, height: 13, background: BRAND.line }} />
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><PlatformLogo name="android" size={14} /> اندروید</span>
                <span style={{ width: 1, height: 13, background: BRAND.line }} />
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><PlatformLogo name="apple" size={14} /> iOS وب</span>
              </div>

              <h1 style={{
                fontSize: 76, lineHeight: 0.98, fontWeight: 800,
                letterSpacing: '-0.045em', margin: 0,
                color: BRAND.ink, textWrap: 'balance',
              }}>
                {window.renderTitle ? window.renderTitle(hero.title) : hero.title}
              </h1>

              <p style={{ fontSize: 17.5, lineHeight: 1.7, color: BRAND.ink2, margin: '26px 0 0', maxWidth: 480, fontWeight: 400 }}>
                {hero.subtitle}
              </p>

              <div style={{ display: 'flex', gap: 10, marginTop: 30, flexWrap: 'wrap' }}>
                <a href="#download" className="mg-btn-primary" style={{
                  background: BRAND.ink, color: '#fff', fontSize: 14.5, fontWeight: 700,
                  padding: '14px 22px', borderRadius: 13, textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                }}>
                  <PlatformLogo name="windows" size={17} /> {hero.ctaPrimary || 'دانلود برای ویندوز'}
                </a>
                <a href={undefined} onClick={(e) => { e.preventDefault(); setAndroidOpen(true); }} className="mg-btn-secondary" style={{
                  background: '#fff', color: BRAND.ink, fontSize: 14.5, fontWeight: 700,
                  padding: '14px 20px', borderRadius: 13, textDecoration: 'none', cursor: 'pointer',
                  border: `1.5px solid ${BRAND.line}`,
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                }}>
                  <PlatformLogo name="android" size={17} /> اندروید
                </a>
                <a href="#download" className="mg-btn-secondary" style={{
                  background: '#fff', color: BRAND.ink, fontSize: 14.5, fontWeight: 700,
                  padding: '14px 20px', borderRadius: 13, textDecoration: 'none',
                  border: `1.5px solid ${BRAND.line}`,
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                }}>
                  <PlatformLogo name="apple" size={17} /> وب iOS
                </a>
              </div>

              {/* rating + workshop count */}
              <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 18 }}>
                <div style={{ display: 'flex' }}>
                  {['#FFB39A', '#A6CCFF', '#FFD27A', '#B3F0C7', '#E5B3FF'].map((c, i) => (
                    <div key={i} style={{ width: 34, height: 34, borderRadius: '50%', background: c, marginInlineStart: i === 0 ? 0 : -10, border: '3px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, fontWeight: 700, color: BRAND.ink }}>{['م', 'ع', 'ف', 'ح', 'س'][i]}</div>
                  ))}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#F2A93B' }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <svg key={n} width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-5.5 4.5L18 22l-6-4-6 4 1.5-8.5L2 9h7z" /></svg>
                    ))}
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: BRAND.ink, marginInlineStart: 4 }}>{fa('۴٫۸')}</span>
                  </div>
                  <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 2 }}>{fa('۲٬۴۰۰')}+ خیاطی فعال در ۵ کشور</div>
                </div>
              </div>
            </div>

            {/* ---- SHOWCASE (left in RTL): branded website + app ---- */}
            <div style={{ position: 'relative', height: 540, perspective: 1800 }}>
              {/* Desktop — customer's branded website / online store */}
              <div style={{
                position: 'absolute', top: 18, insetInlineEnd: 0,
                transform: 'rotateY(-10deg) rotateX(4deg)',
                transformStyle: 'preserve-3d',
                filter: 'drop-shadow(0 36px 56px rgba(11,16,32,.20))',
                zIndex: 1,
              }}>
                <DesktopFrame width={560} height={360} url="khayati-majd.megraz.shop">
                  {hero.imageDesktop ? (
                    <img src={hero.imageDesktop} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  ) : (
                    <BrandedStore />
                  )}
                </DesktopFrame>
                <div style={{
                  position: 'absolute', top: 30, insetInlineEnd: -14,
                  background: '#fff', color: BRAND.ink,
                  padding: '8px 13px', borderRadius: 12,
                  fontSize: 11.5, fontWeight: 800,
                  boxShadow: '0 10px 24px -8px rgba(11,16,32,.2)',
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  whiteSpace: 'nowrap', zIndex: 4,
                }}>
                  <span style={{ width: 28, height: 28, borderRadius: 8, background: BRAND.blueSoft, color: BRAND.blue, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="tag" size={15} /></span>
                  وب‌سایت با برند شما
                </div>
              </div>

              {/* Phone — the app, front bottom-left */}
              <div style={{
                position: 'absolute', bottom: 0, insetInlineStart: 6,
                filter: 'drop-shadow(0 40px 50px rgba(11,16,32,.24))',
                zIndex: 3,
              }}>
                <PhoneFrame width={216} height={446}>
                  {hero.imageMobile ? (
                    <img src={hero.imageMobile} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  ) : (
                    <RealAppHome />
                  )}
                </PhoneFrame>
                {/* live online-order toast */}
                <div className="mg-float" style={{
                  position: 'absolute', top: 54, insetInlineEnd: -96,
                  background: '#fff', borderRadius: 13, padding: '10px 13px',
                  display: 'flex', alignItems: 'center', gap: 9,
                  boxShadow: '0 14px 30px -10px rgba(11,16,32,.22)',
                  zIndex: 6, minWidth: 176,
                }}>
                  <div className="mg-pulse" style={{ width: 32, height: 32, borderRadius: 9, background: '#0E9E5C22', color: '#0E9E5C', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="check" size={17} />
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 11.5, fontWeight: 700 }}>سفارش آنلاین جدید</div>
                    <div style={{ fontSize: 10, color: BRAND.muted }}>از وب‌سایت · {fa(2450)} هزار ت</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key-points mini-strip — full width below */}
          <div style={{
            marginTop: 40, padding: '22px 30px',
            background: '#fff', border: `1px solid ${BRAND.line}`,
            borderRadius: 20,
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 30,
            boxShadow: '0 10px 30px -16px rgba(11,16,32,.1)',
          }}>
            {(seed.key_points || [
              { icon: 'tag',   t: 'وب‌سایت اختصاصی',    d: 'با نام و برند خودتان' },
              { icon: 'arrow', t: 'ثبت سفارش آنلاین',   d: 'هم‌اکنون فعال' },
              { icon: 'track', t: 'رهگیری زنده سفارش',  d: 'برای مشتریان شما' },
              { icon: 'ruler', t: 'اندازه‌گیری گرافیکی', d: 'نقشه‌ی بدن دقیق' },
            ]).map((it) => { const i = it.icon || it.i; return (
              <div key={it.t} className="mg-keypoint" style={{ display: 'flex', alignItems: 'center', gap: 13, textAlign: 'right' }}>
                <div className="mg-keypoint-icon" style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: BRAND.blueSoft, color: BRAND.blue,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon name={i} size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 800, letterSpacing: '-0.01em', color: BRAND.ink }}>{it.t}</div>
                  <div style={{ fontSize: 11.5, color: BRAND.muted, marginTop: 2 }}>{it.d}</div>
                </div>
              </div>
            ); })}
          </div>
        </div>
      </section>
      )}

      {/* ===== 6 BIG FEATURES — alternating layout ===== */}
      {sections.features && (
      <section id="features" style={{ padding: '120px 0' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ marginBottom: 80, maxWidth: 720 }}>
            <div style={{ display: 'inline-block', padding: '6px 14px', background: BRAND.blueSoft, color: BRAND.blue, fontSize: 12.5, fontWeight: 700, borderRadius: 999, marginBottom: 20 }}>
              امکانات کلیدی
            </div>
            <h2 style={{ fontSize: 60, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.05, margin: 0 }}>
              {window.SEED?.brand?.name || 'مگراز'} ابزار اصلی که<br />کار شما را عوض می‌کنند.
            </h2>
          </div>

          {activeFeatures.map((f, i) => {
            const reverse = i % 2 === 1;
            return (
              <div key={f.t} className="sr" style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center',
                padding: '60px 0', borderBottom: i === 5 ? 'none' : `1px solid ${BRAND.line}`,
                direction: reverse ? 'ltr' : 'rtl',
              }}>
                <div style={{ direction: 'rtl' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: f.color, borderRadius: 999, fontSize: 11.5, fontWeight: 700, color: BRAND.ink, marginBottom: 16 }}>
                    <Icon name={f.i} size={13} /> {f.tag}
                  </div>
                  <h3 style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 18px' }}>{f.t}</h3>
                  <p style={{ fontSize: 16, color: BRAND.muted, lineHeight: 1.75, margin: 0 }}>{f.d}</p>
                  <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {f.bullets.map((b) => (
                      <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, fontWeight: 600, color: BRAND.ink2 }}>
                        <Icon name="check" size={18} color={BRAND.blue} /> {b}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mg-feature-img" style={{
                  height: 460, borderRadius: 24, background: f.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  direction: 'rtl', overflow: 'hidden', position: 'relative',
                  border: `1px solid ${BRAND.line}`,
                }}>
                  {f.image ? (
                    <img
                      src={f.image}
                      alt={f.t}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <React.Fragment>
                      {f.i === 'ruler' && <PhoneFrame width={240} height={490}><MobileMeasure /></PhoneFrame>}
                      {f.i === 'track' && <PhoneFrame width={240} height={490}><MobileTrackingPage /></PhoneFrame>}
                      {f.i === 'sms' && <PhoneFrame width={240} height={490}><RealAppHome /></PhoneFrame>}
                      {f.i === 'shop' && <PhoneFrame width={240} height={490}><MobileShop /></PhoneFrame>}
                      {f.i === 'wallet' && <PhoneFrame width={240} height={490}><MobileWallet /></PhoneFrame>}
                      {f.i === 'cloud' && (
                        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                          {LANGS.map((l, n) => (
                            <div key={l.code} style={{
                              background: '#fff', borderRadius: 14, padding: '12px 18px',
                              fontSize: 14, fontWeight: 700, color: BRAND.ink, letterSpacing: '-0.01em',
                              boxShadow: '0 10px 24px -10px rgba(11,16,32,.2)',
                              transform: `translateY(${n % 2 === 0 ? -10 : 10}px) rotate(${n % 2 === 0 ? -3 : 3}deg)`,
                            }}>{l.label}</div>
                          ))}
                        </div>
                      )}
                      {!['ruler', 'track', 'sms', 'shop', 'wallet', 'cloud'].includes(f.i) && (
                        <PhoneFrame width={240} height={490}>
                          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px 20px', background: '#fff', direction: 'rtl', textAlign: 'right', boxSizing: 'border-box' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid #F0F2F5', paddingBottom: 14, marginBottom: 18 }}>
                              <div style={{ width: 38, height: 38, borderRadius: 10, background: f.color || BRAND.blueSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', color: BRAND.blue }}>
                                <Icon name={f.i} size={20} />
                              </div>
                              <div>
                                <div style={{ fontSize: 13.5, fontWeight: 800, color: BRAND.ink }}>{f.tag || 'امکانات'}</div>
                                <div style={{ fontSize: 10.5, color: BRAND.muted, marginTop: 2 }}>مگراز سیستم</div>
                              </div>
                            </div>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                              <div style={{ fontSize: 15, fontWeight: 800, color: BRAND.ink, lineHeight: 1.45 }}>{f.t}</div>
                              <div style={{ fontSize: 12, color: BRAND.muted, lineHeight: 1.7 }}>{f.d}</div>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
                                {f.bullets && f.bullets.map((b) => (
                                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, fontWeight: 600, color: BRAND.ink2 }}>
                                    <Icon name="check" size={15} color={BRAND.blue} /> {b}
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div style={{ background: BRAND.blueSoft, borderRadius: 12, padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: BRAND.blue, fontSize: 12.5, fontWeight: 800 }}>
                              <Icon name={f.i} size={15} /> شروع کار با {f.tag || 'این بخش'}
                            </div>
                          </div>
                        </PhoneFrame>
                      )}
                    </React.Fragment>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      )}

      {/* ===== FULL TOOLS GRID (طرح A) ===== */}
      {sections.toolsGrid !== false && (
      <section style={{ padding: '120px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
          <div className="sr" style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 50, fontWeight: 800, letterSpacing: '-0.03em', margin: 0 }}>{seed.tools_section?.title || '۱۵+ ابزار حرفه‌ای، در یک پلتفرم.'}</h2>
            <p style={{ fontSize: 16, color: BRAND.muted, marginTop: 12 }}>
              {seed.tools_section?.subtitle || 'تمام چیزی که یک کارگاه خیاطی برای رشد نیاز دارد.'}
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 1, background: BRAND.line, borderRadius: 18, overflow: 'hidden', border: `1px solid ${BRAND.line}` }}>
            {(seed.tools && seed.tools.length > 0 ? seed.tools.filter(t => t.on) : [
              { icon: 'ruler', title: 'دفتر ثبت اندازه‌ها' },
              { icon: 'shop', title: 'مدیریت فروش و موجودی' },
              { icon: 'users', title: 'ردیابی کارکرد کارکنان' },
              { icon: 'archive', title: 'بایگانی هوشمند سفارش' },
              { icon: 'tag', title: 'تگ‌گذاری حرفه‌ای سفارش' },
              { icon: 'barcode', title: 'پردازش گروهی با بارکد' },
              { icon: 'history', title: 'تاریخچه اندازه‌گیری' },
              { icon: 'track', title: 'رهگیری مراحل سفارش' },
              { icon: 'sms', title: 'ارسال پیامک خودکار' },
              { icon: 'report', title: 'گزارش حسابداری مالی' },
              { icon: 'calendar', title: 'مدیریت تاریخ تحویل' },
              { icon: 'users', title: 'پروفایل اعضای خانواده' },
              { icon: 'camera', title: 'ثبت عکس و یادداشت' },
              { icon: 'invoice', title: 'گزارش‌گیری فروش کامل' },
              { icon: 'handshake', title: 'تسویه حساب و تحویل' },
              { icon: 'design', title: 'تعریف مدل سفارش' },
            ]).map((f, i) => (
              <div key={i} className="mg-tool-card" style={{ background: '#fff', padding: 24, minHeight: 130 }}>
                <div className="mg-tool-icon" style={{ width: 36, height: 36, borderRadius: 9, background: BRAND.blueSoft, color: BRAND.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                  <Icon name={f.icon} size={18} />
                </div>
                <div style={{ fontSize: 14.5, fontWeight: 700, letterSpacing: '-0.01em' }}>{f.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ===== CUSTOMERS — selected workshops ===== */}
      <section style={{ padding: '120px 0' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 56 }}>
            <div className="sr" style={{ maxWidth: 560 }}>
              <div style={{ display: 'inline-block', padding: '6px 14px', background: BRAND.blueSoft, color: BRAND.blue, fontSize: 12.5, fontWeight: 700, borderRadius: 999, marginBottom: 20 }}>
                مشتریان ما
              </div>
              <h2 style={{ fontSize: 50, fontWeight: 800, letterSpacing: '-0.03em', margin: 0, lineHeight: 1.1 }}>
                هر کارگاه، یک سایت اختصاصی.
              </h2>
              <p style={{ fontSize: 16, color: BRAND.muted, marginTop: 12, lineHeight: 1.7 }}>
                به هر مجموعه‌ی خیاطی یک لندینگ پیج اختصاصی و صفحه‌ی رهگیری سفارش می‌دهیم. این یعنی برند شما، دامنه‌ی شما، و تجربه‌ی شما.
              </p>
            </div>
            <a href="https://admin.megraz.com/register" target="_blank" rel="noopener noreferrer" className="mg-btn-dark" style={{ background: BRAND.ink, color: '#fff', padding: '14px 22px', borderRadius: 999, fontSize: 14, fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              درخواست وبسایت اختصاصی <Icon name="arrow" size={16} />
            </a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {((() => {
              const active = window.SEED && window.SEED.customers
                ? window.SEED.customers.filter(x => x.on)
                : [];
              return active.length > 0 ? active : [
                { id: 'demo1', n: 'مزون آرا', d: 'aram.megraz.com', city: 'تهران', c: '#FFE8DC', t: 'لباس‌های مجلسی' },
                { id: 'demo2', n: 'خیاطی مجد', d: 'majd.megraz.com', city: 'سنندج', c: '#DCE9FF', t: 'لباس کوردی' },
                { id: 'demo3', n: 'پوشاک کاسپین', d: 'caspian.megraz.com', city: 'رشت', c: '#DDF3E0', t: 'تخصص پارچه' },
                { id: 'demo4', n: 'مزون بانو', d: 'banu.megraz.com', city: 'مشهد', c: '#FFF1C2', t: 'مانتو و شومیز' },
                { id: 'demo5', n: 'خانه دوخت گلستان', d: 'golestan.megraz.com', city: 'گرگان', c: '#F0E1FF', t: 'لباس ترکمن' },
                { id: 'demo6', n: 'کارگاه نخ و قیچی', d: 'nakh.megraz.com', city: 'زاهدان', c: '#FFE0E8', t: 'لباس بلوچی' },
              ];
            })()).map((c) => {
              const siteUrl = c.url || (c.d ? 'https://' + c.d : null);
              return (
              <a key={c.id || c.n} href={siteUrl || undefined} target={siteUrl ? "_blank" : undefined} rel={siteUrl ? "noopener noreferrer" : undefined} className="mg-customer-card" style={{ textDecoration: 'none', color: 'inherit', display: 'block', background: '#fff', border: `1px solid ${BRAND.line}`, borderRadius: 18, overflow: 'hidden', cursor: siteUrl ? 'pointer' : 'default' }}>
                <div style={{ height: 140, background: c.c, padding: '20px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: BRAND.ink }}>{c.n.split(' ').pop()[0]}</div>
                    <Icon name="arrow" size={16} color={BRAND.ink} />
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>{c.n}</div>
                    <div style={{ fontSize: 12, color: BRAND.ink2, marginTop: 2, fontFamily: 'ui-monospace,monospace', direction: 'ltr', textAlign: 'right' }}>{c.d}</div>
                  </div>
                </div>
                <div style={{ padding: '14px 22px', display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: BRAND.muted }}>
                  <span>{c.city}</span>
                  <span style={{ fontWeight: 700, color: BRAND.ink2 }}>{c.t}</span>
                </div>
              </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== BLOG TEASER ===== */}
      {sections.blogTeaser && <BlogTeaser isMobile={false} />}

      {/* ===== FAQ ===== */}
      <section style={{ padding: '100px 0', background: '#FAFBFD' }}>
        <div style={{ maxWidth: 920, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 50, fontWeight: 800, letterSpacing: '-0.03em', margin: 0 }}>سوالات متداول</h2>
            <p style={{ fontSize: 16, color: BRAND.muted, marginTop: 12 }}>پاسخ به پرتکرارترین سوال‌های شما.</p>
          </div>
          {((window.SEED && window.SEED.faqs && window.SEED.faqs.length > 0) ? window.SEED.faqs.map(f => [f.q, f.a]) : [
            ['آیا برای استفاده از مگراز نیاز به نصب نرم‌افزار خاصی هست؟', 'خیر. مگراز روی اندروید، ویندوز و نسخه‌ی وب iOS اجرا می‌شود. اطلاعات شما در فضای ابری ذخیره می‌شود و از هر دستگاهی قابل دسترسی است.'],
            ['آیا اطلاعات کارگاه من امن است؟', 'بله. تمام داده‌ها روی سرورهای ابری امن با رمزنگاری انتها به انتها ذخیره می‌شوند. بک‌آپ خودکار روزانه گرفته می‌شود.'],
            ['آیا می‌توانم از مگراز با چند کارمند به‌طور همزمان استفاده کنم؟', 'بله. می‌توانید برای هر کارمند یک حساب با سطح دسترسی مشخص ایجاد کنید. عملکرد هر نفر در گزارش‌ها قابل پیگیری است.'],
            ['آیا پشتیبانی از لباس‌های محلی مانند بلوچی و کوردی وجود دارد؟', 'بله. مگراز برای فرهنگ‌های مختلف ایران طراحی شده و قالب‌های اندازه‌گیری ویژه‌ی لباس‌های بلوچی، کوردی، عربی، ترکمن و سفارشی دارد.'],
            ['آیا می‌توانم پنل رهگیری مشتری اختصاصی داشته باشم؟', 'بله. به هر کارگاه یک زیردامنه و صفحه‌ی لندینگ اختصاصی می‌دهیم. مشتری شما با لینک پیامک‌شده می‌تواند مراحل سفارشش را پیگیری کند.'],
            ['روی آیفون چطور از مگراز استفاده کنم؟', 'نسخه‌ی وب iOS هم‌اکنون فعال است. کافی است وب‌اپ مگراز را در مرورگر Safari باز کنید و آن را به صفحه‌ی اصلی اضافه کنید تا مثل یک اپ نصب‌شده کار کند.'],
          ]).map(([q, a], i) => (
            <div key={i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)} style={{ background: '#fff', borderRadius: 14, border: `1px solid ${BRAND.line}`, marginBottom: 10, cursor: 'pointer', overflow: 'hidden' }}>
              <div className="mg-faq-row" style={{ padding: '20px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>{q}</span>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: openFaq === i ? BRAND.ink : BRAND.blueSoft, color: openFaq === i ? '#fff' : BRAND.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all .25s cubic-bezier(.16,1,.3,1)' }}>
                  <span style={{ fontSize: 18, fontWeight: 700, lineHeight: 1, transition: 'transform .25s ease', transform: openFaq === i ? 'rotate(180deg)' : 'none', display: 'inline-block' }}>{openFaq === i ? '−' : '+'}</span>
                </div>
              </div>
              <div style={{ maxHeight: openFaq === i ? '400px' : 0, overflow: 'hidden', transition: 'max-height 0.32s cubic-bezier(.16,1,.3,1), opacity 0.22s ease', opacity: openFaq === i ? 1 : 0 }}>
                <div style={{ padding: '0 22px 22px', fontSize: 14.5, color: BRAND.muted, lineHeight: 1.75 }}>{a}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== DOWNLOAD ===== */}
      {sections.downloads && (
      <section id="download" style={{ padding: '100px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ background: `linear-gradient(135deg, ${BRAND.blue} 0%, ${BRAND.blueDeep} 100%)`, borderRadius: 28, padding: '70px 60px', color: '#fff', position: 'relative', overflow: 'hidden' }}>
            {/* deco scissors */}
            <svg style={{ position: 'absolute', top: -40, insetInlineStart: -40, opacity: .08 }} width="260" height="260" viewBox="0 0 64 64">
              <LogoMark size={260} color="#fff" />
            </svg>
            <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 50, alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, opacity: .8, letterSpacing: '0.05em', marginBottom: 14 }}>دانلود مگراز</div>
                <h2 style={{ fontSize: 52, fontWeight: 800, letterSpacing: '-0.03em', margin: 0, lineHeight: 1.05, color: '#fff' }}>روی هر دستگاهی،<br />با یک کلیک.</h2>
                <p style={{ fontSize: 16, opacity: .85, marginTop: 16, lineHeight: 1.7 }}>{window.SEED?.download_settings?.top_message || "اندروید، ویندوز، نسخه‌ی وب iOS و رابط پرینتر — همه آماده‌ی استفاده."}</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14 }}>
                {DOWNLOAD_ITEMS.map((d) => {
                  const isAndroid = d.id === 'android';
                  const isPrinter = d.id === 'printer';
                  return (
                  <div key={d.id} style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  <a href={isAndroid ? undefined : (d.href || (isPrinter ? d.guide : '#'))}
                    onClick={isAndroid ? (e) => { e.preventDefault(); setAndroidOpen(true); } : undefined}
                    target={isAndroid ? undefined : "_blank"}
                    rel={isAndroid ? undefined : "noopener noreferrer"}
                    className={d.soon ? '' : 'mg-dl-card'}
                    style={{
                    background: d.soon ? 'rgba(255,255,255,.08)' : '#fff',
                    color: d.soon ? '#fff' : BRAND.ink,
                    border: d.soon ? '1px dashed rgba(255,255,255,.3)' : 'none',
                    borderRadius: 16, padding: '18px 22px', textDecoration: 'none',
                    display: 'flex', alignItems: 'center', gap: 14,
                    position: 'relative', cursor: 'pointer',
                  }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: d.soon ? 'rgba(255,255,255,.1)' : '#F4F6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <PlatformLogo name={d.logo} size={26} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 11, opacity: .65, fontWeight: 600, whiteSpace: 'nowrap' }}>{d.soon ? 'بزودی در دسترس' : (isAndroid ? 'مستقیم یا کافه‌بازار' : isPrinter ? 'راهنمای نصب' : 'دانلود برای')}</div>
                      <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2, letterSpacing: '-0.01em' }}>{d.label.replace('دانلود برای ', '').replace(' · بزودی', '')}</div>
                      <div style={{ fontSize: 11, opacity: .6, marginTop: 2, direction: 'ltr', textAlign: 'right' }}>{d.sub}</div>
                    </div>
                    {isAndroid && (
                      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 800, color: BRAND.blue, whiteSpace: 'nowrap' }}>
                        انتخاب منبع
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                      </div>
                    )}
                    {isPrinter && (
                      <div
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.href = d.guide || PRINTER_GUIDE_HREF; }}
                        style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 800, color: BRAND.blue, whiteSpace: 'nowrap', cursor: 'pointer' }}
                      >
                        راهنما
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
                      </div>
                    )}
                  </a>
                  {d.prereq && (
                    <a href={PREREQ_GUIDE_HREF} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,.75)', textDecoration: 'none', padding: '0 4px' }}>
                      <Icon name="info" size={13} color="rgba(255,255,255,.75)" />
                      پیش‌نیاز نصب دارد — مشاهده راهنما
                    </a>
                  )}
                  </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <AndroidSourcePicker open={androidOpen} onClose={() => setAndroidOpen(false)} />
      </section>
      )}

      {/* ===== CONTACT / FOOTER ===== */}
      {(() => {
        const footerSettings = seed.footer_settings || {};
        const contactData = seed.contact || {};
        const description = footerSettings.description || "نرم‌افزار جامع مدیریت کارگاه‌های خیاطی. از اندازه‌گیری تا تحویل، با شما در هر مرحله.";
        const demoBtn = footerSettings.demo_btn || { text: "درخواست دموی رایگان", link: "/contact", show: true, new_tab: false };
        const copyright = footerSettings.copyright || "© ۱۴۰۴ مگراز — تمام حقوق محفوظ است.";
        const creditText = footerSettings.credit_text || "شرکت چابک پرداز میران";
        const creditLink = footerSettings.credit_link || "https://cpmiran.ir";
        const creditShow = footerSettings.credit_show !== false;

        const defaultMenus = [
          {
            title: 'محصول',
            items: [['امکانات نرم‌افزار', '/#features'], ['دانلود', '/#download'], ['تغییرات نسخه‌ها', '/changelog'], ['بلاگ', '/blog'], ['نقشه‌ی راه', '/changelog#roadmap'], ['وضعیت سرویس', '#']].map(([label, link]) => ({ label, link, new_tab: false }))
          },
          {
            title: 'برای مشتریان',
            items: [['ورود به پنل مدیریت', '#'], ['صفحه‌ی رهگیری سفارش', '#'], ['درخواست وبسایت اختصاصی', '/contact'], ['مرکز راهنما', '/support'], ['آموزش‌های ویدئویی', '#']].map(([label, link]) => ({ label, link, new_tab: false }))
          },
          {
            title: 'شرکت',
            items: [['درباره ما', '/about'], ['تماس با ما', '/contact'], ['بلاگ', '/blog'], ['فرصت‌های شغلی', '#'], ['نمایندگان', '#']].map(([label, link]) => ({ label, link, new_tab: false }))
          }
        ];
        const menus = footerSettings.menus || defaultMenus;
        
        const defaultChannels = [
          { key: 'phone', ic: 'phone', label: 'تلفن گویا', val: '۰۲۱ ۲۸۴۲ ۸۴۴۸', on: true },
          { key: 'mail',  ic: 'mail',  label: 'ایمیل پشتیبانی', val: 'support@megraz.com', on: true },
          { key: 'telegram', ic: 'chat',  label: 'تلگرام',    val: '@megraz_support', on: true },
          { key: 'instagram', ic: 'chat',  label: 'اینستاگرام', val: 'megraz_official', on: true },
          { key: 'whatsapp', ic: 'chat',  label: 'واتساپ',    val: '+98 21 2842 8448', on: true },
          { key: 'youtube', ic: 'video',  label: 'یوتیوب',    val: 'megraz_channel', on: true }
        ];
        const channels = contactData.channels || defaultChannels;
        const socials = channels.filter(c => ['telegram', 'instagram', 'whatsapp', 'youtube', 'eitaa', 'bale'].includes(c.key) && c.on && c.val);
        
        const resolveSocialLink = (key, val) => {
          if (!val) return '#';
          if (val.startsWith('http://') || val.startsWith('https://')) return val;
          const clean = val.replace(/^@/, '');
          switch (key) {
            case 'telegram': return `https://t.me/${clean}`;
            case 'instagram': return `https://instagram.com/${clean}`;
            case 'whatsapp': return `https://wa.me/${clean.replace(/[\s\+]/g, '')}`;
            case 'youtube': return `https://youtube.com/${clean}`;
            case 'eitaa': return `https://eitaa.com/${clean}`;
            case 'bale': return `https://ble.ir/${clean}`;
            default: return '#';
          }
        };

        const phoneChannel = channels.find(c => c.key === 'phone') || { val: contactData.phone || "۰۲۱-۹۱۰۰۸۱۲۳", on: true };
        const mailChannel = channels.find(c => c.key === 'mail') || { val: contactData.email || "hello@megraz.com", on: true };

        const gridColumns = `1.6fr ${'1fr '.repeat(menus.length)}1.4fr`;

        return (
          <footer style={{ background: BRAND.ink, color: 'rgba(255,255,255,.7)', padding: '80px 0 32px' }}>
            <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: gridColumns, gap: 50, paddingBottom: 56, borderBottom: '1px solid rgba(255,255,255,.08)' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                    <LogoMark size={32} color={BRAND.blue} />
                    <span style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>مگراز</span>
                  </div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.75, margin: 0, maxWidth: 320 }}>{description}</p>
                  {socials.length > 0 && (
                    <div style={{ marginTop: 24, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {socials.map((s) => (
                        <a
                          key={s.key}
                          href={resolveSocialLink(s.key, s.val)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            padding: '8px 14px', borderRadius: 999, background: 'rgba(255,255,255,.05)',
                            fontSize: 12, fontWeight: 600, color: '#fff', textDecoration: 'none',
                            transition: 'all 0.2s', display: 'inline-block'
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,.15)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,.05)'; }}
                        >
                          {s.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                {menus.map((col, idx) => (
                  <div key={idx}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 16, letterSpacing: '-0.01em' }}>{col.title}</div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {col.items.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          <a
                            href={item.link}
                            target={item.new_tab ? "_blank" : "_self"}
                            rel={item.new_tab ? "noopener noreferrer" : undefined}
                            className="mg-footer-link" style={{ color: 'rgba(255,255,255,.7)', textDecoration: 'none', fontSize: 13.5 }}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 16 }}>تماس با ما</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 13.5 }}>
                    {phoneChannel.on && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Icon name="phone" size={15} color={BRAND.blue} /> {fa(phoneChannel.val)}
                      </div>
                    )}
                    {mailChannel.on && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Icon name="mail" size={15} color={BRAND.blue} /> {mailChannel.val}
                      </div>
                    )}
                    {demoBtn.show !== false && (
                      <a
                        href={demoBtn.link || "/contact"}
                        target={demoBtn.new_tab ? "_blank" : "_self"}
                        rel={demoBtn.new_tab ? "noopener noreferrer" : undefined}
                        style={{
                          marginTop: 6, padding: '10px 14px', background: BRAND.blue,
                          color: '#fff', borderRadius: 10, fontSize: 13, fontWeight: 700,
                          textDecoration: 'none', textAlign: 'center', transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
                      >
                        {demoBtn.text || "درخواست دموی رایگان"}
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div style={{ paddingTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, flexWrap: 'wrap', gap: 8 }}>
                <span>{copyright}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', gap: 22, opacity: .6 }}><span>قوانین استفاده</span><span>حریم خصوصی</span><span>کوکی‌ها</span></span>
                  {lang === 'fa' && creditShow && creditText && (
                    <a href={creditLink} target="_blank" rel="noopener noreferrer" className="cpm-credit-link">
                      <em className="cpm-credit-heart">♥</em>
                      {creditText}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </footer>
        );
      })()}
    </div>
  );
};

window.VarB = VarB;
