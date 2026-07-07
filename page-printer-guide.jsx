// PRINTER INTERFACE INSTALL GUIDE — walks the user through the .NET
// prerequisite, downloading the driver, and running it with admin rights
// (both per-launch and set permanently via file Properties).

const GuideStep = ({ n, title, children, isMobile }) => (
  <div style={{ display: 'flex', gap: isMobile ? 14 : 20, padding: isMobile ? '22px 0' : '30px 0', borderBottom: `1px solid ${BRAND.line}` }}>
    <div style={{
      width: isMobile ? 34 : 40, height: isMobile ? 34 : 40, borderRadius: 12, background: BRAND.ink, color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isMobile ? 15 : 17, fontWeight: 800, flexShrink: 0,
    }}>{n}</div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <h2 style={{ fontSize: isMobile ? 19 : 23, fontWeight: 800, letterSpacing: '-0.02em', margin: '4px 0 12px' }}>{title}</h2>
      {children}
    </div>
  </div>
);

const GuideOrderedList = ({ items }) => (
  <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
    {items.map((it, i) => (
      <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14.5, color: BRAND.ink2, lineHeight: 1.75 }}>
        <span style={{ flexShrink: 0, width: 22, height: 22, borderRadius: 999, background: BRAND.blueSoft, color: BRAND.blue, fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>{fa(i + 1)}</span>
        <span>{it}</span>
      </li>
    ))}
  </ol>
);

const PrinterGuidePage = () => {
  const isMobile = useIsMobileSite();
  const wrap = { maxWidth: 760, margin: '0 auto', padding: isMobile ? '0 20px' : '0 32px' };

  return (
    <div style={{ width: '100%', background: '#fff', fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif', direction: 'rtl', color: BRAND.ink, letterSpacing: '-0.01em', overflowX: 'hidden' }}>
      <SiteHeader active="support" />

      <PageHero
        isMobile={isMobile}
        eyebrow="راهنمای نصب"
        title="نصب و اجرای رابط پرینتر حرارتی"
        subtitle="رابط پرینتر برای اتصال به پرینترهای حرارتی فیش، به یک پیش‌نیاز و اجرای همیشگی با دسترسی مدیر نیاز دارد. این ۴ مرحله را یک‌بار انجام دهید."
      />

      <section style={{ ...wrap, paddingTop: isMobile ? 8 : 16, paddingBottom: isMobile ? 48 : 80 }}>

        <GuideStep n={fa(1)} title="نصب پیش‌نیاز" isMobile={isMobile}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: '#FFF8ED', border: '1px solid #F3DDA8', borderRadius: 14, padding: '16px 18px', marginBottom: 16 }}>
            <Icon name="alert" size={19} color="#B87B14" />
            <p style={{ margin: 0, fontSize: 14, color: '#8A5A0E', lineHeight: 1.8 }}>
              رابط پرینتر و نسخه‌ی ویندوز مگراز روی «Microsoft .NET Desktop Runtime ۶» اجرا می‌شوند. اگر هنگام باز کردن برنامه با خطا مواجه شدید، <a href={`${PREREQ_GUIDE_HREF}`} style={{ color: '#8A5A0E', fontWeight: 700, textDecoration: 'underline' }}>این راهنما</a> را ببینید.
            </p>
          </div>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: BRAND.ink, border: `1.5px solid ${BRAND.line}`, borderRadius: 12, padding: '12px 20px', fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
            <Icon name="download" size={16} color={BRAND.ink} /> دانلود پیش‌نیاز (.NET Desktop Runtime ۶)
          </a>
        </GuideStep>

        <GuideStep n={fa(2)} title="دانلود رابط پرینتر" isMobile={isMobile}>
          <p style={{ fontSize: 14.5, color: BRAND.ink2, lineHeight: 1.8, margin: '0 0 16px' }}>
            پس از نصب پیش‌نیاز، فایل رابط پرینتر را دانلود و اجرا کنید.
          </p>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: BRAND.blue, color: '#fff', borderRadius: 12, padding: '12px 22px', fontSize: 14, fontWeight: 700, textDecoration: 'none', boxShadow: `0 8px 20px -8px ${BRAND.blue}80` }}>
            <Icon name="download" size={16} color="#fff" /> دانلود رابط پرینتر — نسخه ۱٫۸٫۳
          </a>
        </GuideStep>

        <GuideStep n={fa(3)} title="اجرا با دسترسی مدیر" isMobile={isMobile}>
          <p style={{ fontSize: 14.5, color: BRAND.ink2, lineHeight: 1.8, margin: '0 0 14px' }}>
            رابط پرینتر برای دسترسی به درگاه پرینتر حرارتی حتماً باید با «دسترسی مدیر» (Run as administrator) اجرا شود؛ در غیر این‌صورت چاپ فیش انجام نمی‌شود.
          </p>
          <GuideOrderedList items={[
            'روی فایل اجرایی رابط پرینتر راست‌کلیک کنید.',
            'گزینه‌ی «Run as administrator» را انتخاب کنید.',
          ]} />
        </GuideStep>

        <GuideStep n={fa(4)} title="تنظیم اجرای همیشگی با دسترسی مدیر" isMobile={isMobile}>
          <p style={{ fontSize: 14.5, color: BRAND.ink2, lineHeight: 1.8, margin: '0 0 14px' }}>
            برای این‌که مجبور نباشید هر بار این کار را تکرار کنید، می‌توانید اجرای همیشگی با دسترسی مدیر را یک‌بار برای همیشه تنظیم کنید:
          </p>
          <GuideOrderedList items={[
            'روی فایل اجرایی رابط پرینتر راست‌کلیک کرده و «Properties» را باز کنید.',
            'به تب «Compatibility» بروید.',
            'گزینه‌ی «Run this program as administrator» را فعال کنید.',
            'روی «Apply» و سپس «OK» بزنید.',
          ]} />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: BRAND.blueTint, borderRadius: 14, padding: '16px 18px', marginTop: 16 }}>
            <Icon name="shield" size={19} color={BRAND.blue} />
            <p style={{ margin: 0, fontSize: 13.5, color: BRAND.ink2, lineHeight: 1.8 }}>
              پس از این تنظیم، رابط پرینتر همیشه به‌صورت خودکار با دسترسی مدیر اجرا می‌شود و دیگر نیازی به راست‌کلیک در هر بار اجرا نیست.
            </p>
          </div>
        </GuideStep>

      </section>

      <SiteFooter />
    </div>
  );
};

window.PrinterGuidePage = PrinterGuidePage;
