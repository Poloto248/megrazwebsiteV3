// Shared atoms across the three landing variations
// Logo marks, screenshot frames, language pill, download bar, scissor SVG accents.

const BRAND = {
  blue: '#3D6FF5',
  blueDeep: '#2D4FD9',
  blueSoft: '#EEF2FE',
  blueTint: '#F5F7FF',
  ink: '#0B1020',
  ink2: '#2A2F45',
  muted: '#6B7191',
  line: '#E6E8EF',
  paper: '#FFFFFF',
  cream: '#FBF8F2',
};

// === LOGO MARK (inline SVG so it scales and re-colors cleanly) ============
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    .custom-svg-logo svg {
      width: 100% !important;
      height: 100% !important;
      max-width: 100%;
      max-height: 100%;
    }
  `;
  document.head.appendChild(style);
}

const LogoMark = ({ size = 28, color = BRAND.blue }) => {
  const logo = window.SEED && window.SEED.brand && window.SEED.brand.logo_svg;
  if (logo) {
    if (logo.trim().startsWith('<svg')) {
      return (
        <div
          className="custom-svg-logo"
          style={{ width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color }}
          dangerouslySetInnerHTML={{ __html: logo }}
        />
      );
    } else {
      return (
        <img
          src={logo}
          alt="Logo"
          style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
        />
      );
    }
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {/* Two intersecting scissor loops that meet at the top in an A-peak */}
      <path
        d="M19 50 L31.5 14 M45 50 L32.5 14"
        stroke={color}
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17" cy="49" r="7.5" stroke={color} strokeWidth="4.5" fill="none" />
      <circle cx="47" cy="49" r="7.5" stroke={color} strokeWidth="4.5" fill="none" />
      {/* Crossbar of the A */}
      <path
        d="M25 33 L39 33"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
};

const Wordmark = ({ size = 22, color = BRAND.ink }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <LogoMark size={size + 6} color={BRAND.blue} />
    <span
      style={{
        fontWeight: 800,
        fontSize: size,
        color,
        letterSpacing: '-0.02em',
        fontFamily: '"Estedad", "Vazirmatn", system-ui, sans-serif',
      }}
    >
      مگراز
    </span>
  </div>
);

// === LANGUAGE PILL =========================================================
// Tiny segmented control with a current-language label that opens a menu.
// Variations style the chrome differently but use the same labels.
const LANGS = [
  { code: 'fa', label: 'فارسی', flag: '🇮🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'ku', label: 'کوردی', flag: '🇮🇶' },
  { code: 'bal', label: 'بلوچی', flag: '🏳️' },
];

const LangPill = ({ variant = 'a', tone = 'light' }) => {
  const [open, setOpen] = React.useState(false);
  const [cur, setCur] = React.useState('fa');
  const current = LANGS.find((l) => l.code === cur);
  const dark = tone === 'dark';
  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 12px',
          borderRadius: variant === 'b' ? 999 : 10,
          border: `1px solid ${dark ? 'rgba(255,255,255,.12)' : BRAND.line}`,
          background: dark ? 'rgba(255,255,255,.04)' : '#fff',
          color: dark ? '#fff' : BRAND.ink,
          fontFamily: 'inherit',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          letterSpacing: '-0.01em',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        {current.label}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            background: '#fff',
            borderRadius: 12,
            border: `1px solid ${BRAND.line}`,
            boxShadow: '0 18px 40px rgba(11,16,32,.12)',
            padding: 6,
            minWidth: 160,
            zIndex: 50,
          }}
        >
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => { setCur(l.code); setOpen(false); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                padding: '8px 10px',
                borderRadius: 8,
                border: 'none',
                background: l.code === cur ? BRAND.blueSoft : 'transparent',
                color: BRAND.ink,
                fontFamily: 'inherit',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                textAlign: 'right',
              }}
            >
              <span style={{ fontSize: 14 }}>{l.flag}</span>
              <span>{l.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// === DEVICE FRAMES =========================================================
// Highly polished frames for screenshots. Two sizes:
// - DesktopFrame: macOS-style window with traffic lights and a tiny URL bar
// - PhoneFrame: simplified iPhone shell with a centered notch
// Children are clipped + scaled appropriately.

const DesktopFrame = ({ children, width = 760, height = 480, url = 'app.megraz.com/dashboard', shadow = true, accent = BRAND.blue }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 14,
      background: '#fff',
      border: `1px solid ${BRAND.line}`,
      boxShadow: shadow
        ? '0 30px 60px -20px rgba(11,16,32,.22), 0 12px 30px -8px rgba(11,16,32,.10), 0 0 0 1px rgba(11,16,32,.04)'
        : 'none',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    {/* Title bar */}
    <div
      style={{
        height: 36,
        background: '#FAFBFD',
        borderBottom: `1px solid ${BRAND.line}`,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        gap: 12,
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', gap: 6 }}>
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FF5F57' }} />
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FEBC2E' }} />
        <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28C840' }} />
      </div>
      <div
        style={{
          flex: 1,
          height: 22,
          margin: '0 60px',
          background: '#fff',
          border: `1px solid ${BRAND.line}`,
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'ui-monospace, SF Mono, Menlo, monospace',
          fontSize: 10.5,
          color: BRAND.muted,
          letterSpacing: 0,
          direction: 'ltr',
        }}
      >
        <span style={{ color: accent, marginInlineEnd: 4 }}>●</span> {url}
      </div>
      <div style={{ width: 33 }} />
    </div>
    {/* Content */}
    <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>{children}</div>
  </div>
);

const PhoneFrame = ({ children, width = 270, height = 560, shadow = true }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 42,
      background: '#0B1020',
      padding: 9,
      boxShadow: shadow
        ? '0 30px 60px -15px rgba(11,16,32,.35), 0 10px 25px -5px rgba(11,16,32,.18), 0 0 0 1px rgba(11,16,32,.08)'
        : 'none',
      position: 'relative',
    }}
  >
    {/* Side rails (subtle hardware lines) */}
    <div style={{ position: 'absolute', insetInlineStart: -1.5, top: 110, width: 3, height: 38, background: '#1a1f3a', borderRadius: '0 2px 2px 0' }} />
    <div style={{ position: 'absolute', insetInlineStart: -1.5, top: 160, width: 3, height: 60, background: '#1a1f3a', borderRadius: '0 2px 2px 0' }} />
    <div style={{ position: 'absolute', insetInlineEnd: -1.5, top: 130, width: 3, height: 70, background: '#1a1f3a', borderRadius: '2px 0 0 2px' }} />
    <div
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 34,
        background: '#fff',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Status bar */}
      <div
        style={{
          height: 32,
          paddingInline: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: 'ui-sans-serif, system-ui',
          fontSize: 11,
          fontWeight: 700,
          color: BRAND.ink,
          position: 'relative',
        }}
      >
        <span>۹:۴۱</span>
        {/* Dynamic island */}
        <div
          style={{
            position: 'absolute',
            top: 6,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 78,
            height: 22,
            borderRadius: 12,
            background: '#0B1020',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {/* signal */}
          <svg width="14" height="9" viewBox="0 0 14 9" fill="currentColor"><rect x="0" y="6" width="2" height="3" rx="0.5" /><rect x="3" y="4" width="2" height="5" rx="0.5" /><rect x="6" y="2" width="2" height="7" rx="0.5" /><rect x="9" y="0" width="2" height="9" rx="0.5" /></svg>
          {/* battery */}
          <svg width="20" height="10" viewBox="0 0 20 10" fill="none"><rect x="0.5" y="0.5" width="16" height="9" rx="2" stroke="currentColor" /><rect x="2" y="2" width="13" height="6" rx="1" fill="currentColor" /><rect x="17" y="3.5" width="2" height="3" rx="1" fill="currentColor" /></svg>
        </div>
      </div>
      <div style={{ height: 'calc(100% - 32px)', overflow: 'hidden' }}>{children}</div>
    </div>
  </div>
);

// === ICON SET =============================================================
// Light line-icon glyph set used by every variation's feature grid.
// All 24x24, 1.8 stroke, currentColor. Names match the feature copy.
const Icon = ({ name, size = 22, color = 'currentColor' }) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'ruler':
      return (<svg {...props}><path d="M3 17l4-4 6 6 8-8-6-6-4 4M14 6l4 4M11 9l3 3M8 12l3 3" /></svg>);
    case 'shirt':
      return (<svg {...props}><path d="M8 3l4 3 4-3 5 4-3 4-2-1v10H6V10L4 11 1 7l5-4z" /></svg>);
    case 'wallet':
      return (<svg {...props}><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18M16 14h2" /></svg>);
    case 'shop':
      return (<svg {...props}><path d="M4 9l1.5-4h13L20 9M4 9v10h16V9M4 9h16M10 13h4" /></svg>);
    case 'cloud':
      return (<svg {...props}><path d="M7 18a4 4 0 010-8 5 5 0 019.6-1.5A4 4 0 0117 18H7z" /></svg>);
    case 'sms':
      return (<svg {...props}><path d="M21 12a8 8 0 11-3.5-6.6L21 4l-1 4.5A8 8 0 0121 12z" /><circle cx="9" cy="12" r=".7" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r=".7" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r=".7" fill="currentColor" stroke="none" /></svg>);
    case 'archive':
      return (<svg {...props}><rect x="3" y="3" width="18" height="5" rx="1" /><path d="M5 8v12h14V8M9 12h6" /></svg>);
    case 'tag':
      return (<svg {...props}><path d="M3 12V3h9l9 9-9 9-9-9z" /><circle cx="7.5" cy="7.5" r="1" /></svg>);
    case 'barcode':
      return (<svg {...props}><path d="M4 5v14M7 5v14M10 5v14M13 5v14M16 5v14M19 5v14" /></svg>);
    case 'history':
      return (<svg {...props}><path d="M3 12a9 9 0 109-9 9 9 0 00-6.3 2.6L3 8M3 3v5h5M12 7v5l3 2" /></svg>);
    case 'track':
      return (<svg {...props}><path d="M9 17l-5-5 5-5M4 12h11a4 4 0 014 4v3" /></svg>);
    case 'report':
      return (<svg {...props}><path d="M4 4h16v16H4zM8 16v-4M12 16V8M16 16v-7" /></svg>);
    case 'calendar':
      return (<svg {...props}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2" /></svg>);
    case 'users':
      return (<svg {...props}><circle cx="9" cy="8" r="3.5" /><path d="M3 19c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 100-6M22 19c0-2.5-2-4-4-4.5" /></svg>);
    case 'camera':
      return (<svg {...props}><path d="M3 8h4l2-3h6l2 3h4v12H3z" /><circle cx="12" cy="13" r="3.5" /></svg>);
    case 'invoice':
      return (<svg {...props}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3" /></svg>);
    case 'handshake':
      return (<svg {...props}><path d="M2 13l4-4 3 3 3-3 4 4-4 4-3-3-3 3z" /><path d="M14 13l3-3M10 10l3-3" /></svg>);
    case 'design':
      return (<svg {...props}><path d="M3 17l6-6 4 4 8-8M14 7h6v6" /></svg>);
    case 'spark':
      return (<svg {...props}><path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l4 4M14 14l4 4M6 18l4-4M14 10l4-4" /></svg>);
    case 'check':
      return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg>);
    case 'arrow':
      return (<svg {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
    case 'arrow-left':
      return (<svg {...props}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
    case 'phone':
      return (<svg {...props}><path d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z" /></svg>);
    case 'mail':
      return (<svg {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);
    case 'login':
      return (<svg {...props}><path d="M10 17l5-5-5-5M15 12H3M9 4h8a2 2 0 012 2v12a2 2 0 01-2 2H9" /></svg>);
    case 'shield':
      return (<svg {...props}><path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>);
    case 'alert':
      return (<svg {...props}><path d="M12 3l10 18H2L12 3z" /><path d="M12 10v4" /><circle cx="12" cy="17.3" r=".9" fill="currentColor" stroke="none" /></svg>);
    case 'download':
      return (<svg {...props}><path d="M12 3v12M7 10l5 5 5-5" /><path d="M4 19h16" /></svg>);
    case 'info':
      return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5" /><circle cx="12" cy="7.7" r=".9" fill="currentColor" stroke="none" /></svg>);
    default:
      return null;
  }
};

// === BRAND LOCKUPS USED IN DOWNLOAD BUTTONS ===============================

const PlatformLogo = ({ name, size = 22 }) => {
  const s = size;
  switch (name) {
    case 'android':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#3DDC84">
          <path d="M17.5 9.4a1 1 0 100-2 1 1 0 000 2zm-11 0a1 1 0 100-2 1 1 0 000 2zM3 11v6a1.5 1.5 0 003 0v-6a1.5 1.5 0 00-3 0zm15 0v6a1.5 1.5 0 003 0v-6a1.5 1.5 0 00-3 0zM5.5 11a.5.5 0 00-.5.5v7.5A1.5 1.5 0 006.5 20.5h.5v2.5a1.5 1.5 0 003 0v-2.5h4v2.5a1.5 1.5 0 003 0v-2.5h.5a1.5 1.5 0 001.5-1.5V11.5a.5.5 0 00-.5-.5h-13z" />
          <path d="M16 6.5l1.2-2a.3.3 0 00-.5-.3l-1.3 2.1A6.6 6.6 0 0012 5.5a6.6 6.6 0 00-3.4.8L7.3 4.2a.3.3 0 00-.5.3L8 6.5A5 5 0 005.5 10.5h13A5 5 0 0016 6.5z" />
        </svg>
      );
    case 'windows':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path fill="#00A4EF" d="M2 4l9-1.4v8.6H2V4z" />
          <path fill="#7FBA00" d="M12 2.4L22 1v10.2H12V2.4z" />
          <path fill="#F25022" d="M2 12.8h9v8.6L2 20V12.8z" />
          <path fill="#FFB900" d="M12 12.8h10V23l-10-1.4v-8.8z" />
        </svg>
      );
    case 'printer':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="9" width="18" height="9" rx="2" fill={BRAND.blue} />
          <rect x="6" y="3" width="12" height="6" rx="1" fill={BRAND.ink} />
          <rect x="6" y="15" width="12" height="6" rx="1" fill="#fff" stroke={BRAND.ink} strokeWidth="1.4" />
          <circle cx="17" cy="12.5" r=".9" fill="#fff" />
          <path d="M9 17.5h6M9 19.2h4" stroke={BRAND.ink} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'apple':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.7 12.7c0-2.6 2.1-3.8 2.2-3.9-1.2-1.7-3-2-3.7-2-1.6-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.1 2.5C2.1 12.5 3.4 17 5.1 19.5c.8 1.2 1.8 2.5 3.1 2.5 1.2 0 1.7-.8 3.2-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.6zM14.3 5.2c.7-.8 1.1-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4z" />
        </svg>
      );
    case 'apk':
      // Direct .apk download — document with a down-arrow
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="4" y="2.5" width="16" height="19" rx="3" fill={BRAND.blueSoft} />
          <path d="M12 7.5v6.4m0 0l-2.6-2.6M12 13.9l2.6-2.6" stroke={BRAND.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 17.5h8" stroke={BRAND.blue} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'bazaar':
      // Cafe Bazaar — teal rounded tile with a white smile curve
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#0FB07A" />
          <path d="M7 9c1.6 3.4 8.4 3.4 10 0" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="9" cy="15" r="1.1" fill="#fff" />
          <circle cx="15" cy="15" r="1.1" fill="#fff" />
        </svg>
      );
    case 'play':
      // Google Play — multicolor triangle
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M4 3.2l9.2 8.8L4 20.8z" fill="#34A853" />
          <path d="M4 3.2l9.2 8.8 3-2.9L6.4 2.6A2.4 2.4 0 004 3.2z" fill="#00C3FF" />
          <path d="M4 20.8L13.2 12l3 2.9-9.8 6.5A2.4 2.4 0 014 20.8z" fill="#FF3D44" />
          <path d="M16.2 9.1l3.8 2.2c1 .6 1 1.8 0 2.4l-3.8 2.2-3-2.9z" fill="#FFC107" />
        </svg>
      );
    default:
      return null;
  }
};

// === ANDROID INSTALL SOURCES =============================================
// On Android the app ships from more than one place, so the Android download
// action opens this picker instead of a single link. Add new stores here.
const ANDROID_SOURCES = [
  { id: 'direct', logo: 'apk', name: 'دانلود مستقیم', sub: 'فایل APK · نسخه ۴٫۲٫۱ · ۲۴ مگابایت', tag: 'پیشنهاد ما', href: '#' },
  { id: 'bazaar', logo: 'bazaar', name: 'کافه‌بازار', sub: 'به‌روزرسانی خودکار از بازار', href: '#' },
  { id: 'play', logo: 'play', name: 'گوگل پلی', sub: 'به‌زودی منتشر می‌شود', soon: true, href: '#' },
];

// === ANDROID SOURCE PICKER (modal sheet) =================================
// Self-contained overlay used by every landing variation. Pass `open` and
// `onClose`. Centered card on desktop, bottom-sheet on small screens.
const AndroidSourcePicker = ({ open, onClose }) => {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);

  if (!open) return null;
  const isNarrow = typeof window !== 'undefined' && window.innerWidth < 600;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(11,16,32,.55)', backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: isNarrow ? 'flex-end' : 'center', justifyContent: 'center',
        padding: isNarrow ? 0 : 24,
        animation: 'apk-fade .18s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
        style={{
          width: '100%', maxWidth: 440, background: '#fff', color: BRAND.ink,
          borderRadius: isNarrow ? '24px 24px 0 0' : 24,
          padding: isNarrow ? '14px 20px 26px' : '28px 28px 24px',
          boxShadow: '0 30px 80px -20px rgba(11,16,32,.5)',
          fontFamily: "'Estedad','Vazirmatn',system-ui,sans-serif",
          animation: isNarrow ? 'apk-up .24s cubic-bezier(.2,.8,.2,1)' : 'apk-pop .24s cubic-bezier(.2,.8,.2,1)',
        }}
      >
        {isNarrow && (
          <div style={{ width: 40, height: 4, borderRadius: 999, background: BRAND.line, margin: '0 auto 16px' }} />
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: '#EAF9F0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <PlatformLogo name="android" size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em' }}>نصب روی اندروید</div>
            <div style={{ fontSize: 12.5, color: BRAND.muted, marginTop: 1 }}>منبع دلخواه‌تان را انتخاب کنید</div>
          </div>
          <button onClick={onClose} aria-label="بستن" style={{
            width: 34, height: 34, borderRadius: 10, border: 'none', cursor: 'pointer',
            background: BRAND.blueTint, color: BRAND.muted, fontSize: 18, lineHeight: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>✕</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          {ANDROID_SOURCES.map((s) => {
            const disabled = !!s.soon;
            return (
              <a
                key={s.id}
                href={disabled ? undefined : s.href}
                onClick={disabled ? (e) => e.preventDefault() : onClose}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none',
                  padding: '14px 16px', borderRadius: 16,
                  border: s.tag ? `1.5px solid ${BRAND.blue}` : `1.5px solid ${BRAND.line}`,
                  background: s.tag ? BRAND.blueTint : '#fff',
                  cursor: disabled ? 'default' : 'pointer',
                  opacity: disabled ? .6 : 1,
                  transition: 'transform .12s ease, box-shadow .12s ease',
                }}
                onMouseEnter={(e) => { if (!disabled) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 22px -10px rgba(11,16,32,.35)'; } }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 11, background: '#F4F6FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <PlatformLogo name={s.logo} size={24} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 15.5, fontWeight: 800, color: BRAND.ink, letterSpacing: '-0.01em' }}>{s.name}</span>
                    {s.tag && (
                      <span style={{ fontSize: 10.5, fontWeight: 800, color: '#fff', background: BRAND.blue, borderRadius: 999, padding: '2px 8px' }}>{s.tag}</span>
                    )}
                    {s.soon && (
                      <span style={{ fontSize: 10.5, fontWeight: 800, color: BRAND.muted, background: BRAND.line, borderRadius: 999, padding: '2px 8px' }}>بزودی</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 3 }}>{s.sub}</div>
                </div>
                {!disabled && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={s.tag ? BRAND.blue : BRAND.muted} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                )}
              </a>
            );
          })}
        </div>

        {(!window.SEED || !window.SEED.download_settings || window.SEED.download_settings.show_guide) && (
          <div style={{ marginTop: 16, fontSize: 11.5, color: BRAND.muted, textAlign: 'center', lineHeight: 1.7 }}>
            برای نصب مستقیم، اجازه‌ی نصب از «منابع نامطمئن» را در دستگاه فعال کنید.
          </div>
        )}
      </div>
    </div>
  );
};

// === DOWNLOAD BUTTONS ====================================================
// Used across all three variations but rendered with variation-aware styling.

const PRINTER_GUIDE_HREF = '/printer-guide';
const PREREQ_GUIDE_HREF = '/prereq-guide';

const DOWNLOAD_ITEMS = [
  { id: 'android', label: 'دانلود برای اندروید', sub: 'نسخه ۴٫۲٫۱ · APK', logo: 'android' },
  { id: 'windows', label: 'دانلود برای ویندوز', sub: 'نسخه ۴٫۲٫۰ · Setup', logo: 'windows', prereq: true },
  { id: 'printer', label: 'رابط پرینتر', sub: 'نسخه ۱٫۸٫۳ · Driver', logo: 'printer', guide: PRINTER_GUIDE_HREF },
  { id: 'ios', label: 'نسخه وب iOS', sub: 'در مرورگر Safari باز کنید', logo: 'apple' },
];

const updateDynamicDownloads = (data) => {
  if (!data || !data.downloads) return;

  const downloads = data.downloads;
  const dlSettings = data.download_settings || { android_source: 'direct', show_guide: true, top_message: 'مگراز روی اندروید، ویندوز و iOS (نسخهٔ وب) قابل استفاده است.' };

  // 1. Filter active Android downloads
  const activeAndroid = downloads.filter(d => d.platform === 'andro' && d.on);
  const dynamicAndroidSources = activeAndroid.map(d => {
    let logo = 'apk';
    const srcLower = d.source.toLowerCase();
    const nameLower = d.name.toLowerCase();
    if (srcLower.includes('bazaar') || nameLower.includes('bazaar') || nameLower.includes('بازار')) logo = 'bazaar';
    else if (srcLower.includes('play') || nameLower.includes('play') || nameLower.includes('پلی')) logo = 'play';

    const isRecommended = (dlSettings.android_source === 'direct' && d.id === 'd1') ||
                          (dlSettings.android_source === 'bazaar' && logo === 'bazaar') ||
                          (dlSettings.android_source === 'play' && logo === 'play');

    return {
      id: d.id,
      logo: logo,
      name: d.name,
      sub: d.version === '—' ? d.source : `فایل APK · نسخه ${d.version} · ${d.size}`,
      soon: d.version === '—' || !d.url,
      tag: isRecommended ? 'پیشنهاد ما' : null,
      href: d.url || '#'
    };
  });

  ANDROID_SOURCES.length = 0;
  ANDROID_SOURCES.push(...dynamicAndroidSources);

  // 2. Map other platform downloads
  const winDl = downloads.find(d => d.platform === 'win' && d.id === 'd4' && d.on)
             || downloads.find(d => d.platform === 'win' && d.on);
  const printerDl = downloads.find(d => d.platform === 'win' && d.id === 'd5' && d.on)
                 || downloads.find(d => d.platform === 'win' && d.name.includes('پرینتر') && d.on);
  const iosDl = downloads.find(d => d.platform === 'apple' && d.on);

  const dynamicDownloadItems = [];

  if (activeAndroid.length > 0) {
    const primaryAndro = activeAndroid.find(d => d.id === 'd1') || activeAndroid[0];
    dynamicDownloadItems.push({
      id: 'android',
      label: 'دانلود برای اندروید',
      sub: `نسخه ${primaryAndro.version} · APK`,
      logo: 'android'
    });
  }

  if (winDl) {
    dynamicDownloadItems.push({
      id: 'windows',
      label: 'دانلود برای ویندوز',
      sub: `نسخه ${winDl.version} · Setup`,
      logo: 'windows',
      prereq: true,
      href: winDl.url || '#'
    });
  }

  if (printerDl) {
    dynamicDownloadItems.push({
      id: 'printer',
      label: 'رابط پرینتر',
      sub: `نسخه ${printerDl.version} · Driver`,
      logo: 'printer',
      guide: PRINTER_GUIDE_HREF,
      href: printerDl.url || '#'
    });
  }

  if (iosDl) {
    dynamicDownloadItems.push({
      id: 'ios',
      label: 'نسخه وب iOS',
      sub: iosDl.version === 'وب اپ' ? 'در مرورگر Safari باز کنید' : `نسخه ${iosDl.version}`,
      logo: 'apple',
      href: iosDl.url || '#'
    });
  }

  DOWNLOAD_ITEMS.length = 0;
  DOWNLOAD_ITEMS.push(...dynamicDownloadItems);
};

const renderTitle = (title, color = BRAND.blue) => {
  if (!title) return null;
  const parts = title.split('مگراز');
  if (parts.length > 1) {
    return (
      <>
        {parts[0]}
        <span style={{ position: 'relative', color: color }}>
          مگراز
          <svg style={{ position: 'absolute', left: 0, right: 0, bottom: -8, width: '100%', height: 13 }} viewBox="0 0 200 14" preserveAspectRatio="none">
            <path d="M2 8 Q 50 2 100 6 T 198 5" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        </span>
        {parts[1]}
      </>
    );
  }
  return title;
};
// === SCROLL TO TOP BUTTON ==================================================
const ScrollToTopButton = () => {
  const [visible, setVisible] = React.useState(false);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [hovered, setHovered] = React.useState(false);
  const [isRtl, setIsRtl] = React.useState(true);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (scrollHeight > 0) {
        const progress = (scrolled / scrollHeight) * 100;
        setScrollProgress(progress);
      }

      if (scrolled > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Run once on mount to handle initial state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    const checkRtl = () => {
      const rtl = document.documentElement.dir === 'rtl' || document.body?.dir === 'rtl' || document.documentElement.lang === 'fa';
      setIsRtl(rtl);
    };
    checkRtl();
    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(checkRtl);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] });
      return () => observer.disconnect();
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = Math.min(Math.max(scrollProgress, 0), 100);
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return ReactDOM.createPortal(
    <div
      onClick={scrollToTop}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'fixed',
        bottom: 24,
        left: isRtl ? 24 : 'auto',
        right: isRtl ? 'auto' : 24,
        width: 48,
        height: 48,
        borderRadius: '50%',
        backgroundColor: hovered ? BRAND.blue : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: `1.5px solid ${hovered ? 'transparent' : 'rgba(11, 16, 32, 0.08)'}`,
        boxShadow: hovered
          ? `0 12px 28px -4px ${BRAND.blue}66, 0 4px 12px -2px ${BRAND.blue}33`
          : '0 8px 24px -6px rgba(11, 16, 32, 0.12), 0 4px 12px -4px rgba(11, 16, 32, 0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        zIndex: 99999,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: visible ? 1 : 0,
        transform: visible
          ? `scale(${hovered ? 1.08 : 1}) translateY(0)`
          : 'scale(0.8) translateY(20px)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
      title="پرش به بالا"
    >
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        style={{
          position: 'absolute',
          top: -1.5,
          left: -1.5,
          transform: 'rotate(-90deg)',
          pointerEvents: 'none',
        }}
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={hovered ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 16, 32, 0.03)'}
          strokeWidth="2.5"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={hovered ? '#ffffff' : BRAND.blue}
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 0.08s linear',
          }}
        />
      </svg>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke={hovered ? '#ffffff' : BRAND.blue}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: 1,
        }}
      >
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </div>,
    document.body
  );
};

// Export everything to window for use in other Babel scripts
Object.assign(window, {
  BRAND, LogoMark, Wordmark, LangPill, DesktopFrame, PhoneFrame, Icon, PlatformLogo, DOWNLOAD_ITEMS, LANGS,
  ANDROID_SOURCES, AndroidSourcePicker, PRINTER_GUIDE_HREF, PREREQ_GUIDE_HREF, renderTitle,
  updateDynamicDownloads, ScrollToTopButton,
});

// Animations for the Android source picker
if (typeof document !== 'undefined' && !document.getElementById('apk-anim')) {
  const st = document.createElement('style');
  st.id = 'apk-anim';
  st.textContent = '@keyframes apk-fade{from{opacity:0}to{opacity:1}}@keyframes apk-pop{from{opacity:0;transform:scale(.96) translateY(8px)}to{opacity:1;transform:none}}@keyframes apk-up{from{transform:translateY(100%)}to{transform:none}}';
  document.head.appendChild(st);
}
