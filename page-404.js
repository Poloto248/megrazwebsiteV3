// 404 Page — matches Megraz design language
const Page404 = () => {
  const lang = useMegrazLang();
  const isMobile = useIsMobileSite();
  const dir = window.getLangDir(lang);
  const brandName = window.SEED && window.SEED.brand && window.SEED.brand.name || 'مگراز';
  const wrap = {
    minHeight: '70vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: isMobile ? '60px 24px' : '80px 32px',
    textAlign: 'center'
  };
  const numStyle = {
    fontSize: isMobile ? 96 : 140,
    fontWeight: 900,
    lineHeight: 1,
    letterSpacing: '-0.04em',
    color: '#3D6FF5',
    marginBottom: 8,
    userSelect: 'none'
  };
  const titleStyle = {
    fontSize: isMobile ? 22 : 28,
    fontWeight: 800,
    color: '#0B1020',
    marginBottom: 12,
    letterSpacing: '-0.02em'
  };
  const descStyle = {
    fontSize: isMobile ? 14.5 : 16,
    color: '#6B7191',
    lineHeight: 1.7,
    maxWidth: 420,
    marginBottom: 36
  };
  const btnRow = {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    flexWrap: 'wrap'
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
    textDecoration: 'none'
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
    textDecoration: 'none'
  };

  // Decorative scissors SVG using Megraz brand icon
  const ScissorDeco = () => /*#__PURE__*/React.createElement("svg", {
    width: isMobile ? 48 : 64,
    height: isMobile ? 48 : 64,
    viewBox: "0 0 64 64",
    fill: "none",
    style: {
      marginBottom: 20,
      opacity: 0.18
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 50 L31.5 14 M45 50 L32.5 14",
    stroke: "#3D6FF5",
    strokeWidth: "7.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17",
    cy: "49",
    r: "7.5",
    stroke: "#3D6FF5",
    strokeWidth: "4.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "47",
    cy: "49",
    r: "7.5",
    stroke: "#3D6FF5",
    strokeWidth: "4.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 33 L39 33",
    stroke: "#3D6FF5",
    strokeWidth: "4",
    strokeLinecap: "round"
  }));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SiteHeader, {
    active: ""
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      ...wrap,
      direction: dir
    }
  }, /*#__PURE__*/React.createElement(ScissorDeco, null), /*#__PURE__*/React.createElement("div", {
    style: numStyle
  }, "۴۰۴"), /*#__PURE__*/React.createElement("div", {
    style: titleStyle
  }, window.t('404.title')), /*#__PURE__*/React.createElement("p", {
    style: descStyle
  }, window.t('404.desc')), /*#__PURE__*/React.createElement("div", {
    style: btnRow
  }, /*#__PURE__*/React.createElement("a", {
    href: "/",
    style: btnPrimary
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "9 22 9 12 15 12 15 22"
  })), window.t('404.home')), /*#__PURE__*/React.createElement("a", {
    href: "/support",
    style: btnSecondary
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "17",
    x2: "12.01",
    y2: "17"
  })), window.t('404.support')))), /*#__PURE__*/React.createElement(SiteFooter, null));
};