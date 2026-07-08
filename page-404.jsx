// 404 Page — matches Megraz design language
const Page404 = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const dir = window.getLangDir(lang);

  const brandName = (window.SEED && window.SEED.brand && window.SEED.brand.name) || 'مگراز';

  const wrap = {
    minHeight: '70vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: isMobile ? '60px 24px' : '80px 32px',
    textAlign: 'center',
  };

  const numStyle = {
    fontSize: isMobile ? 96 : 140,
    fontWeight: 900,
    lineHeight: 1,
    letterSpacing: '-0.04em',
    color: '#3D6FF5',
    marginBottom: 8,
    userSelect: 'none',
  };

  const titleStyle = {
    fontSize: isMobile ? 22 : 28,
    fontWeight: 800,
    color: '#0B1020',
    marginBottom: 12,
    letterSpacing: '-0.02em',
  };

  const descStyle = {
    fontSize: isMobile ? 14.5 : 16,
    color: '#6B7191',
    lineHeight: 1.7,
    maxWidth: 420,
    marginBottom: 36,
  };

  const btnRow = {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    flexWrap: 'wrap',
  };

  const btnPrimary = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: isMobile ? '11px 22px' : '13px 28px',
    background: '#3D6FF5',
    color: '#fff',
    borderRadius: 12,
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
    border: 'none',
    textDecoration: 'none',
  };

  const btnSecondary = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: isMobile ? '11px 22px' : '13px 28px',
    background: '#F0F2F8',
    color: '#2A2F45',
    borderRadius: 12,
    fontWeight: 700,
    fontSize: 15,
    cursor: 'pointer',
    border: 'none',
    textDecoration: 'none',
  };

  // Decorative scissors SVG using Megraz brand icon
  const ScissorDeco = () => (
    <svg width={isMobile ? 48 : 64} height={isMobile ? 48 : 64} viewBox="0 0 64 64" fill="none"
      style={{ marginBottom: 20, opacity: 0.18 }}>
      <path d="M19 50 L31.5 14 M45 50 L32.5 14" stroke="#3D6FF5" strokeWidth="7.5"
        strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17" cy="49" r="7.5" stroke="#3D6FF5" strokeWidth="4.5" fill="none" />
      <circle cx="47" cy="49" r="7.5" stroke="#3D6FF5" strokeWidth="4.5" fill="none" />
      <path d="M25 33 L39 33" stroke="#3D6FF5" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );

  return (
    <React.Fragment>
      <SiteHeader active="" />
      <main style={{ ...wrap, direction: dir }}>
        <ScissorDeco />
        <div style={numStyle}>۴۰۴</div>
        <div style={titleStyle}>{window.t('404.title')}</div>
        <p style={descStyle}>{window.t('404.desc')}</p>
        <div style={btnRow}>
          <a href="/" style={btnPrimary}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            {window.t('404.home')}
          </a>
          <a href="/support" style={btnSecondary}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            {window.t('404.support')}
          </a>
        </div>
      </main>
      <SiteFooter />
    </React.Fragment>
  );
};
