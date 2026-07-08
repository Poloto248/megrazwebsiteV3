// Mock UI screenshots for tailoring software - rendered as React components
// so they look like real product screens inside the device frames.

const fa = n => String(n).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

// ===== DESKTOP DASHBOARD =================================================
// A realistic-looking dashboard inspired by the kind of CRM a tailor uses:
// sidebar nav, recent orders table, KPI cards, customer mini list.
const DashboardScreen = () => /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    display: 'flex',
    background: '#F6F8FB',
    fontFamily: '"Estedad","Vazirmatn",system-ui',
    direction: 'rtl',
    color: BRAND.ink
  }
}, /*#__PURE__*/React.createElement("aside", {
  style: {
    width: 168,
    background: '#fff',
    borderInlineStart: `1px solid ${BRAND.line}`,
    padding: '14px 10px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '4px 6px 14px',
    borderBottom: `1px solid ${BRAND.line}`,
    marginBottom: 8
  }
}, /*#__PURE__*/React.createElement(LogoMark, {
  size: 20,
  color: BRAND.blue
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontWeight: 800,
    fontSize: 13
  }
}, "مگراز")), [{
  i: 'design',
  t: 'داشبورد',
  active: true
}, {
  i: 'users',
  t: 'مشتریان'
}, {
  i: 'shirt',
  t: 'سفارش‌ها'
}, {
  i: 'ruler',
  t: 'اندازه‌گیری'
}, {
  i: 'shop',
  t: 'فروشگاه'
}, {
  i: 'wallet',
  t: 'حسابداری'
}, {
  i: 'report',
  t: 'گزارش‌ها'
}, {
  i: 'sms',
  t: 'پیامک‌ها'
}].map(it => /*#__PURE__*/React.createElement("div", {
  key: it.t,
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '7px 8px',
    borderRadius: 7,
    background: it.active ? BRAND.blueSoft : 'transparent',
    color: it.active ? BRAND.blue : BRAND.ink2,
    fontSize: 11.5,
    fontWeight: it.active ? 700 : 500
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: it.i,
  size: 14
}), /*#__PURE__*/React.createElement("span", null, it.t)))), /*#__PURE__*/React.createElement("main", {
  style: {
    flex: 1,
    padding: '14px 18px',
    overflow: 'hidden'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 14,
    fontWeight: 700
  }
}, "سلام نوید جان 👋"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10.5,
    color: BRAND.muted,
    marginTop: 2
  }
}, "خلاصه عملکرد امروز کارگاه")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    background: '#fff',
    borderRadius: 8,
    padding: '5px 10px',
    border: `1px solid ${BRAND.line}`,
    gap: 6,
    width: 180
  }
}, /*#__PURE__*/React.createElement("svg", {
  width: "12",
  height: "12",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: BRAND.muted,
  strokeWidth: "2"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "11",
  cy: "11",
  r: "7"
}), /*#__PURE__*/React.createElement("path", {
  d: "M16 16l4 4"
})), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 10.5,
    color: BRAND.muted
  }
}, "جستجوی مشتری یا سفارش…")), /*#__PURE__*/React.createElement("button", {
  style: {
    background: BRAND.blue,
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '7px 12px',
    fontSize: 11.5,
    fontWeight: 700,
    fontFamily: 'inherit'
  }
}, "+ سفارش جدید")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4,1fr)',
    gap: 10,
    marginBottom: 14
  }
}, [{
  t: 'سفارش امروز',
  v: fa(24),
  d: '+۱۲٪',
  up: true
}, {
  t: 'درآمد امروز',
  v: fa(8420),
  s: 'هزار ت',
  d: '+۲۴٪',
  up: true
}, {
  t: 'در حال دوخت',
  v: fa(67),
  d: '-۳',
  up: false
}, {
  t: 'آماده تحویل',
  v: fa(19),
  d: '+۵',
  up: true
}].map(k => /*#__PURE__*/React.createElement("div", {
  key: k.t,
  style: {
    background: '#fff',
    border: `1px solid ${BRAND.line}`,
    borderRadius: 10,
    padding: '10px 12px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10,
    color: BRAND.muted,
    marginBottom: 4
  }
}, k.t), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 4
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 18,
    fontWeight: 800,
    letterSpacing: '-0.02em'
  }
}, k.v), k.s && /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 9,
    color: BRAND.muted
  }
}, k.s)), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 9.5,
    fontWeight: 700,
    marginTop: 4,
    color: k.up ? '#0E9E5C' : '#D4523C'
  }
}, k.d)))), /*#__PURE__*/React.createElement("div", {
  style: {
    background: '#fff',
    borderRadius: 10,
    border: `1px solid ${BRAND.line}`,
    overflow: 'hidden'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '10px 12px',
    borderBottom: `1px solid ${BRAND.line}`,
    fontSize: 12,
    fontWeight: 700,
    display: 'flex',
    justifyContent: 'space-between'
  }
}, /*#__PURE__*/React.createElement("span", null, "آخرین سفارش‌ها"), /*#__PURE__*/React.createElement("span", {
  style: {
    color: BRAND.blue,
    fontSize: 10.5
  }
}, "نمایش همه ←")), [{
  c: 'حسین قنبری',
  l: 'پیراهن کوردی',
  s: 'در حال دوخت',
  sc: BRAND.blue,
  p: fa(1850),
  d: fa('۱۴۰۴/۰۲/۳۰')
}, {
  c: 'فاطمه احمدی',
  l: 'دست لباس بلوچی',
  s: 'آماده تحویل',
  sc: '#0E9E5C',
  p: fa(2450),
  d: fa('۱۴۰۴/۰۲/۳۱')
}, {
  c: 'علی رضوی',
  l: 'دشداشه عربی',
  s: 'برش',
  sc: '#D49B1C',
  p: fa(1200),
  d: fa('۱۴۰۴/۰۳/۰۲')
}, {
  c: 'سهیلا کریمی',
  l: 'لباس ترکمن',
  s: 'بایگانی',
  sc: BRAND.muted,
  p: fa(3200),
  d: fa('۱۴۰۴/۰۳/۰۳')
}].map((r, idx) => /*#__PURE__*/React.createElement("div", {
  key: idx,
  style: {
    display: 'grid',
    gridTemplateColumns: '1.4fr 1.4fr .9fr .7fr .7fr',
    alignItems: 'center',
    padding: '9px 12px',
    borderTop: idx === 0 ? 'none' : `1px solid ${BRAND.line}`,
    fontSize: 11
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 8
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 22,
    height: 22,
    borderRadius: '50%',
    background: BRAND.blueSoft,
    color: BRAND.blue,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 10,
    fontWeight: 800
  }
}, r.c[0]), /*#__PURE__*/React.createElement("span", {
  style: {
    fontWeight: 600
  }
}, r.c)), /*#__PURE__*/React.createElement("span", {
  style: {
    color: BRAND.ink2
  }
}, r.l), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
  style: {
    background: r.sc + '1a',
    color: r.sc,
    fontSize: 9.5,
    fontWeight: 700,
    padding: '3px 8px',
    borderRadius: 999
  }
}, r.s)), /*#__PURE__*/React.createElement("span", {
  style: {
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 700
  }
}, r.p, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 9,
    color: BRAND.muted,
    marginInlineStart: 2
  }
}, "ت")), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 10,
    color: BRAND.muted
  }
}, r.d))))));

// ===== MOBILE: ORDER LIST =================================================
const MobileOrders = () => /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    background: '#F6F8FB',
    fontFamily: '"Estedad","Vazirmatn",system-ui',
    direction: 'rtl',
    color: BRAND.ink,
    display: 'flex',
    flexDirection: 'column'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '12px 16px 10px',
    background: '#fff',
    borderBottom: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 16,
    fontWeight: 800,
    letterSpacing: '-0.02em'
  }
}, "سفارش‌ها"), /*#__PURE__*/React.createElement("div", {
  style: {
    width: 28,
    height: 28,
    borderRadius: 8,
    background: BRAND.blue,
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800
  }
}, "+")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 6,
    overflow: 'hidden'
  }
}, ['همه', 'برش', 'دوخت', 'آماده', 'تحویل'].map((t, i) => /*#__PURE__*/React.createElement("span", {
  key: t,
  style: {
    padding: '5px 10px',
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 700,
    background: i === 0 ? BRAND.ink : BRAND.blueSoft,
    color: i === 0 ? '#fff' : BRAND.blue,
    flexShrink: 0
  }
}, t)))), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    overflow: 'hidden',
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 8
  }
}, [{
  c: 'حسین قنبری',
  l: 'پیراهن کوردی',
  s: 'برش',
  sc: '#D49B1C',
  t: fa(1850),
  n: fa('۱۲۴۵۸')
}, {
  c: 'فاطمه احمدی',
  l: 'دست لباس بلوچی',
  s: 'دوخت',
  sc: BRAND.blue,
  t: fa(2450),
  n: fa('۱۲۴۵۹')
}, {
  c: 'علی رضوی',
  l: 'دشداشه عربی',
  s: 'آماده',
  sc: '#0E9E5C',
  t: fa(1200),
  n: fa('۱۲۴۶۰')
}, {
  c: 'سهیلا کریمی',
  l: 'لباس ترکمن',
  s: 'تحویل',
  sc: BRAND.muted,
  t: fa(3200),
  n: fa('۱۲۴۶۱')
}, {
  c: 'مریم نیکزاد',
  l: 'پیراهن مجلسی',
  s: 'دوخت',
  sc: BRAND.blue,
  t: fa(2800),
  n: fa('۱۲۴۶۲')
}].map((r, idx) => /*#__PURE__*/React.createElement("div", {
  key: idx,
  style: {
    background: '#fff',
    borderRadius: 12,
    padding: 12,
    border: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 8
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: BRAND.blueSoft,
    color: BRAND.blue,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 13,
    fontWeight: 800
  }
}, r.c[0]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12.5,
    fontWeight: 700
  }
}, r.c), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10,
    color: BRAND.muted,
    marginTop: 1
  }
}, "#", r.n, " · ", r.l))), /*#__PURE__*/React.createElement("span", {
  style: {
    background: r.sc + '1a',
    color: r.sc,
    fontSize: 10,
    fontWeight: 700,
    padding: '4px 9px',
    borderRadius: 999
  }
}, r.s)), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: `1px solid ${BRAND.line}`,
    paddingTop: 6,
    marginTop: 4
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 10,
    color: BRAND.muted
  }
}, "تحویل: ", fa('۱۴۰۴/۰۳/۰۲')), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 12,
    fontWeight: 800,
    fontVariantNumeric: 'tabular-nums'
  }
}, r.t, " ", /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 9,
    color: BRAND.muted,
    fontWeight: 500
  }
}, "تومان")))))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-around',
    background: '#fff',
    borderTop: `1px solid ${BRAND.line}`,
    padding: '8px 0',
    flexShrink: 0
  }
}, [['design', false], ['shirt', true], ['users', false], ['wallet', false], ['report', false]].map(([n, a], i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    color: a ? BRAND.blue : BRAND.muted
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: n,
  size: 18
}), /*#__PURE__*/React.createElement("span", {
  style: {
    width: 4,
    height: 4,
    borderRadius: '50%',
    background: a ? BRAND.blue : 'transparent'
  }
})))));

// ===== MOBILE: CUSTOMER MEASUREMENTS ======================================
const MobileMeasure = () => /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    background: '#fff',
    fontFamily: '"Estedad","Vazirmatn",system-ui',
    direction: 'rtl',
    color: BRAND.ink,
    display: 'flex',
    flexDirection: 'column'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    borderBottom: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-left",
  size: 18
}), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 14,
    fontWeight: 800
  }
}, "اندازه‌گیری مشتری"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10,
    color: BRAND.muted
  }
}, "حسین قنبری · بلوچی")), /*#__PURE__*/React.createElement(Icon, {
  name: "camera",
  size: 18,
  color: BRAND.blue
})), /*#__PURE__*/React.createElement("div", {
  style: {
    padding: 16,
    display: 'flex',
    justifyContent: 'center',
    borderBottom: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 120 130",
  width: "110",
  height: "120"
}, /*#__PURE__*/React.createElement("path", {
  d: "M60 12c-7 0-12 5-12 12 0 7 5 12 12 12s12-5 12-12-5-12-12-12z",
  fill: BRAND.blueSoft,
  stroke: BRAND.blue,
  strokeWidth: "1.5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M40 40c0-3 4-5 20-5s20 2 20 5l-3 35h-7l-2 50h-16l-2-50h-7z",
  fill: BRAND.blueSoft,
  stroke: BRAND.blue,
  strokeWidth: "1.5"
}), /*#__PURE__*/React.createElement("line", {
  x1: "35",
  y1: "45",
  x2: "85",
  y2: "45",
  stroke: BRAND.blue,
  strokeWidth: "1",
  strokeDasharray: "2 2"
}), /*#__PURE__*/React.createElement("text", {
  x: "60",
  y: "42",
  fontSize: "6",
  fill: BRAND.blue,
  textAnchor: "middle",
  fontWeight: "700"
}, "دور سینه"), /*#__PURE__*/React.createElement("line", {
  x1: "35",
  y1: "68",
  x2: "85",
  y2: "68",
  stroke: BRAND.blue,
  strokeWidth: "1",
  strokeDasharray: "2 2"
}), /*#__PURE__*/React.createElement("text", {
  x: "60",
  y: "65",
  fontSize: "6",
  fill: BRAND.blue,
  textAnchor: "middle",
  fontWeight: "700"
}, "کمر"), /*#__PURE__*/React.createElement("line", {
  x1: "40",
  y1: "100",
  x2: "80",
  y2: "100",
  stroke: BRAND.blue,
  strokeWidth: "1",
  strokeDasharray: "2 2"
}), /*#__PURE__*/React.createElement("text", {
  x: "60",
  y: "115",
  fontSize: "6",
  fill: BRAND.blue,
  textAnchor: "middle",
  fontWeight: "700"
}, "باسن"))), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    padding: 14,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    overflow: 'hidden'
  }
}, [['قد', fa(168), 'cm'], ['دور سینه', fa(96), 'cm'], ['دور کمر', fa(82), 'cm'], ['دور باسن', fa(100), 'cm'], ['طول آستین', fa(62), 'cm']].map(([l, v, u]) => /*#__PURE__*/React.createElement("div", {
  key: l,
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: '#F6F8FB',
    borderRadius: 10,
    padding: '8px 12px'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: 600
  }
}, l), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 14,
    fontWeight: 800,
    fontVariantNumeric: 'tabular-nums'
  }
}, v), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 10,
    color: BRAND.muted
  }
}, u)))), /*#__PURE__*/React.createElement("div", {
  style: {
    padding: 14,
    borderTop: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement("button", {
  style: {
    width: '100%',
    background: BRAND.blue,
    color: '#fff',
    border: 'none',
    borderRadius: 12,
    padding: '12px 0',
    fontSize: 13,
    fontWeight: 800,
    fontFamily: 'inherit'
  }
}, "ذخیره و بستن")));

// ===== MOBILE: CUSTOMER LANDING (tracking page) ==========================
const MobileTrackingPage = () => /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    background: BRAND.cream,
    fontFamily: '"Estedad","Vazirmatn",system-ui',
    direction: 'rtl',
    color: BRAND.ink,
    display: 'flex',
    flexDirection: 'column'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '14px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: '#fff',
    borderBottom: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: BRAND.ink,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontWeight: 800,
    fontSize: 11
  }
}, "خ.م"), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 13,
    fontWeight: 800
  }
}, "خیاطی مجد"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10,
    color: BRAND.muted
  }
}, "رهگیری سفارش #", fa(12458)))), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    padding: 16,
    overflow: 'hidden'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    background: '#fff',
    borderRadius: 14,
    padding: 14,
    border: `1px solid ${BRAND.line}`,
    marginBottom: 14
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 11,
    color: BRAND.muted,
    marginBottom: 4
  }
}, "وضعیت فعلی"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 16,
    fontWeight: 800,
    color: BRAND.blue
  }
}, "در حال دوخت"), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 12,
    height: 6,
    borderRadius: 999,
    background: BRAND.blueSoft,
    position: 'relative',
    overflow: 'hidden'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: '60%',
    height: '100%',
    background: `linear-gradient(90deg, ${BRAND.blue}, ${BRAND.blueDeep})`,
    borderRadius: 999
  }
})), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 6,
    fontSize: 10,
    color: BRAND.muted
  }
}, "تحویل تخمینی: ", fa('۳۰ اردیبهشت ۱۴۰۴'))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    flexDirection: 'column',
    gap: 0
  }
}, [['ثبت سفارش', fa('۲۵ ارد'), true], ['برش پارچه', fa('۲۶ ارد'), true], ['دوخت', fa('۲۸ ارد'), true, true], ['آماده تحویل', fa('— —'), false], ['تحویل به مشتری', fa('— —'), false]].map(([t, d, done, current], i, arr) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    gap: 12,
    alignItems: 'flex-start',
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 18,
    height: 18,
    borderRadius: '50%',
    background: current ? BRAND.blue : done ? '#0E9E5C' : '#fff',
    border: `2px solid ${current ? BRAND.blue : done ? '#0E9E5C' : BRAND.line}`,
    boxShadow: current ? `0 0 0 4px ${BRAND.blue}22` : 'none'
  }
}), i < arr.length - 1 && /*#__PURE__*/React.createElement("div", {
  style: {
    width: 2,
    height: 26,
    background: done ? '#0E9E5C' : BRAND.line
  }
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    paddingBottom: i < arr.length - 1 ? 14 : 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12.5,
    fontWeight: current ? 800 : 600,
    color: done || current ? BRAND.ink : BRAND.muted
  }
}, t), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10,
    color: BRAND.muted
  }
}, d)))))));

// ===== REAL SCREENSHOT (user-uploaded) =====================================
// User's actual app home screen. Used inside PhoneFrames so the user gets
// an immediate sense of how their real UI sits in the hero. They'll swap in
// more screens later.
const RealAppHome = () => /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    position: 'relative',
    background: '#fff'
  }
}, /*#__PURE__*/React.createElement("img", {
  src: "assets/app-home.jpg",
  alt: "مگراز - صفحه اصلی",
  style: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'top center',
    display: 'block'
  }
}));

// ===== BRANDED CUSTOMER STORE (web) =======================================
// Each Megraz customer gets a website published under their OWN name & brand.
// Customers currently track orders here; online order registration is now live.
const BrandedStore = () => /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    background: '#fff',
    fontFamily: '"Estedad","Vazirmatn",system-ui',
    direction: 'rtl',
    color: BRAND.ink,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '14px 28px',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    borderBottom: `1px solid ${BRAND.line}`,
    background: '#fff'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 38,
    height: 38,
    borderRadius: 10,
    background: BRAND.ink,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontWeight: 800,
    fontSize: 13
  }
}, "خ.م"), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 16,
    fontWeight: 800
  }
}, "خیاطی مجد"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 11,
    color: BRAND.muted
  }
}, "وب‌سایت اختصاصی برند شما")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 22,
    fontSize: 13,
    fontWeight: 600,
    color: BRAND.ink2
  }
}, /*#__PURE__*/React.createElement("span", null, "خانه"), /*#__PURE__*/React.createElement("span", null, "خدمات"), /*#__PURE__*/React.createElement("span", {
  style: {
    color: BRAND.blue
  }
}, "ثبت سفارش"), /*#__PURE__*/React.createElement("span", null, "رهگیری")), /*#__PURE__*/React.createElement("div", {
  style: {
    background: BRAND.blue,
    color: '#fff',
    fontSize: 12.5,
    fontWeight: 700,
    padding: '9px 16px',
    borderRadius: 10
  }
}, "ورود مشتری")), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    display: 'flex',
    gap: 24,
    padding: 28,
    background: BRAND.cream
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'inline-flex',
    alignSelf: 'flex-start',
    alignItems: 'center',
    gap: 6,
    background: '#fff',
    border: `1px solid ${BRAND.line}`,
    color: '#0E9E5C',
    fontSize: 12,
    fontWeight: 700,
    padding: '6px 12px',
    borderRadius: 999,
    marginBottom: 16
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: '#0E9E5C'
  }
}), " ثبت سفارش آنلاین فعال است"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 30,
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: '-0.02em'
  }
}, "دوختِ اختصاصی،", /*#__PURE__*/React.createElement("br", null), "سفارش آنلاین"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 14,
    color: BRAND.ink2,
    marginTop: 12,
    lineHeight: 1.7,
    maxWidth: 320
  }
}, "پارچه‌تان را انتخاب کنید، اندازه‌ها را وارد کنید و سفارش‌تان را همین حالا ثبت کنید."), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 10,
    marginTop: 20
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    background: BRAND.ink,
    color: '#fff',
    fontSize: 14,
    fontWeight: 700,
    padding: '13px 22px',
    borderRadius: 12
  }
}, "ثبت سفارش آنلاین"), /*#__PURE__*/React.createElement("div", {
  style: {
    background: '#fff',
    border: `1px solid ${BRAND.line}`,
    color: BRAND.ink,
    fontSize: 14,
    fontWeight: 700,
    padding: '13px 22px',
    borderRadius: 12
  }
}, "رهگیری سفارش"))), /*#__PURE__*/React.createElement("div", {
  style: {
    width: 230,
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  }
}, [['کت و شلوار کلاسیک', '۲٬۴۵۰٬۰۰۰', '#A6CCFF'], ['پیراهن مردانه', '۸۵۰٬۰۰۰', '#FFD27A'], ['دست لباس مجلسی', '۳٬۲۰۰٬۰۰۰', '#B3F0C7']].map(([t, p, c]) => /*#__PURE__*/React.createElement("div", {
  key: t,
  style: {
    background: '#fff',
    borderRadius: 14,
    border: `1px solid ${BRAND.line}`,
    padding: 12,
    display: 'flex',
    alignItems: 'center',
    gap: 12
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 48,
    height: 48,
    borderRadius: 10,
    background: c,
    flexShrink: 0
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 13,
    fontWeight: 700
  }
}, t), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 11.5,
    color: BRAND.muted,
    marginTop: 2
  }
}, fa(p), " تومان")), /*#__PURE__*/React.createElement("div", {
  style: {
    width: 28,
    height: 28,
    borderRadius: 8,
    background: BRAND.blueSoft,
    color: BRAND.blue,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    fontWeight: 700
  }
}, "+"))))));

// ===== MOBILE: FABRIC SHOP / INVENTORY ====================================
const MobileShop = () => /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    background: '#F6F8FB',
    fontFamily: '"Estedad","Vazirmatn",system-ui',
    direction: 'rtl',
    color: BRAND.ink,
    display: 'flex',
    flexDirection: 'column'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '12px 16px 10px',
    background: '#fff',
    borderBottom: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 16,
    fontWeight: 800,
    letterSpacing: '-0.02em'
  }
}, "فروشگاه پارچه"), /*#__PURE__*/React.createElement("div", {
  style: {
    width: 28,
    height: 28,
    borderRadius: 8,
    background: BRAND.blue,
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800
  }
}, "+")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 8
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    background: BRAND.blueSoft,
    borderRadius: 10,
    padding: '8px 10px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 9.5,
    color: BRAND.blue,
    fontWeight: 700
  }
}, "فروش امروز"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 15,
    fontWeight: 800,
    marginTop: 2
  }
}, fa(3240), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 9,
    color: BRAND.muted,
    fontWeight: 500,
    marginInlineStart: 2
  }
}, "هزار ت"))), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    background: '#FFF1C2',
    borderRadius: 10,
    padding: '8px 10px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 9.5,
    color: '#A6770E',
    fontWeight: 700
  }
}, "کالای رو به اتمام"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 15,
    fontWeight: 800,
    marginTop: 2
  }
}, fa(4), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 9,
    color: BRAND.muted,
    fontWeight: 500,
    marginInlineStart: 2
  }
}, "قلم"))))), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    overflow: 'hidden',
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 8
  }
}, [{
  n: 'پارچه کرپ مازراتی',
  c: '#A6CCFF',
  m: fa(42),
  p: fa(180),
  low: false
}, {
  n: 'حریر مجلسی طلایی',
  c: '#FFD27A',
  m: fa(8),
  p: fa(320),
  low: true
}, {
  n: 'نخ پنبه‌ای کوردی',
  c: '#B3F0C7',
  m: fa(120),
  p: fa(45),
  low: false
}, {
  n: 'ساتن مشکی',
  c: '#C9CEDB',
  m: fa(6),
  p: fa(210),
  low: true
}, {
  n: 'کتان بلوچی',
  c: '#FFB39A',
  m: fa(64),
  p: fa(95),
  low: false
}].map((r, idx) => /*#__PURE__*/React.createElement("div", {
  key: idx,
  style: {
    background: '#fff',
    borderRadius: 12,
    padding: 10,
    border: `1px solid ${BRAND.line}`,
    display: 'flex',
    alignItems: 'center',
    gap: 10
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 40,
    height: 40,
    borderRadius: 9,
    background: r.c,
    flexShrink: 0
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12.5,
    fontWeight: 700
  }
}, r.n), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10,
    color: r.low ? '#D4523C' : BRAND.muted,
    marginTop: 2,
    fontWeight: r.low ? 700 : 500
  }
}, "موجودی: ", r.m, " متر ", r.low ? '· رو به اتمام' : '')), /*#__PURE__*/React.createElement("div", {
  style: {
    textAlign: 'left'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12.5,
    fontWeight: 800,
    fontVariantNumeric: 'tabular-nums'
  }
}, r.p), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 9,
    color: BRAND.muted
  }
}, "هزار ت / متر"))))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-around',
    background: '#fff',
    borderTop: `1px solid ${BRAND.line}`,
    padding: '8px 0',
    flexShrink: 0
  }
}, [['design', false], ['shirt', false], ['shop', true], ['wallet', false], ['report', false]].map(([n, a], i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    color: a ? BRAND.blue : BRAND.muted
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: n,
  size: 18
}), /*#__PURE__*/React.createElement("span", {
  style: {
    width: 4,
    height: 4,
    borderRadius: '50%',
    background: a ? BRAND.blue : 'transparent'
  }
})))));

// ===== MOBILE: ACCOUNTING / FINANCE =======================================
const MobileWallet = () => /*#__PURE__*/React.createElement("div", {
  style: {
    width: '100%',
    height: '100%',
    background: '#F6F8FB',
    fontFamily: '"Estedad","Vazirmatn",system-ui',
    direction: 'rtl',
    color: BRAND.ink,
    display: 'flex',
    flexDirection: 'column'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '12px 16px 10px',
    background: '#fff',
    borderBottom: `1px solid ${BRAND.line}`
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 16,
    fontWeight: 800,
    letterSpacing: '-0.02em'
  }
}, "حسابداری"), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 10.5,
    color: BRAND.muted,
    fontWeight: 600
  }
}, "اردیبهشت ۱۴۰۴")), /*#__PURE__*/React.createElement("div", {
  style: {
    background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.blueDeep})`,
    borderRadius: 14,
    padding: '14px 16px',
    color: '#fff'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10.5,
    opacity: .85
  }
}, "درآمد خالص این ماه"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 24,
    fontWeight: 800,
    marginTop: 4,
    letterSpacing: '-0.02em'
  }
}, fa('۱۸۴٬۲۰۰'), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 11,
    opacity: .8,
    fontWeight: 500,
    marginInlineStart: 3
  }
}, "هزار ت")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 16,
    marginTop: 12
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 9.5,
    opacity: .8
  }
}, "دریافتی"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 13,
    fontWeight: 800
  }
}, fa('۲۴۰٬۰'), "م")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 9.5,
    opacity: .8
  }
}, "هزینه"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 13,
    fontWeight: 800
  }
}, fa('۵۵٬۸'), "م")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 9.5,
    opacity: .8
  }
}, "بدهی مشتری"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 13,
    fontWeight: 800
  }
}, fa('۳۲٬۵'), "م"))))), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    overflow: 'hidden',
    padding: 12
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12,
    fontWeight: 800,
    marginBottom: 8
  }
}, "تراکنش‌های اخیر"), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8
  }
}, [{
  c: 'فاطمه احمدی',
  t: 'تسویه سفارش #۱۲۴۵۹',
  v: fa(2450),
  inc: true
}, {
  c: 'خرید پارچه',
  t: 'حریر مجلسی · ۸ متر',
  v: fa(2560),
  inc: false
}, {
  c: 'حسین قنبری',
  t: 'بیعانه سفارش #۱۲۴۵۸',
  v: fa(900),
  inc: true
}, {
  c: 'دستمزد کارگاه',
  t: 'استاد رضا · هفتگی',
  v: fa(1800),
  inc: false
}, {
  c: 'علی رضوی',
  t: 'تسویه سفارش #۱۲۴۶۰',
  v: fa(1200),
  inc: true
}].map((r, idx) => /*#__PURE__*/React.createElement("div", {
  key: idx,
  style: {
    background: '#fff',
    borderRadius: 12,
    padding: '10px 12px',
    border: `1px solid ${BRAND.line}`,
    display: 'flex',
    alignItems: 'center',
    gap: 10
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 32,
    height: 32,
    borderRadius: 9,
    background: r.inc ? '#DDF3E0' : '#FFE0E8',
    color: r.inc ? '#0E9E5C' : '#D4523C',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: 16,
    flexShrink: 0
  }
}, r.inc ? '+' : '−'), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12.5,
    fontWeight: 700
  }
}, r.c), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 10,
    color: BRAND.muted,
    marginTop: 1
  }
}, r.t)), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 12.5,
    fontWeight: 800,
    fontVariantNumeric: 'tabular-nums',
    color: r.inc ? '#0E9E5C' : BRAND.ink
  }
}, r.inc ? '+' : '−', r.v))))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-around',
    background: '#fff',
    borderTop: `1px solid ${BRAND.line}`,
    padding: '8px 0',
    flexShrink: 0
  }
}, [['design', false], ['shirt', false], ['shop', false], ['wallet', true], ['report', false]].map(([n, a], i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    color: a ? BRAND.blue : BRAND.muted
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: n,
  size: 18
}), /*#__PURE__*/React.createElement("span", {
  style: {
    width: 4,
    height: 4,
    borderRadius: '50%',
    background: a ? BRAND.blue : 'transparent'
  }
})))));
Object.assign(window, {
  fa,
  DashboardScreen,
  MobileOrders,
  MobileMeasure,
  MobileTrackingPage,
  MobileShop,
  MobileWallet,
  RealAppHome,
  BrandedStore
});