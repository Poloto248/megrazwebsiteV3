// admin-shell.jsx — sidebar + topbar + responsive layout
// Sidebar grouping mirrors the routes table in the host HTML.

const faNum = (n) => String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

const NAV = [
  { group: 'اصلی', items: [
    { key: 'dashboard', icon: 'grid', label: 'داشبورد' },
  ]},
  { group: 'محتوای صفحات', items: [
    { key: 'page-home',    icon: 'home', label: 'صفحه اصلی' },
    { key: 'page-about',   icon: 'doc',  label: 'درباره ما' },
    { key: 'page-contact', icon: 'phone',label: 'تماس با ما' },
    { key: 'page-printer-guide', icon: 'list', label: 'راهنمای پرینتر' },
    { key: 'page-prereq-guide', icon: 'help', label: 'راهنمای پیش‌نیاز نصب' },
    { key: 'page-footer',  icon: 'list', label: 'تنظیمات فوتر' },
    { key: 'customers',    icon: 'users',label: 'مشتریان ما' },
  ]},
  { group: 'بلاگ', items: [
    { key: 'blog-posts',      icon: 'page', label: 'مقاله‌ها', badge: 'plus' },
    { key: 'blog-categories', icon: 'tag',  label: 'دسته‌بندی‌ها' },
  ]},
  { group: 'محصول', items: [
    { key: 'changelog', icon: 'spark',    label: 'تغییرات نسخه' },
    { key: 'downloads', icon: 'download', label: 'دانلودها' },
    { key: 'languages', icon: 'globe',    label: 'زبان‌ها' },
  ]},
  { group: 'ارتباط با کاربر', items: [
    { key: 'tickets',  icon: 'help',  label: 'تیکت‌های پشتیبانی', badgeCount: 4 },
    { key: 'messages', icon: 'inbox', label: 'پیام‌های تماس',     badgeCount: 2 },
    { key: 'support',  icon: 'chat',  label: 'مرکز کمک و FAQ' },
  ]},
  { group: 'سیستم', items: [
    { key: 'media',    icon: 'image', label: 'کتابخانهٔ رسانه' },
    { key: 'users',    icon: 'users', label: 'کاربران مدیر' },
    { key: 'settings', icon: 'gear',  label: 'تنظیمات' },
  ]},
];

const useViewport = () => {
  const get = () => {
    const w = window.innerWidth;
    return { w, isMobile: w < 768, isTablet: w >= 768 && w < 1100 };
  };
  const [v, setV] = React.useState(get);
  React.useEffect(() => {
    const on = () => setV(get());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return v;
};

// ---- Sidebar -----------------------------------------------------------
const Sidebar = ({ route, go, collapsed, onClose, isMobile }) => {
  const W_FULL = 248;
  const W_MINI = 72;
  const width = collapsed ? W_MINI : W_FULL;
  const [hovered, setHovered] = React.useState(null);
  return (
    <aside
      style={{
        width, flexShrink: 0,
        background: A.sideBg,
        color: '#fff',
        height: '100vh',
        position: isMobile ? 'fixed' : 'sticky', top: 0, insetInlineStart: 0,
        zIndex: isMobile ? 60 : 10,
        display: 'flex', flexDirection: 'column',
        borderInlineEnd: `1px solid ${A.sideLine}`,
        transition: 'width .2s ease',
        boxShadow: isMobile ? '0 30px 60px rgba(0,0,0,.4)' : 'none',
        overflow: 'hidden',
      }}>
      {/* Brand */}
      <div style={{
        height: 64, display:'flex', alignItems:'center', gap: 12,
        padding: collapsed ? '0' : '0 20px',
        justifyContent: collapsed ? 'center' : 'flex-start',
        borderBottom: `1px solid ${A.sideLine}`,
      }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(61,111,245,.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <ALogo size={24} color="#A8C0FF" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.02em' }}>مگراز</div>
            <div style={{ fontSize: 10.5, color: A.sideMuted, fontWeight: 600, marginTop: 1 }}>پنل مدیریت</div>
          </div>
        )}
        {isMobile && (
          <button onClick={onClose} style={{ marginInlineStart:'auto', border:'none', background:'transparent', color:'#fff', cursor:'pointer', padding: 6 }} aria-label="بستن">
            <AI n="close" size={20} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '14px 10px' }}>
        {NAV.map((g) => (
          <div key={g.group} style={{ marginBottom: 14 }}>
            {!collapsed && (
              <div style={{
                fontSize: 10.5, fontWeight: 700, color: A.sideMuted,
                letterSpacing: '0.02em',
                padding: '6px 12px 8px',
              }}>{g.group}</div>
            )}
            {g.items.map((it) => {
              const isActive = route === it.key
                || (it.key === 'blog-posts' && route === 'blog-editor');
              let badgeCount = it.badgeCount;
              if (it.key === 'messages') {
                badgeCount = window.SEED?.messages?.filter(m => m.unread).length || 0;
              }
              const isHovered = hovered === it.key;
              return (
                <button
                  key={it.key}
                  onClick={() => go(it.key)}
                  title={collapsed ? it.label : undefined}
                  style={{
                    display:'flex', alignItems:'center', gap: 12,
                    width: '100%',
                    padding: collapsed ? '10px 0' : '10px 12px',
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    border: 'none',
                    background: isActive ? 'rgba(255,255,255,.08)' : isHovered ? 'rgba(255,255,255,.05)' : 'transparent',
                    color: (isActive || isHovered) ? '#fff' : A.sideMuted,
                    cursor: 'pointer',
                    borderRadius: 10,
                    marginBottom: 2,
                    fontFamily: 'inherit',
                    fontSize: 13.5, fontWeight: 600,
                    textAlign: 'start',
                    position: 'relative',
                    transition: 'background .14s, color .14s',
                  }}
                  onMouseEnter={() => setHovered(it.key)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* active rail */}
                  {isActive && (
                    <span style={{
                      position:'absolute', top: 8, bottom: 8, insetInlineEnd: -10,
                      width: 3, borderRadius: 3, background: A.blue,
                    }} />
                  )}
                  <span style={{
                    width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                    background: isActive ? 'rgba(61,111,245,.22)' : 'transparent',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    color: isActive ? '#A8C0FF' : 'currentColor',
                  }}>
                    <AI n={it.icon} size={17} />
                  </span>
                  {!collapsed && <span style={{ flex: 1, color: 'inherit' }}>{it.label}</span>}
                  {!collapsed && badgeCount > 0 && (
                    <span style={{
                      background: A.red, color:'#fff', fontSize: 10.5, fontWeight: 800,
                      padding: '2px 7px', borderRadius: 999, minWidth: 18, textAlign:'center',
                    }}>{faNum(badgeCount)}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer card — quick action */}
      {!collapsed && (
        <div style={{ padding: 12, borderTop: `1px solid ${A.sideLine}` }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(61,111,245,.22), rgba(122,77,216,.18))',
            borderRadius: 12, padding: 14,
            border: `1px solid rgba(255,255,255,.06)`,
          }}>
            <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 8 }}>
              <span style={{ width: 28, height: 28, borderRadius: 8, background: A.blue, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <AI n="sparkle" size={16} />
              </span>
              <span style={{ fontWeight: 800, fontSize: 13 }}>راهنمای سریع</span>
            </div>
            <div style={{ fontSize: 11.5, color: A.sideMuted, lineHeight: 1.7 }}>
              برای انتشار اولین مقاله، از منوی بلاگ شروع کنید.
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

// ---- Topbar ------------------------------------------------------------
const Topbar = ({ title, crumb, onToggleNav, isMobile, isTablet, go }) => {
  const [search, setSearch] = React.useState('');
  const unreadMessagesCount = window.SEED?.messages?.filter(m => m.unread).length || 0;
  return (
    <header style={{
      height: 64, flexShrink: 0,
      display:'flex', alignItems:'center', gap: 14,
      padding: '0 20px',
      background: '#fff',
      borderBottom: `1px solid ${A.line}`,
      position: 'sticky', top: 0, zIndex: 5,
    }}>
      <button onClick={onToggleNav} title={isMobile ? 'باز کردن منو' : 'باز/بست منو'} style={{
        width: 38, height: 38, borderRadius: 10, border: `1px solid ${A.line}`,
        background: '#fff', cursor: 'pointer', display:'flex', alignItems:'center', justifyContent:'center', color: A.ink2,
      }}>
        <AI n="menu" size={18} />
      </button>

      {/* Title */}
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 10.5, color: A.muted, fontWeight: 700, letterSpacing: '0.01em' }}>{crumb}</div>
        <div style={{ fontSize: 17, fontWeight: 800, color: A.ink, letterSpacing: '-0.02em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{title}</div>
      </div>

      <div style={{ flex: 1 }} />

      {/* Search */}
      {!isMobile && (
        <div style={{ position: 'relative', width: isTablet ? 220 : 320 }}>
          <span style={{ position:'absolute', insetInlineEnd: 12, top:'50%', transform:'translateY(-50%)', color: A.muted }}>
            <AI n="search" size={16} />
          </span>
          <input
            value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجوی سراسری در پنل…"
            style={{
              width:'100%', height: 38, padding: '0 38px 0 14px',
              background: A.bg, border: `1px solid ${A.line}`, borderRadius: 10,
              fontSize: 13, color: A.ink, outline:'none', fontFamily:'inherit',
            }}
            onFocus={(e) => { e.target.style.background = '#fff'; e.target.style.borderColor = A.blue; e.target.style.boxShadow = `0 0 0 3px ${A.blueSft}`; }}
            onBlur={(e) => { e.target.style.background = A.bg; e.target.style.borderColor = A.line; e.target.style.boxShadow = 'none'; }}
          />
          <kbd style={{
            position:'absolute', insetInlineStart: 8, top: '50%', transform: 'translateY(-50%)',
            fontFamily:'"JetBrains Mono", ui-monospace, monospace',
            fontSize: 10.5, color: A.muted,
            border: `1px solid ${A.line}`, borderRadius: 6,
            padding: '2px 6px', background: '#fff', fontWeight: 600,
          }}>⌘K</kbd>
        </div>
      )}

      {/* Quick actions */}
      <a href="/" target="_blank" rel="noopener noreferrer" title="مشاهده وبسایت" style={iconBtn()}>
        <AI n="ext" size={18} />
      </a>
      <button 
        onClick={() => go && go('messages')}
        title={unreadMessagesCount > 0 ? `شما ${faNum(unreadMessagesCount)} پیام خوانده‌نشده دارید` : 'پیام جدیدی ندارید'} 
        style={{ ...iconBtn(), position:'relative' }}
      >
        <AI n="bell" size={18} />
        {unreadMessagesCount > 0 && (
          <span style={{
            position:'absolute', top: -3, insetInlineEnd: -3,
            background: A.red, color:'#fff', fontSize: 10, fontWeight: 800,
            width: 16, height: 16, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
            border: '2px solid #fff',
          }}>
            {faNum(unreadMessagesCount)}
          </span>
        )}
      </button>

      {/* User */}
      <div style={{ display:'flex', alignItems:'center', gap: 10, padding: '4px 4px 4px 10px', borderRadius: 999, border: `1px solid ${A.line}`, cursor:'pointer' }}>
        {!isMobile && (
          <div style={{ textAlign:'end' }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: A.ink }}>علی محمدی</div>
            <div style={{ fontSize: 10.5, color: A.muted }}>صاحب امتیاز</div>
          </div>
        )}
        <Avatar name="علی محمدی" size={30} />
      </div>
    </header>
  );
};

function iconBtn() {
  return {
    width: 38, height: 38, borderRadius: 10, border: `1px solid ${A.line}`,
    background: '#fff', cursor: 'pointer', display:'flex', alignItems:'center', justifyContent:'center', color: A.ink2,
    flexShrink: 0,
  };
}

// ---- Shell -------------------------------------------------------------
const AdminShell = ({ route, routeTitle, routeCrumb, go, children }) => {
  const { isMobile, isTablet } = useViewport();
  // Sidebar state: full, collapsed (mini-rail), or hidden (mobile)
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [deskCollapsed, setDeskCollapsed] = React.useState(false);

  const [, setSeedTick] = React.useState(0);
  React.useEffect(() => {
    const handleUpdate = () => setSeedTick(t => t + 1);
    window.addEventListener('seed-updated', handleUpdate);
    return () => window.removeEventListener('seed-updated', handleUpdate);
  }, []);

  // Auto-collapse on tablets the first time we hit that width
  React.useEffect(() => {
    if (isTablet) setDeskCollapsed(true);
    else if (!isMobile) setDeskCollapsed(false);
  }, [isTablet, isMobile]);

  React.useEffect(() => { if (isMobile) setMobileOpen(false); }, [route, isMobile]);

  const onToggle = () => {
    if (isMobile) setMobileOpen((o) => !o);
    else setDeskCollapsed((c) => !c);
  };

  return (
    <div style={{
      minHeight: '100vh', display:'flex', alignItems:'stretch',
      background: A.bg,
    }}>
      {/* Sidebar (desktop / tablet always rendered; mobile rendered only when open) */}
      {(!isMobile || mobileOpen) && (
        <Sidebar
          route={route}
          go={(r) => { go(r); if (isMobile) setMobileOpen(false); }}
          collapsed={!isMobile && deskCollapsed}
          onClose={() => setMobileOpen(false)}
          isMobile={isMobile}
        />
      )}

      {/* Mobile scrim */}
      {isMobile && mobileOpen && (
        <div onClick={() => setMobileOpen(false)} style={{
          position:'fixed', inset: 0, background: 'rgba(11,16,32,.55)', zIndex: 55,
        }} />
      )}

      {/* Main column */}
      <main style={{ flex: 1, minWidth: 0, display:'flex', flexDirection:'column' }}>
        <Topbar
          title={routeTitle} crumb={routeCrumb}
          onToggleNav={onToggle} isMobile={isMobile} isTablet={isTablet}
          go={go}
        />
        <div style={{
          padding: isMobile ? 16 : isTablet ? 20 : 28,
          flex: 1,
        }}>
          {children}
        </div>
      </main>
    </div>
  );
};

window.AdminShell = AdminShell;
window.useAdminViewport = useViewport;
