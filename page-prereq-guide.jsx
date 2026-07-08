// PREREQUISITE / RUNTIME-ERROR GUIDE — a focused page linked from the small
// "پیش‌نیاز نصب دارد" note under the Windows download card. Shows the error
// the user is likely seeing, then gets them to the fix in two steps.

const MockErrorDialog = ({ isMobile }) => (
  <div style={{
    maxWidth: 420, margin: '0 auto', borderRadius: 10, overflow: 'hidden',
    border: '1px solid #D7DCE6', boxShadow: '0 24px 60px -24px rgba(11,16,32,.35)',
    fontFamily: 'system-ui, -apple-system, sans-serif', direction: 'ltr',
  }}>
    <div style={{ background: '#F3F4F7', borderBottom: '1px solid #E1E4EA', padding: '9px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 12.5, color: '#3A3F4B', fontWeight: 600 }}>Megraz.exe — System Error</span>
      <span style={{ width: 12, height: 12, borderRadius: 3, background: '#E1E4EA', display: 'inline-block' }} />
    </div>
    <div style={{ background: '#fff', padding: '22px 20px', display: 'flex', gap: 14 }}>
      <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#FDECEC', color: '#D6433D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 18, fontWeight: 800 }}>!</div>
      <div>
        <div style={{ fontSize: 13.5, color: '#22262E', lineHeight: 1.6 }}>
          This application failed to start because <b>.NET Desktop Runtime</b> was not found.
        </div>
        <div style={{ fontSize: 12, color: '#8A8F9C', marginTop: 8 }}>Error code: 0xc0000135</div>
      </div>
    </div>
    <div style={{ background: '#F9FAFB', borderTop: '1px solid #E1E4EA', padding: '10px 14px', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
      <span style={{ fontSize: 12.5, color: '#5A6072', padding: '6px 14px', border: '1px solid #D7DCE6', borderRadius: 6, background: '#fff' }}>Close</span>
    </div>
  </div>
);

const PrereqGuidePage = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const wrap = { maxWidth: 760, margin: '0 auto', padding: isMobile ? '0 20px' : '0 32px' };

  const seed = (window.SEED && window.SEED.prereq_guide) || {};
  const eyebrow = seed.eyebrow || 'رفع خطای اجرا';
  const title = seed.title || 'با این خطا هنگام باز کردن مگراز مواجه شدید؟';
  const subtitle = seed.subtitle || 'نسخه‌ی ویندوز و رابط پرینتر مگراز به یک پیش‌نیاز نیاز دارند. اگر نصب نشده باشد، برنامه با پیغام زیر باز نمی‌شود.';

  const s1 = seed.step1 || {};
  const step1Title = s1.title || 'پیش‌نیاز را دانلود و نصب کنید';
  const step1Desc = s1.description || 'دلیل این خطا نبود «Microsoft .NET Desktop Runtime ۶» روی سیستم شماست. آن را دانلود کرده و فایل نصب را اجرا کنید؛ نصب کمتر از یک دقیقه طول می‌کشد.';
  const step1BtnText = s1.btnText || 'دانلود پیش‌نیاز (۵۶ مگابایت)';
  const step1BtnLink = s1.btnLink || '#';

  const s2 = seed.step2 || {};
  const step2Title = s2.title || 'مگراز را دوباره باز کنید';
  const step2Desc = s2.description || 'بعد از پایان نصب پیش‌نیاز، دوباره برنامه‌ی ویندوز یا رابط پرینتر را اجرا کنید. این بار باید بدون خطا باز شود.';

  const infoText = seed.infoText || 'رابط پرینتر علاوه بر این پیش‌نیاز، به دسترسی مدیر (Run as administrator) هم نیاز دارد. برای راهنمای کامل نصب و اجرای آن، این صفحه را ببینید.';
  const infoLinkText = seed.infoLinkText || 'این صفحه';
  const infoLinkUrl = seed.infoLinkUrl || '/printer-guide';

  const renderInfoText = () => {
    if (!infoLinkText || !infoText.includes(infoLinkText)) return infoText;
    const parts = infoText.split(infoLinkText);
    return parts.map((chunk, i, arr) => (
      React.createElement(React.Fragment, { key: i },
        chunk,
        i < arr.length - 1 && React.createElement('a', {
          href: infoLinkUrl,
          style: { color: BRAND.blue, fontWeight: 700, textDecoration: 'underline' }
        }, infoLinkText)
      )
    ));
  };

  return (
    <div style={{ width: '100%', background: '#fff', fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif', direction: 'rtl', color: BRAND.ink, letterSpacing: '-0.01em', overflowX: 'hidden' }}>
      <SiteHeader active="support" />

      <PageHero
        isMobile={isMobile}
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
      />

      <section style={{ ...wrap, paddingTop: isMobile ? 40 : 64, paddingBottom: isMobile ? 12 : 16 }}>
        <MockErrorDialog isMobile={isMobile} />
      </section>

      <section style={{ ...wrap, paddingTop: isMobile ? 40 : 56, paddingBottom: isMobile ? 48 : 80 }}>

        <div style={{ display: 'flex', gap: isMobile ? 14 : 20, padding: isMobile ? '22px 0' : '30px 0', borderBottom: `1px solid ${BRAND.line}` }}>
          <div style={{ width: isMobile ? 34 : 40, height: isMobile ? 34 : 40, borderRadius: 12, background: BRAND.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isMobile ? 15 : 17, fontWeight: 800, flexShrink: 0 }}>{fa(1)}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ fontSize: isMobile ? 19 : 23, fontWeight: 800, letterSpacing: '-0.02em', margin: '4px 0 12px' }}>{step1Title}</h2>
            <p style={{ fontSize: 14.5, color: BRAND.ink2, lineHeight: 1.8, margin: '0 0 16px' }}>
              {step1Desc}
            </p>
            <a href={step1BtnLink} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: BRAND.blue, color: '#fff', borderRadius: 12, padding: '13px 24px', fontSize: 14.5, fontWeight: 700, textDecoration: 'none', boxShadow: `0 8px 20px -8px ${BRAND.blue}80` }}>
              <Icon name="download" size={17} color="#fff" /> {step1BtnText}
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', gap: isMobile ? 14 : 20, padding: isMobile ? '22px 0' : '30px 0', borderBottom: `1px solid ${BRAND.line}` }}>
          <div style={{ width: isMobile ? 34 : 40, height: isMobile ? 34 : 40, borderRadius: 12, background: BRAND.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isMobile ? 15 : 17, fontWeight: 800, flexShrink: 0 }}>{fa(2)}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ fontSize: isMobile ? 19 : 23, fontWeight: 800, letterSpacing: '-0.02em', margin: '4px 0 12px' }}>{step2Title}</h2>
            <p style={{ fontSize: 14.5, color: BRAND.ink2, lineHeight: 1.8, margin: 0 }}>
              {step2Desc}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: BRAND.blueTint, borderRadius: 14, padding: '18px 20px', marginTop: 26 }}>
          <Icon name="info" size={19} color={BRAND.blue} />
          <p style={{ margin: 0, fontSize: 13.5, color: BRAND.ink2, lineHeight: 1.8 }}>
            {renderInfoText()}
          </p>
        </div>

      </section>

      <SiteFooter />
    </div>
  );
};

window.PrereqGuidePage = PrereqGuidePage;
