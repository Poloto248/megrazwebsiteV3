// CONTACT PAGE — contact methods + form. Responsive.

const ContactPage = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const dir = window.getLangDir(lang);
  const [sent, setSent] = React.useState(false);
  const wrap = { maxWidth: 1100, margin: '0 auto', padding: isMobile ? '0 20px' : '0 32px' };
  const field = { width: '100%', padding: '13px 15px', borderRadius: 12, border: `1px solid ${BRAND.line}`, fontFamily: 'inherit', fontSize: 14.5, background: '#fff', color: BRAND.ink, boxSizing: 'border-box' };
  const labelStyle = { display: 'block', fontSize: 13.5, fontWeight: 700, color: BRAND.ink2, marginBottom: 8 };

  return (
    <div style={{ width: '100%', background: '#fff', fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif', direction: dir, color: BRAND.ink, letterSpacing: '-0.01em', overflowX: 'hidden' }}>
      <SiteHeader active="contact" />
      <PageHero eyebrow={window.t('contact.eyebrow')} title={window.t('contact.hero.title')} subtitle={window.t('contact.hero.subtitle')} isMobile={isMobile} />

      <section style={{ ...wrap, paddingTop: isMobile ? 44 : 80, paddingBottom: isMobile ? 56 : 96 }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? 32 : 56, alignItems: 'start' }}>

          {/* info cards */}
          {(() => {
            const contactData = window.SEED?.contact || {};
            const phone    = contactData.phone    || "۰۲۱-۹۱۰۰۸۱۲۳";
            const email    = contactData.email    || "hello@megraz.com";
            const whatsapp = contactData.whatsapp || "۰۹۱۲۰۰۰۰۰۰۰";
            const hours    = contactData.hours    || "شنبه تا پنجشنبه، ۹ تا ۱۸";
            const address  = contactData.address  || "تهران، خیابان ولیعصر، نرسیده به پارک‌وی، برج نگار، طبقه ۸";

            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { i: 'phone', t: window.t('contact.phone'),          v: fa(phone),    d: hours },
                  { i: 'mail',  t: window.t('contact.email.label'),    v: email,        d: 'پاسخ در کمتر از ۲۴ ساعت' },
                  { i: 'sms',   t: window.t('contact.whatsapp.label'), v: fa(whatsapp), d: 'پاسخ سریع در ساعات کاری' },
                ].map((c) => (
                  <div key={c.t} className="mg-card" style={{ display: 'flex', gap: 14, padding: '18px 18px', background: '#fff', border: `1px solid ${BRAND.line}`, borderRadius: 16 }}>
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: BRAND.blueSoft, color: BRAND.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={c.i} size={22} /></div>
                    <div>
                      <div style={{ fontSize: 13.5, color: BRAND.muted, fontWeight: 600 }}>{c.t}</div>
                      <div style={{ fontSize: 16.5, fontWeight: 800, marginTop: 3, letterSpacing: '-0.01em', direction: c.i === 'mail' ? 'ltr' : dir, textAlign: dir === 'rtl' ? 'right' : 'left' }}>{c.v}</div>
                      <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 4 }}>{c.d}</div>
                    </div>
                  </div>
                ))}
                <div style={{ padding: '18px 18px', background: BRAND.ink, borderRadius: 16, color: '#fff' }}>
                  <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>{window.t('contact.address.label')}</div>
                  <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,.7)', lineHeight: 1.8 }}>{address}</div>
                </div>
              </div>
            );
          })()}

          {/* form */}
          <div style={{ background: '#fff', border: `1px solid ${BRAND.line}`, borderRadius: 22, padding: isMobile ? '24px 20px' : '36px 36px', boxShadow: '0 18px 50px -28px rgba(11,16,32,.18)' }}>
            {(() => {
              const formCfg      = window.SEED?.contact?.form || {};
              const formHeading  = formCfg.title    || window.t('contact.form.title');
              const formSubjects = formCfg.subjects || ['مشاوره و خرید', 'درخواست وب‌سایت اختصاصی', 'پشتیبانی فنی', 'همکاری و نمایندگی', 'سایر'];
              return sent ? (
                <div style={{ textAlign: 'center', padding: '40px 10px' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#DDF3E0', color: '#0E9E5C', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}><Icon name="check" size={34} /></div>
                  <h3 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px' }}>{window.t('contact.success')}</h3>
                </div>
              ) : (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const form    = e.target;
                  const name    = form.elements[0].value;
                  const phone   = form.elements[1].value;
                  const email   = form.elements[2].value;
                  const subject = form.elements[3].value;
                  const preview = form.elements[4].value;
                  fetch('/api/messages', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, phone, subject, preview })
                  })
                  .then(res => res.json())
                  .then(() => setSent(true))
                  .catch(() => setSent(true));
                }}>
                  <h3 style={{ fontSize: isMobile ? 22 : 26, fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 22px' }}>{formHeading}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 16, marginBottom: 16 }}>
                    <div><label style={labelStyle}>{window.t('contact.form.name')}</label><input required style={field} placeholder="مثلاً نوید رضایی" /></div>
                    <div><label style={labelStyle}>شماره تماس</label><input required style={{ ...field, direction: 'ltr', textAlign: 'right' }} placeholder="۰۹۱۲ ..." /></div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 16, marginBottom: 16 }}>
                    <div><label style={labelStyle}>{window.t('contact.form.email')}</label><input type="email" required style={{ ...field, direction: 'ltr', textAlign: 'right' }} placeholder="name@domain.com" /></div>
                    <div><label style={labelStyle}>موضوع</label>
                      <select style={field}>
                        {formSubjects.map((s, i) => <option key={i}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: 22 }}><label style={labelStyle}>{window.t('contact.form.message')}</label><textarea required rows={isMobile ? 4 : 5} style={{ ...field, resize: 'vertical' }} placeholder="پیام‌تان را بنویسید..." /></div>
                  <button type="submit" className="mg-form-btn" style={{ width: '100%', background: BRAND.blue, color: '#fff', border: 'none', borderRadius: 13, padding: '15px 0', fontSize: 15.5, fontWeight: 800, fontFamily: 'inherit', cursor: 'pointer' }}>{window.t('contact.form.submit')}</button>
                </form>
              );
            })()}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

window.ContactPage = ContactPage;
