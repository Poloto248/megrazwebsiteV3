// Homepage App — extracted from inline script in megraz-final-design.html
const MOBILE_BP = 1024;
const useIsMobile = () => {
  const get = () => window.innerWidth < MOBILE_BP;
  const [m, setM] = React.useState(get);
  React.useEffect(() => {
    const on = () => setM(get());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return m;
};

// Inject shimmer keyframes once
(() => {
  if (typeof document === 'undefined' || document.getElementById('sk-shimmer-style')) return;
  const st = document.createElement('style');
  st.id = 'sk-shimmer-style';
  st.textContent = `
    @keyframes sk-shimmer {
      0%   { background-position: -800px 0 }
      100% { background-position:  800px 0 }
    }
    .sk-bone {
      display: block;
      background: linear-gradient(90deg, #EEF0F5 25%, #E4E7EE 50%, #EEF0F5 75%);
      background-size: 1600px 100%;
      animation: sk-shimmer 1.8s infinite linear;
      border-radius: 8px;
    }
  `;
  document.head.appendChild(st);
})();

const Bone = ({ w, h, r = 8, mb = 0, style = {} }) => (
  <span className="sk-bone" style={{ display: 'block', width: w, height: h, borderRadius: r, marginBottom: mb, flexShrink: 0, ...style }} />
);

const HomepageSkeleton = ({ isMobile }) => {
  if (isMobile) {
    return (
      <div style={{ direction: 'rtl', fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif', background: '#fff', minHeight: '100vh' }}>
        {/* Mobile nav */}
        <div style={{ height: 60, borderBottom: '1px solid #E6E8EF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }}>
          <Bone w={110} h={26} />
          <div style={{ display: 'flex', gap: 10 }}>
            <Bone w={72} h={36} r={999} />
            <Bone w={42} h={42} r={12} />
          </div>
        </div>
        {/* Mobile hero */}
        <div style={{ padding: '36px 20px 32px' }}>
          <Bone w={80} h={24} r={999} mb={18} />
          <Bone w={'92%'} h={42} mb={10} />
          <Bone w={'78%'} h={42} mb={10} />
          <Bone w={'60%'} h={42} mb={20} />
          <Bone w={'100%'} h={16} mb={8} />
          <Bone w={'85%'} h={16} mb={8} />
          <Bone w={'70%'} h={16} mb={32} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Bone w={'100%'} h={52} r={14} />
            <Bone w={'100%'} h={52} r={14} />
          </div>
        </div>
        {/* Mobile screenshot */}
        <div style={{ padding: '0 20px 36px' }}>
          <Bone w={'100%'} h={220} r={16} />
        </div>
        {/* Mobile feature cards */}
        <div style={{ background: '#F9FAFB', padding: '32px 20px' }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ background: '#fff', borderRadius: 16, padding: '20px 18px', marginBottom: 14, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <Bone w={44} h={44} r={12} />
              <div style={{ flex: 1 }}>
                <Bone w={'55%'} h={18} mb={10} />
                <Bone w={'90%'} h={13} mb={6} />
                <Bone w={'70%'} h={13} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ direction: 'rtl', fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif', background: '#fff', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Desktop nav */}
      <div style={{ height: 72, borderBottom: '1px solid #E6E8EF', display: 'flex', alignItems: 'center', padding: '0 32px', gap: 16, maxWidth: 1440, margin: '0 auto' }}>
        <Bone w={130} h={28} />
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'flex', gap: 6, padding: '4px', background: '#F4F6FB', borderRadius: 999 }}>
            {[70, 60, 76, 84, 76].map((w, i) => <Bone key={i} w={w} h={36} r={999} />)}
          </div>
        </div>
        <Bone w={90} h={36} r={999} />
        <Bone w={100} h={40} r={999} />
        <Bone w={136} h={46} r={999} />
      </div>

      {/* Desktop hero */}
      <div style={{ maxWidth: 1340, margin: '0 auto', padding: '72px 32px 80px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
        <div>
          <Bone w={90} h={28} r={999} mb={22} />
          <Bone w={'88%'} h={58} r={10} mb={12} />
          <Bone w={'72%'} h={58} r={10} mb={12} />
          <Bone w={'80%'} h={58} r={10} mb={30} />
          <Bone w={'96%'} h={17} mb={9} />
          <Bone w={'82%'} h={17} mb={9} />
          <Bone w={'62%'} h={17} mb={38} />
          <div style={{ display: 'flex', gap: 14 }}>
            <Bone w={188} h={54} r={999} />
            <Bone w={148} h={54} r={999} />
          </div>
          {/* Download pills */}
          <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
            {[120, 130, 110, 100].map((w, i) => <Bone key={i} w={w} h={40} r={999} />)}
          </div>
        </div>
        <div>
          {/* Fake device frame */}
          <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid #E6E8EF', boxShadow: '0 30px 60px -20px rgba(11,16,32,.12)' }}>
            <div style={{ height: 36, background: '#FAFBFD', borderBottom: '1px solid #E6E8EF', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FF5F57', display: 'block' }} />
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#FEBC2E', display: 'block' }} />
                <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28C840', display: 'block' }} />
              </div>
              <Bone w={'60%'} h={22} r={6} style={{ margin: '0 auto' }} />
            </div>
            <Bone w={'100%'} h={380} r={0} />
          </div>
        </div>
      </div>

      {/* Features strip */}
      <div style={{ background: '#F9FAFB', padding: '72px 32px 80px' }}>
        <div style={{ maxWidth: 1340, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <Bone w={110} h={28} r={999} style={{ margin: '0 auto', marginBottom: 16 }} />
            <Bone w={420} h={44} r={10} style={{ margin: '0 auto', marginBottom: 14 }} />
            <Bone w={300} h={20} r={8} style={{ margin: '0 auto' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[0, 1, 2, 3, 4, 5].map(i => (
              <div key={i} style={{ background: '#fff', borderRadius: 20, padding: '28px 24px' }}>
                <Bone w={48} h={48} r={14} mb={18} />
                <Bone w={70} h={22} r={6} mb={10} />
                <Bone w={'85%'} h={15} mb={7} />
                <Bone w={'70%'} h={15} mb={7} />
                <Bone w={'55%'} h={15} mb={20} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[0, 1, 2].map(j => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Bone w={14} h={14} r={999} />
                      <Bone w={`${60 + j * 10}%`} h={13} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [loading, setLoading] = React.useState(true);
  const isMobile = useIsMobile();

  React.useEffect(() => {
    fetch('/api/data')
      .then(r => r.json())
      .then(data => {
        window.SEED = data;
        if (window.updateDynamicDownloads) {
          window.updateDynamicDownloads(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load DB data, rendering with fallback:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <HomepageSkeleton isMobile={isMobile} />;
  }

  return (
    <React.Fragment>
      {isMobile ? <VarBMobile /> : <VarB />}
      <window.ScrollToTopButton />
    </React.Fragment>
  );
};
