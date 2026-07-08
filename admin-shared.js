// admin-shared.jsx — tokens, icons, small UI primitives, and seed data used across the admin
// Pure presentation: nothing here knows about routes.

const A = {
  // Brand — same blue as the marketing site
  blue: '#3D6FF5',
  blueDk: '#2A56D9',
  blueSft: '#EEF2FE',
  blueTnt: '#F5F7FF',
  // Neutrals
  ink: '#0B1020',
  ink2: '#2A2F45',
  body: '#4A5070',
  muted: '#7A8499',
  faint: '#A6AEC2',
  line: '#E6E8EF',
  line2: '#EEF0F6',
  bg: '#F5F7FB',
  card: '#FFFFFF',
  // Status
  green: '#15A36A',
  greenSft: '#E6F6EE',
  amber: '#D98A1A',
  amberSft: '#FBF1DC',
  red: '#D2453F',
  redSft: '#FBE7E6',
  purple: '#7A4DD8',
  purpleSft: '#F1ECFB',
  // Sidebar
  sideBg: '#0E1530',
  sideBg2: '#161D3B',
  sideMuted: '#8A93B6',
  sideLine: 'rgba(255,255,255,.08)'
};

// === ICON ============================================================
// One line-icon component. All 24×24, currentColor.
const AI = ({
  n,
  size = 18,
  color = 'currentColor',
  style
}) => {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    style
  };
  switch (n) {
    case 'home':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1z"
      }));
    case 'grid':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "3",
        width: "7",
        height: "7",
        rx: "1.5"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "14",
        y: "3",
        width: "7",
        height: "7",
        rx: "1.5"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "14",
        width: "7",
        height: "7",
        rx: "1.5"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "14",
        y: "14",
        width: "7",
        height: "7",
        rx: "1.5"
      }));
    case 'page':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 3h8l4 4v14H6zM14 3v4h4"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 13h6M9 17h4"
      }));
    case 'doc':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 3h9l3 3v15H6z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 9h6M9 13h6M9 17h4"
      }));
    case 'pen':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M4 20l4-1 11-11-3-3L5 16zM14 7l3 3"
      }));
    case 'plus':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 5v14M5 12h14"
      }));
    case 'check':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M4 12l5 5L20 6"
      }));
    case 'close':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 6l12 12M18 6L6 18"
      }));
    case 'search':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "11",
        cy: "11",
        r: "7"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M20 20l-3.5-3.5"
      }));
    case 'bell':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 16V11a6 6 0 1112 0v5l1.5 2H4.5z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M10 21a2 2 0 004 0"
      }));
    case 'chev-d':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 9l6 6 6-6"
      }));
    case 'chev-r':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M9 6l-6 6 6 6"
      }));
    case 'chev-l':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M15 6l6 6-6 6"
      }));
    case 'menu':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 6h18M3 12h18M3 18h18"
      }));
    case 'gear':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "3"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M19.4 15a1.7 1.7 0 00.4 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.4 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1A1.7 1.7 0 008 19.4a1.7 1.7 0 00-1.8.4l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.4-1.8 1.7 1.7 0 00-1.5-1H2a2 2 0 110-4h.1A1.7 1.7 0 003.6 8a1.7 1.7 0 00-.4-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.4H8a1.7 1.7 0 001-1.5V2a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.4l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.4 1.8V8a1.7 1.7 0 001.5 1H22a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"
      }));
    case 'user':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "8",
        r: "4"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M4 21a8 8 0 0116 0"
      }));
    case 'users':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "8",
        r: "3.5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 19c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 100-6M22 19c0-2.5-2-4-4-4.5"
      }));
    case 'inbox':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 13l3-8h12l3 8v6H3z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 13h5l1 2h6l1-2h5"
      }));
    case 'chat':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M21 11.5a8.5 8.5 0 11-3.4-6.8L21 4l-1 3.6A8.4 8.4 0 0121 11.5z"
      }));
    case 'tag':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 12V3h9l9 9-9 9-9-9z"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "7.5",
        cy: "7.5",
        r: "1.3"
      }));
    case 'image':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "4",
        width: "18",
        height: "16",
        rx: "2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "8.5",
        cy: "9.5",
        r: "1.5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M21 16l-5-5-9 9"
      }));
    case 'globe':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"
      }));
    case 'download':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
      }));
    case 'sparkle':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"
      }));
    case 'star':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 3l2.7 5.5 6 .9-4.4 4.2 1 6L12 16.8 6.7 19.6l1-6L3.3 9.4l6-.9z"
      }));
    case 'eye':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "3"
      }));
    case 'trash':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"
      }));
    case 'copy':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "8",
        y: "8",
        width: "13",
        height: "13",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"
      }));
    case 'logout':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M14 8V4H4v16h10v-4M9 12h12m0 0l-4-4m4 4l-4 4"
      }));
    case 'filter':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 5h18l-7 9v6l-4-2v-4z"
      }));
    case 'upload':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 16V4m0 0l-4 4m4-4l4 4M4 20h16"
      }));
    case 'link':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M9 15a4 4 0 010-6l3-3a4 4 0 016 6l-1.5 1.5M15 9a4 4 0 010 6l-3 3a4 4 0 01-6-6l1.5-1.5"
      }));
    case 'drag':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "6",
        r: "1.3",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "12",
        r: "1.3",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "18",
        r: "1.3",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "15",
        cy: "6",
        r: "1.3",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "15",
        cy: "12",
        r: "1.3",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "15",
        cy: "18",
        r: "1.3",
        fill: "currentColor",
        stroke: "none"
      }));
    case 'list':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M8 6h13M8 12h13M8 18h13"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "4",
        cy: "6",
        r: "1",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "4",
        cy: "12",
        r: "1",
        fill: "currentColor",
        stroke: "none"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "4",
        cy: "18",
        r: "1",
        fill: "currentColor",
        stroke: "none"
      }));
    case 'flow':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "3",
        width: "6",
        height: "6",
        rx: "1"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "15",
        y: "15",
        width: "6",
        height: "6",
        rx: "1"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "15",
        y: "3",
        width: "6",
        height: "6",
        rx: "1"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 6h6M18 9v6"
      }));
    case 'chart':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 21h18M5 17V9M9 17v-6M13 17V4M17 17v-9M21 17v-3"
      }));
    case 'spark':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 17l4-5 4 3 5-7 5 6"
      }));
    case 'cube':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 3l9 5v8l-9 5-9-5V8z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 8l9 5 9-5M12 13v9"
      }));
    case 'box':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 7l9-4 9 4-9 4z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 7v10l9 4 9-4V7"
      }));
    case 'help':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9.5 9a2.5 2.5 0 015 0c0 1.5-2.5 2-2.5 4"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "17.5",
        r: ".8",
        fill: "currentColor",
        stroke: "none"
      }));
    case 'ext':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M14 4h6v6M20 4l-9 9M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4"
      }));
    case 'send':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M22 2L11 13M22 2l-7 20-4-9-9-4z"
      }));
    case 'phone':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"
      }));
    case 'mail':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "5",
        width: "18",
        height: "14",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 7l9 6 9-6"
      }));
    case 'thumb':
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M7 22V9l5-7 1 1c.6.6 1 1.4 1 2.3V8h5a2 2 0 012 2l-2 9a2 2 0 01-2 2zM3 9h4v13H3z"
      }));
    case 'andro':
      return /*#__PURE__*/React.createElement("svg", {
        width: p.width,
        height: p.height,
        viewBox: "0 0 24 24",
        fill: "#3DDC84",
        style: style
      }, /*#__PURE__*/React.createElement("path", {
        d: "M17 9.4a.9.9 0 100-1.8.9.9 0 000 1.8zm-10 0a.9.9 0 100-1.8.9.9 0 000 1.8zM6 10.5a5.5 5.5 0 0112 0v.5H6zM4 11.5h2v6.5a1.5 1.5 0 11-3 0v-5a1.5 1.5 0 011-1.5zm14 0h2a1.5 1.5 0 011 1.5v5a1.5 1.5 0 11-3 0zm-1 0H7v8.5h2.5V22a1.5 1.5 0 003 0v-2h0V22a1.5 1.5 0 003 0v-2H17z"
      }));
    case 'win':
      return /*#__PURE__*/React.createElement("svg", {
        width: p.width,
        height: p.height,
        viewBox: "0 0 24 24",
        fill: "none",
        style: style
      }, /*#__PURE__*/React.createElement("path", {
        fill: "#00A4EF",
        d: "M2 4l9-1.4v8.6H2V4z"
      }), /*#__PURE__*/React.createElement("path", {
        fill: "#7FBA00",
        d: "M12 2.4L22 1v10.2H12V2.4z"
      }), /*#__PURE__*/React.createElement("path", {
        fill: "#F25022",
        d: "M2 12.8h9v8.6L2 20V12.8z"
      }), /*#__PURE__*/React.createElement("path", {
        fill: "#FFB900",
        d: "M12 12.8h10V23l-10-1.4v-8.8z"
      }));
    case 'apple':
      return /*#__PURE__*/React.createElement("svg", {
        width: p.width,
        height: p.height,
        viewBox: "0 0 24 24",
        fill: "currentColor",
        style: style
      }, /*#__PURE__*/React.createElement("path", {
        d: "M16.7 12.7c0-2.6 2.1-3.8 2.2-3.9-1.2-1.7-3-2-3.7-2-1.6-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.1 2.5C2.1 12.5 3.4 17 5.1 19.5c.8 1.2 1.8 2.5 3.1 2.5 1.2 0 1.7-.8 3.2-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.6zM14.3 5.2c.7-.8 1.1-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4z"
      }));
    default:
      return null;
  }
};

// === LOGO MARK ========================================================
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
const ALogo = ({
  size = 26,
  color = A.blue,
  type = 'logo'
}) => {
  const svgKey = type === 'favicon' ? 'favicon_svg' : 'logo_svg';
  const logo = window.SEED && window.SEED.brand && window.SEED.brand[svgKey];
  if (logo) {
    if (logo.trim().startsWith('<svg')) {
      return /*#__PURE__*/React.createElement("div", {
        className: "custom-svg-logo",
        style: {
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color
        },
        dangerouslySetInnerHTML: {
          __html: logo
        }
      });
    } else {
      return /*#__PURE__*/React.createElement("img", {
        src: logo,
        alt: type,
        style: {
          width: size,
          height: size,
          objectFit: 'contain',
          display: 'block'
        }
      });
    }
  }
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 50 L31.5 14 M45 50 L32.5 14",
    stroke: color,
    strokeWidth: "7.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17",
    cy: "49",
    r: "7.5",
    stroke: color,
    strokeWidth: "4.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "47",
    cy: "49",
    r: "7.5",
    stroke: color,
    strokeWidth: "4.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 33 L39 33",
    stroke: color,
    strokeWidth: "4",
    strokeLinecap: "round"
  }));
};

// === SMALL UI PRIMS ===================================================

const Pill = ({
  tone = 'blue',
  children,
  soft = true,
  size = 'sm'
}) => {
  const tones = {
    blue: [A.blue, A.blueSft],
    green: [A.green, A.greenSft],
    amber: [A.amber, A.amberSft],
    red: [A.red, A.redSft],
    purple: [A.purple, A.purpleSft],
    gray: [A.body, '#EEF0F6']
  };
  const [fg, bg] = tones[tone] || tones.blue;
  const isSm = size === 'sm';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: isSm ? '3px 9px' : '5px 12px',
      borderRadius: 999,
      fontSize: isSm ? 11.5 : 12.5,
      fontWeight: 700,
      color: soft ? fg : '#fff',
      background: soft ? bg : fg,
      lineHeight: 1.2,
      whiteSpace: 'nowrap'
    }
  }, children);
};
const Btn = ({
  kind = 'ghost',
  size = 'md',
  icon,
  iconRight,
  children,
  onClick,
  danger,
  style,
  type,
  full,
  title
}) => {
  const sizes = {
    sm: {
      p: '6px 11px',
      fs: 12.5,
      h: 30
    },
    md: {
      p: '9px 14px',
      fs: 13.5,
      h: 36
    },
    lg: {
      p: '11px 18px',
      fs: 14.5,
      h: 44
    }
  };
  const s = sizes[size] || sizes.md;
  const palette = (() => {
    if (danger) return {
      bg: '#fff',
      fg: A.red,
      border: A.redSft,
      hov: A.redSft
    };
    switch (kind) {
      case 'primary':
        return {
          bg: A.blue,
          fg: '#fff',
          border: A.blue,
          hov: A.blueDk
        };
      case 'dark':
        return {
          bg: A.ink,
          fg: '#fff',
          border: A.ink,
          hov: '#000'
        };
      case 'soft':
        return {
          bg: A.blueSft,
          fg: A.blue,
          border: A.blueSft,
          hov: '#E5ECFE'
        };
      case 'outline':
        return {
          bg: '#fff',
          fg: A.ink,
          border: A.line,
          hov: A.bg
        };
      default:
        return {
          bg: 'transparent',
          fg: A.body,
          border: 'transparent',
          hov: A.line2
        };
    }
  })();
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    type: type || 'button',
    title: title,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      padding: s.p,
      height: s.h,
      minHeight: s.h,
      borderRadius: 10,
      background: palette.bg,
      color: palette.fg,
      border: `1px solid ${palette.border}`,
      fontSize: s.fs,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      transition: 'background .14s ease, transform .12s ease, box-shadow .14s ease',
      width: full ? '100%' : 'auto',
      ...style
    },
    onMouseEnter: e => {
      e.currentTarget.style.background = palette.hov;
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = palette.bg;
    }
  }, icon && /*#__PURE__*/React.createElement(AI, {
    n: icon,
    size: s.fs + 3
  }), children, iconRight && /*#__PURE__*/React.createElement(AI, {
    n: iconRight,
    size: s.fs + 3
  }));
};
const Card = ({
  children,
  padding = 20,
  style,
  header,
  headerExtra,
  footer,
  bodyFill
}) => /*#__PURE__*/React.createElement("section", {
  style: {
    background: A.card,
    borderRadius: 14,
    border: `1px solid ${A.line}`,
    boxShadow: '0 1px 2px rgba(11,16,32,.03)',
    overflow: 'hidden',
    ...style
  }
}, header && /*#__PURE__*/React.createElement("header", {
  style: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: '14px 20px',
    borderBottom: `1px solid ${A.line2}`,
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10
  }
}, /*#__PURE__*/React.createElement("h3", {
  style: {
    margin: 0,
    fontSize: 15,
    fontWeight: 800,
    letterSpacing: '-0.01em',
    color: A.ink
  }
}, header)), headerExtra), /*#__PURE__*/React.createElement("div", {
  style: {
    padding,
    ...(bodyFill ? {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column'
    } : {})
  }
}, children), footer && /*#__PURE__*/React.createElement("footer", {
  style: {
    padding: '12px 20px',
    borderTop: `1px solid ${A.line2}`,
    background: A.bg,
    flexShrink: 0
  }
}, footer));
const Field = ({
  label,
  hint,
  children,
  inline,
  required,
  htmlFor
}) => /*#__PURE__*/React.createElement("label", {
  htmlFor: htmlFor,
  style: {
    display: inline ? 'grid' : 'block',
    gridTemplateColumns: inline ? '160px 1fr' : undefined,
    gap: inline ? 16 : 8,
    alignItems: inline ? 'center' : undefined,
    marginBottom: 16
  }
}, label && /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 4
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 12.5,
    fontWeight: 700,
    color: A.ink2
  }
}, label), required && /*#__PURE__*/React.createElement("span", {
  style: {
    color: A.red,
    fontSize: 12
  }
}, "*")), /*#__PURE__*/React.createElement("div", null, children, hint && /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 6,
    fontSize: 11.5,
    color: A.muted
  }
}, hint)));
const Input = ({
  value,
  onChange,
  placeholder,
  type,
  id,
  monospace,
  style,
  dir,
  suffix
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("input", {
  id: id,
  type: type || 'text',
  value: value ?? '',
  onChange: onChange ? e => onChange(e.target.value) : undefined,
  placeholder: placeholder,
  dir: dir,
  style: {
    width: '100%',
    padding: '10px 14px',
    paddingInlineEnd: suffix ? 70 : 14,
    background: '#fff',
    border: `1px solid ${A.line}`,
    borderRadius: 10,
    fontSize: 13.5,
    color: A.ink,
    outline: 'none',
    fontFamily: monospace ? '"JetBrains Mono", ui-monospace, monospace' : 'inherit',
    transition: 'border-color .14s, box-shadow .14s',
    ...style
  },
  onFocus: e => {
    e.currentTarget.style.borderColor = A.blue;
    e.currentTarget.style.boxShadow = `0 0 0 3px ${A.blueSft}`;
  },
  onBlur: e => {
    e.currentTarget.style.borderColor = A.line;
    e.currentTarget.style.boxShadow = 'none';
  }
}), suffix && /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'absolute',
    insetInlineEnd: 12,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: 11.5,
    color: A.muted,
    fontWeight: 700
  }
}, suffix));
const Textarea = ({
  value,
  onChange,
  placeholder,
  rows = 4,
  id,
  style
}) => /*#__PURE__*/React.createElement("textarea", {
  id: id,
  value: value ?? '',
  onChange: onChange ? e => onChange(e.target.value) : undefined,
  placeholder: placeholder,
  rows: rows,
  style: {
    width: '100%',
    padding: '10px 14px',
    background: '#fff',
    border: `1px solid ${A.line}`,
    borderRadius: 10,
    fontSize: 13.5,
    color: A.ink,
    outline: 'none',
    resize: 'vertical',
    lineHeight: 1.7,
    transition: 'border-color .14s, box-shadow .14s',
    ...style
  },
  onFocus: e => {
    e.currentTarget.style.borderColor = A.blue;
    e.currentTarget.style.boxShadow = `0 0 0 3px ${A.blueSft}`;
  },
  onBlur: e => {
    e.currentTarget.style.borderColor = A.line;
    e.currentTarget.style.boxShadow = 'none';
  }
});
const Select = ({
  value,
  onChange,
  options,
  id,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("select", {
  id: id,
  value: value,
  onChange: onChange ? e => onChange(e.target.value) : undefined,
  style: {
    width: '100%',
    padding: '10px 38px 10px 14px',
    appearance: 'none',
    WebkitAppearance: 'none',
    background: '#fff',
    border: `1px solid ${A.line}`,
    borderRadius: 10,
    fontSize: 13.5,
    color: A.ink,
    fontWeight: 600,
    outline: 'none',
    cursor: 'pointer',
    ...style
  }
}, options.map(o => typeof o === 'string' ? /*#__PURE__*/React.createElement("option", {
  key: o,
  value: o
}, o) : /*#__PURE__*/React.createElement("option", {
  key: o.value,
  value: o.value
}, o.label))), /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'absolute',
    insetInlineStart: 12,
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    color: A.muted
  }
}, /*#__PURE__*/React.createElement(AI, {
  n: "chev-d",
  size: 16
})));
const Toggle = ({
  checked,
  onChange,
  label,
  hint
}) => /*#__PURE__*/React.createElement("label", {
  style: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    cursor: 'pointer'
  }
}, /*#__PURE__*/React.createElement("div", null, label && /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 13.5,
    fontWeight: 700,
    color: A.ink
  }
}, label), hint && /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 11.5,
    color: A.muted,
    marginTop: 2
  }
}, hint)), /*#__PURE__*/React.createElement("span", {
  onClick: () => onChange && onChange(!checked),
  style: {
    position: 'relative',
    width: 38,
    height: 22,
    borderRadius: 999,
    background: checked ? A.blue : '#D6DCEA',
    transition: 'background .16s',
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'absolute',
    top: 2,
    insetInlineStart: 2,
    width: 18,
    height: 18,
    borderRadius: '50%',
    background: '#fff',
    transform: checked ? 'translateX(-16px)' : 'none',
    boxShadow: '0 1px 3px rgba(11,16,32,.18)',
    transition: 'transform .16s'
  }
})));

// Small avatar with deterministic-ish color from initials
const Avatar = ({
  name,
  size = 30,
  src,
  color
}) => {
  const initials = (name || '?').trim().split(/\s+/).slice(0, 2).map(s => s[0]).join('');
  const palette = ['#3D6FF5', '#15A36A', '#D98A1A', '#7A4DD8', '#D2453F', '#1F8FA8'];
  const idx = (name || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length;
  const bg = color || palette[idx];
  if (src) return /*#__PURE__*/React.createElement("img", {
    src: src,
    width: size,
    height: size,
    style: {
      borderRadius: '50%',
      objectFit: 'cover',
      display: 'block'
    },
    alt: name
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.42,
      fontWeight: 800,
      letterSpacing: '-0.02em'
    }
  }, initials);
};

// Tiny stripe placeholder for image slots
const PHImage = ({
  width = '100%',
  height = 120,
  label = 'تصویر',
  radius = 10
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    width,
    height,
    borderRadius: radius,
    background: `repeating-linear-gradient(135deg, #F1F4FB 0 10px, #E6ECF6 10px 11px)`,
    border: `1px dashed ${A.line}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: A.muted,
    fontSize: 11.5,
    fontWeight: 600,
    fontFamily: '"JetBrains Mono", ui-monospace, monospace'
  }
}, label);

// Empty / footnote row
const Footnote = ({
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 11.5,
    color: A.muted,
    lineHeight: 1.7
  }
}, children);

// Stat / KPI card
const Stat = ({
  label,
  value,
  delta,
  deltaTone = 'green',
  icon,
  accent = A.blue
}) => /*#__PURE__*/React.createElement(Card, {
  padding: 18
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12,
    color: A.muted,
    fontWeight: 600
  }
}, label), /*#__PURE__*/React.createElement("div", {
  className: "num",
  style: {
    fontSize: 26,
    fontWeight: 800,
    color: A.ink,
    marginTop: 6,
    letterSpacing: '-0.02em'
  }
}, value), delta && /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 6
  }
}, /*#__PURE__*/React.createElement(Pill, {
  tone: deltaTone
}, delta), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 11.5,
    color: A.muted
  }
}, "نسبت به هفته قبل"))), icon && /*#__PURE__*/React.createElement("div", {
  style: {
    width: 40,
    height: 40,
    borderRadius: 12,
    background: `${accent}14`,
    color: accent,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}, /*#__PURE__*/React.createElement(AI, {
  n: icon,
  size: 20
}))));

// === SAMPLE DATA ======================================================
// We pretend this is what the user is managing. Real app would fetch.

const SEED = {
  brand: {
    name: 'مگراز',
    tagline: 'نرم‌افزار مدیریت کارگاه خیاطی',
    domain: 'megraz.com'
  },
  hero: {
    eyebrow: 'مگراز ۴٫۲',
    title: 'دفتر اندازه‌گیری، فروش پارچه و پیامک خودکار — همه در یک اپ',
    subtitle: 'مگراز همه‌چیز را برای کارگاه خیاطی شما در یک‌جا جمع می‌کند: مشتری‌ها، سفارش‌ها، حسابداری و وب‌سایت اختصاصی.',
    ctaPrimary: 'دانلود رایگان',
    ctaSecondary: 'مشاهده ویدیو',
    showHero: true,
    stats: [{
      id: 'hs1',
      value: '۴٫۸',
      label: 'امتیاز کاربران',
      icon: 'star',
      on: true
    }, {
      id: 'hs2',
      value: '۲٬۴۰۰+',
      label: 'خیاطی فعال',
      icon: 'users',
      on: true
    }, {
      id: 'hs3',
      value: '۵',
      label: 'کشور',
      icon: 'globe',
      on: true
    }, {
      id: 'hs4',
      value: '۱۵+',
      label: 'ابزار حرفه‌ای',
      icon: 'grid',
      on: true
    }, {
      id: 'hs5',
      value: '۹۸٪',
      label: 'رضایت مشتریان',
      icon: 'thumb',
      on: true
    }]
  },
  key_points: [{
    icon: 'tag',
    t: 'وب‌سایت اختصاصی',
    d: 'با نام و برند خودتان'
  }, {
    icon: 'arrow',
    t: 'ثبت سفارش آنلاین',
    d: 'هم‌اکنون فعال'
  }, {
    icon: 'track',
    t: 'رهگیری زنده سفارش',
    d: 'برای مشتریان شما'
  }, {
    icon: 'ruler',
    t: 'اندازه‌گیری گرافیکی',
    d: 'نقشه‌ی بدن دقیق'
  }],
  features: [{
    id: 'f1',
    icon: 'ruler',
    t: 'دفتر اندازه دیجیتال',
    d: 'ثبت اندازه‌ی مشتری‌ها همراه با تاریخچه‌ی تغییرات و پیوست عکس.',
    on: true
  }, {
    id: 'f2',
    icon: 'shop',
    t: 'فروشگاه پارچه',
    d: 'مدیریت موجودی، قیمت‌گذاری و فروش نقد و نسیه پارچه.',
    on: true
  }, {
    id: 'f3',
    icon: 'sms',
    t: 'پیامک خودکار',
    d: 'اطلاع‌رسانی به مشتری در هر مرحله از سفارش، به‌صورت خودکار.',
    on: true
  }, {
    id: 'f4',
    icon: 'wallet',
    t: 'حسابداری کارگاه',
    d: 'مدیریت دستمزد، مالیات، سود ناخالص و گزارش‌های مالی.',
    on: true
  }, {
    id: 'f5',
    icon: 'cloud',
    t: 'پشتیبان‌گیری ابری',
    d: 'هیچ سفارشی گم نمی‌شود — همه چیز رمزنگاری‌شده در ابر.',
    on: true
  }, {
    id: 'f6',
    icon: 'shirt',
    t: 'قالب لباس بومی',
    d: 'پشتیبانی از قالب‌های اختصاصی لباس بلوچی، کوردی و عربی.',
    on: false
  }],
  posts: [{
    id: 'p1',
    title: 'چرا دفتر اندازه‌گیری دیجیتال، کارگاه شما را متحول می‌کند؟',
    cat: 'مدیریت کارگاه',
    status: 'منتشر شده',
    author: 'تیم مگراز',
    date: '۱۲ خرداد ۱۴۰۴',
    views: 2840
  }, {
    id: 'p2',
    title: 'چطور با وب‌سایت اختصاصی، سفارش آنلاین بگیرید',
    cat: 'فروش و بازاریابی',
    status: 'منتشر شده',
    author: 'تیم مگراز',
    date: '۸ خرداد ۱۴۰۴',
    views: 1920
  }, {
    id: 'p3',
    title: 'پیامک خودکار؛ کلید رضایت مشتری',
    cat: 'فروش و بازاریابی',
    status: 'منتشر شده',
    author: 'سحر کریمی',
    date: '۲ خرداد ۱۴۰۴',
    views: 1540
  }, {
    id: 'p4',
    title: 'راهنمای مدیریت موجودی پارچه به سبک حرفه‌ای‌ها',
    cat: 'مدیریت کارگاه',
    status: 'پیش‌نویس',
    author: 'علی محمدی',
    date: '—',
    views: 0
  }, {
    id: 'p5',
    title: 'حسابداری ساده برای خیاط‌های تک‌نفره',
    cat: 'حسابداری',
    status: 'منتشر شده',
    author: 'تیم مگراز',
    date: '۲۸ اردیبهشت ۱۴۰۴',
    views: 980
  }, {
    id: 'p6',
    title: 'آموزش گام‌به‌گام: ثبت اولین سفارش',
    cat: 'آموزش نرم‌افزار',
    status: 'منتشر شده',
    author: 'تیم مگراز',
    date: '۲۲ اردیبهشت ۱۴۰۴',
    views: 3120
  }, {
    id: 'p7',
    title: 'بازاریابی پیامکی برای کارگاه‌های کوچک',
    cat: 'فروش و بازاریابی',
    status: 'زمان‌بندی شده',
    author: 'سحر کریمی',
    date: '۲۰ خرداد ۱۴۰۴',
    views: 0
  }],
  categories: [{
    id: 'c1',
    name: 'مدیریت کارگاه',
    slug: 'workshop',
    count: 14,
    color: A.blue
  }, {
    id: 'c2',
    name: 'فروش و بازاریابی',
    slug: 'sales',
    count: 9,
    color: A.green
  }, {
    id: 'c3',
    name: 'آموزش نرم‌افزار',
    slug: 'tutorial',
    count: 22,
    color: A.amber
  }, {
    id: 'c4',
    name: 'حسابداری',
    slug: 'accounting',
    count: 6,
    color: A.purple
  }],
  changelog: [{
    v: '۴٫۲٫۱',
    latest: true,
    title: 'بهبودهای سرعت و پایداری',
    items: [{
      t: 'feature',
      x: 'افزودن چند عکس به اندازه‌گیری هر مشتری'
    }, {
      t: 'improvement',
      x: 'سرعت بارگذاری لیست سفارش‌ها ۴۰٪ افزایش یافت'
    }, {
      t: 'fix',
      x: 'رفع مشکل ارسال پیامک به شماره‌های با کد اپراتور جدید'
    }]
  }, {
    v: '۴٫۲٫۰',
    title: 'گزارش‌های مالی و قالب سفارش',
    items: [{
      t: 'feature',
      x: 'گزارش سود ناخالص برای هر کالا در فروشگاه پارچه'
    }, {
      t: 'feature',
      x: 'تعریف مدل سفارش با تصویر مرجع و یادداشت'
    }, {
      t: 'fix',
      x: 'رفع خطای محاسبه‌ی مالیات در فاکتورهای چندردیفی'
    }]
  }, {
    v: '۴٫۱٫۵',
    title: 'تجربه‌ی کاربری اندروید',
    items: [{
      t: 'improvement',
      x: 'بهبود کلی تجربه‌ی کاربری در نسخه‌ی اندروید'
    }, {
      t: 'improvement',
      x: 'کیبورد عددی فارسی در فرم اندازه‌گیری'
    }]
  }],
  downloads: [{
    id: 'd1',
    name: 'اندروید (APK مستقیم)',
    platform: 'andro',
    version: '۴٫۲٫۱',
    size: '۲۴ مگابایت',
    source: 'دانلود مستقیم',
    count: 12840,
    on: true
  }, {
    id: 'd2',
    name: 'اندروید — کافه‌بازار',
    platform: 'andro',
    version: '۴٫۲٫۱',
    size: '۲۴ مگابایت',
    source: 'cafebazaar.ir',
    count: 8412,
    on: true
  }, {
    id: 'd3',
    name: 'اندروید — گوگل پلی',
    platform: 'andro',
    version: '—',
    size: '—',
    source: 'play.google.com',
    count: 0,
    on: false
  }, {
    id: 'd4',
    name: 'ویندوز (Setup)',
    platform: 'win',
    version: '۴٫۲٫۰',
    size: '۸۶ مگابایت',
    source: 'دانلود مستقیم',
    count: 5230,
    on: true
  }, {
    id: 'd5',
    name: 'رابط پرینتر حرارتی',
    platform: 'win',
    version: '۱٫۸٫۳',
    size: '۱۲ مگابایت',
    source: 'دانلود مستقیم',
    count: 1920,
    on: true
  }, {
    id: 'd6',
    name: 'iOS (نسخه وب)',
    platform: 'apple',
    version: 'وب اپ',
    size: '—',
    source: 'app.megraz.com',
    count: 920,
    on: true
  }],
  languages: [{
    code: 'fa',
    name: 'فارسی',
    rtl: true,
    progress: 100,
    flag: '🇮🇷',
    primary: true
  }, {
    code: 'en',
    name: 'English',
    rtl: false,
    progress: 96,
    flag: '🇬🇧',
    primary: false
  }, {
    code: 'ar',
    name: 'العربية',
    rtl: true,
    progress: 88,
    flag: '🇸🇦',
    primary: false
  }, {
    code: 'ku',
    name: 'کوردی',
    rtl: true,
    progress: 74,
    flag: '🇮🇶',
    primary: false
  }, {
    code: 'bal',
    name: 'بلوچی',
    rtl: true,
    progress: 41,
    flag: '🏳️',
    primary: false
  }],
  faqs: [{
    q: 'مگراز روی چه دستگاه‌هایی نصب می‌شود؟',
    a: 'مگراز روی اندروید، ویندوز و iOS (نسخه وب) قابل استفاده است. اطلاعات بین دستگاه‌ها همگام‌سازی می‌شوند.'
  }, {
    q: 'آیا برای استفاده به اینترنت نیاز دارم؟',
    a: 'خیر. مگراز آفلاین کار می‌کند و وقتی به اینترنت متصل شدید، تغییرات به‌صورت خودکار همگام می‌شوند.'
  }, {
    q: 'برای چند کاربر می‌توانم نصب کنم؟',
    a: 'پلن پایه یک کاربر، پلن کارگاه تا سه کاربر و پلن سازمانی نامحدود است.'
  }, {
    q: 'چطور از داده‌هایم پشتیبان می‌گیرم؟',
    a: 'پشتیبان‌گیری ابری به‌صورت خودکار شبانه انجام می‌شود. می‌توانید نسخه‌ی محلی هم بسازید.'
  }],
  tickets: [{
    id: '#۱۲۴۰۸',
    subject: 'مشکل در ارسال پیامک گروهی',
    user: 'فرشید رحیمی',
    status: 'باز',
    priority: 'بالا',
    ago: '۱۲ دقیقه پیش'
  }, {
    id: '#۱۲۴۰۷',
    subject: 'وارد کردن لیست مشتریان از اکسل',
    user: 'مریم احمدی',
    status: 'در حال بررسی',
    priority: 'متوسط',
    ago: '۴۲ دقیقه پیش'
  }, {
    id: '#۱۲۴۰۶',
    subject: 'فاکتور چاپی روی پرینتر حرارتی',
    user: 'حسین قاسمی',
    status: 'پاسخ داده شد',
    priority: 'پایین',
    ago: '۲ ساعت پیش'
  }, {
    id: '#۱۲۴۰۵',
    subject: 'تمدید اشتراک سالانه',
    user: 'سحر کریمی',
    status: 'بسته شده',
    priority: 'پایین',
    ago: '۵ ساعت پیش'
  }, {
    id: '#۱۲۴۰۴',
    subject: 'پیشنهاد: افزودن قالب لباس کوردی',
    user: 'هاوار محمدی',
    status: 'باز',
    priority: 'متوسط',
    ago: '۸ ساعت پیش'
  }, {
    id: '#۱۲۴۰۳',
    subject: 'مشکل ورود به حساب پس از تغییر رمز',
    user: 'علی محمدی',
    status: 'در حال بررسی',
    priority: 'بالا',
    ago: '۹ ساعت پیش'
  }],
  messages: [{
    id: 'm1',
    name: 'ناصر آقاپور',
    email: 'naseragh@example.com',
    phone: '۰۹۱۲۱۲۳۴۵۶۷',
    subject: 'درخواست نمایندگی در تبریز',
    preview: 'سلام، یک فروشگاه پارچه‌فروشی در تبریز دارم و علاقه‌مند به نمایندگی…',
    ago: '۱۸ دقیقه پیش',
    unread: true
  }, {
    id: 'm2',
    name: 'الهام صادقی',
    email: 'elham.s@example.com',
    phone: '۰۹۳۵۸۸۸۷۷۶۶',
    subject: 'استعلام قیمت پلن سازمانی',
    preview: 'برای یک کارگاه با ۸ کارمند به اطلاعات پلن نیاز دارم.',
    ago: '۱ ساعت پیش',
    unread: true
  }, {
    id: 'm3',
    name: 'سعید حسینی',
    email: 'saeid@example.com',
    phone: '۰۹۱۸۲۲۲۲۲۲۲',
    subject: 'همکاری با تیم محتوا',
    preview: 'به‌عنوان یک خیاط ۱۲ سال سابقه‌ی نوشتن مقاله‌ی آموزشی دارم.',
    ago: '۳ ساعت پیش',
    unread: false
  }, {
    id: 'm4',
    name: 'فرزانه مرادی',
    email: 'farzaneh@example.com',
    phone: '۰۹۱۰۹۹۸۸۷۷۶',
    subject: 'باگ در صفحه دانلود اندروید',
    preview: 'وقتی روی دکمه‌ی دانلود کلیک می‌کنم، خطای ۴۰۴ می‌گیرم.',
    ago: '۶ ساعت پیش',
    unread: false
  }, {
    id: 'm5',
    name: 'پویا اسدی',
    email: 'pooya@example.com',
    phone: '۰۹۳۹۱۱۱۲۲۳۳',
    subject: 'تشکر از تیم پشتیبانی',
    preview: 'فقط می‌خواستم بگم پشتیبانی شما حرف نداره. مرسی.',
    ago: '۱ روز پیش',
    unread: false
  }],
  users: [{
    id: 'u1',
    name: 'علی محمدی',
    email: 'ali@megraz.com',
    role: 'صاحب امتیاز',
    last: 'همین الان آنلاین',
    color: A.blue
  }, {
    id: 'u2',
    name: 'سحر کریمی',
    email: 'sahar@megraz.com',
    role: 'سردبیر محتوا',
    last: '۲ ساعت پیش',
    color: A.green
  }, {
    id: 'u3',
    name: 'حسین قاسمی',
    email: 'hossein@megraz.com',
    role: 'پشتیبانی',
    last: '۴۲ دقیقه پیش',
    color: A.amber
  }, {
    id: 'u4',
    name: 'مریم احمدی',
    email: 'maryam@megraz.com',
    role: 'نویسنده',
    last: 'دیروز',
    color: A.purple
  }],
  media: [{
    id: 'i1',
    name: 'hero-desktop.png',
    size: '۴۲۰ KB',
    dim: '1920×1080',
    type: 'image'
  }, {
    id: 'i2',
    name: 'feature-measure.png',
    size: '۱۸۰ KB',
    dim: '960×720',
    type: 'image'
  }, {
    id: 'i3',
    name: 'feature-shop.png',
    size: '۲۱۰ KB',
    dim: '960×720',
    type: 'image'
  }, {
    id: 'i4',
    name: 'blog-cover-1.jpg',
    size: '۳۸۰ KB',
    dim: '1600×900',
    type: 'image'
  }, {
    id: 'i5',
    name: 'blog-cover-2.jpg',
    size: '۴۲۰ KB',
    dim: '1600×900',
    type: 'image'
  }, {
    id: 'i6',
    name: 'team-photo.jpg',
    size: '۵۸۰ KB',
    dim: '1800×1200',
    type: 'image'
  }, {
    id: 'i7',
    name: 'press-kit.pdf',
    size: '۲٫۴ MB',
    dim: 'PDF',
    type: 'file'
  }, {
    id: 'i8',
    name: 'megraz-logo.svg',
    size: '۱۲ KB',
    dim: 'SVG',
    type: 'image'
  }]
};
const saveData = (endpoint, data, callback) => {
  fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  }).then(res => res.json()).then(resData => {
    if (callback) callback(null, resData);
  }).catch(err => {
    console.error("Error saving to backend endpoint " + endpoint + ":", err);
    if (callback) callback(err);
  });
};

// === EXPORT ===========================================================
Object.assign(window, {
  A,
  AI,
  ALogo,
  Pill,
  Btn,
  Card,
  Field,
  Input,
  Textarea,
  Select,
  Toggle,
  Avatar,
  PHImage,
  Footnote,
  Stat,
  SEED,
  saveData
});