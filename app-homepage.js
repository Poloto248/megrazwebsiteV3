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
const Bone = ({
  w,
  h,
  r = 8,
  mb = 0,
  style = {}
}) => /*#__PURE__*/React.createElement("span", {
  className: "sk-bone",
  style: {
    display: 'block',
    width: w,
    height: h,
    borderRadius: r,
    marginBottom: mb,
    flexShrink: 0,
    ...style
  }
});
const HomepageSkeleton = ({
  isMobile
}) => {
  if (isMobile) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        direction: 'rtl',
        fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
        background: '#fff',
        minHeight: '100vh'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 60,
        borderBottom: '1px solid #E6E8EF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px'
      }
    }, /*#__PURE__*/React.createElement(Bone, {
      w: 110,
      h: 26
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Bone, {
      w: 72,
      h: 36,
      r: 999
    }), /*#__PURE__*/React.createElement(Bone, {
      w: 42,
      h: 42,
      r: 12
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '36px 20px 32px'
      }
    }, /*#__PURE__*/React.createElement(Bone, {
      w: 80,
      h: 24,
      r: 999,
      mb: 18
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '92%',
      h: 42,
      mb: 10
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '78%',
      h: 42,
      mb: 10
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '60%',
      h: 42,
      mb: 20
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '100%',
      h: 16,
      mb: 8
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '85%',
      h: 16,
      mb: 8
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '70%',
      h: 16,
      mb: 32
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(Bone, {
      w: '100%',
      h: 52,
      r: 14
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '100%',
      h: 52,
      r: 14
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 20px 36px'
      }
    }, /*#__PURE__*/React.createElement(Bone, {
      w: '100%',
      h: 220,
      r: 16
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        background: '#F9FAFB',
        padding: '32px 20px'
      }
    }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        background: '#fff',
        borderRadius: 16,
        padding: '20px 18px',
        marginBottom: 14,
        display: 'flex',
        gap: 14,
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement(Bone, {
      w: 44,
      h: 44,
      r: 12
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement(Bone, {
      w: '55%',
      h: 18,
      mb: 10
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '90%',
      h: 13,
      mb: 6
    }), /*#__PURE__*/React.createElement(Bone, {
      w: '70%',
      h: 13
    }))))));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      direction: 'rtl',
      fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
      background: '#fff',
      minHeight: '100vh',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 72,
      borderBottom: '1px solid #E6E8EF',
      display: 'flex',
      alignItems: 'center',
      padding: '0 32px',
      gap: 16,
      maxWidth: 1440,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Bone, {
    w: 130,
    h: 28
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      padding: '4px',
      background: '#F4F6FB',
      borderRadius: 999
    }
  }, [70, 60, 76, 84, 76].map((w, i) => /*#__PURE__*/React.createElement(Bone, {
    key: i,
    w: w,
    h: 36,
    r: 999
  })))), /*#__PURE__*/React.createElement(Bone, {
    w: 90,
    h: 36,
    r: 999
  }), /*#__PURE__*/React.createElement(Bone, {
    w: 100,
    h: 40,
    r: 999
  }), /*#__PURE__*/React.createElement(Bone, {
    w: 136,
    h: 46,
    r: 999
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1340,
      margin: '0 auto',
      padding: '72px 32px 80px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 64,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Bone, {
    w: 90,
    h: 28,
    r: 999,
    mb: 22
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '88%',
    h: 58,
    r: 10,
    mb: 12
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '72%',
    h: 58,
    r: 10,
    mb: 12
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '80%',
    h: 58,
    r: 10,
    mb: 30
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '96%',
    h: 17,
    mb: 9
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '82%',
    h: 17,
    mb: 9
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '62%',
    h: 17,
    mb: 38
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Bone, {
    w: 188,
    h: 54,
    r: 999
  }), /*#__PURE__*/React.createElement(Bone, {
    w: 148,
    h: 54,
    r: 999
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 28
    }
  }, [120, 130, 110, 100].map((w, i) => /*#__PURE__*/React.createElement(Bone, {
    key: i,
    w: w,
    h: 40,
    r: 999
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 14,
      overflow: 'hidden',
      border: '1px solid #E6E8EF',
      boxShadow: '0 30px 60px -20px rgba(11,16,32,.12)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 36,
      background: '#FAFBFD',
      borderBottom: '1px solid #E6E8EF',
      display: 'flex',
      alignItems: 'center',
      padding: '0 14px',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#FF5F57',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#FEBC2E',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      background: '#28C840',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement(Bone, {
    w: '60%',
    h: 22,
    r: 6,
    style: {
      margin: '0 auto'
    }
  })), /*#__PURE__*/React.createElement(Bone, {
    w: '100%',
    h: 380,
    r: 0
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#F9FAFB',
      padding: '72px 32px 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1340,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 52
    }
  }, /*#__PURE__*/React.createElement(Bone, {
    w: 110,
    h: 28,
    r: 999,
    style: {
      margin: '0 auto',
      marginBottom: 16
    }
  }), /*#__PURE__*/React.createElement(Bone, {
    w: 420,
    h: 44,
    r: 10,
    style: {
      margin: '0 auto',
      marginBottom: 14
    }
  }), /*#__PURE__*/React.createElement(Bone, {
    w: 300,
    h: 20,
    r: 8,
    style: {
      margin: '0 auto'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 20
    }
  }, [0, 1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: '28px 24px'
    }
  }, /*#__PURE__*/React.createElement(Bone, {
    w: 48,
    h: 48,
    r: 14,
    mb: 18
  }), /*#__PURE__*/React.createElement(Bone, {
    w: 70,
    h: 22,
    r: 6,
    mb: 10
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '85%',
    h: 15,
    mb: 7
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '70%',
    h: 15,
    mb: 7
  }), /*#__PURE__*/React.createElement(Bone, {
    w: '55%',
    h: 15,
    mb: 20
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, [0, 1, 2].map(j => /*#__PURE__*/React.createElement("div", {
    key: j,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Bone, {
    w: 14,
    h: 14,
    r: 999
  }), /*#__PURE__*/React.createElement(Bone, {
    w: `${60 + j * 10}%`,
    h: 13
  }))))))))));
};
const App = () => {
  const [loading, setLoading] = React.useState(true);
  const isMobile = useIsMobile();
  React.useEffect(() => {
    fetch('/api/data').then(r => r.json()).then(data => {
      window.SEED = data;
      if (window.updateDynamicDownloads) {
        window.updateDynamicDownloads(data);
      }
      setLoading(false);
    }).catch(err => {
      console.error("Failed to load DB data, rendering with fallback:", err);
      setLoading(false);
    });
  }, []);
  if (loading) {
    return /*#__PURE__*/React.createElement(HomepageSkeleton, {
      isMobile: isMobile
    });
  }
  return /*#__PURE__*/React.createElement(React.Fragment, null, isMobile ? /*#__PURE__*/React.createElement(VarBMobile, null) : /*#__PURE__*/React.createElement(VarB, null), /*#__PURE__*/React.createElement(window.ScrollToTopButton, null));
};