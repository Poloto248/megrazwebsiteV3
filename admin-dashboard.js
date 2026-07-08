// admin-dashboard.jsx — overview KPIs, traffic spark, recent activity, top posts.

// Tiny inline sparkline (bars) — no charting lib needed
const Spark = ({
  data,
  color = A.blue,
  height = 60
}) => {
  const max = Math.max(...data, 1);
  const w = 100 / data.length;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 100 ${height}`,
    preserveAspectRatio: "none",
    style: {
      width: '100%',
      height,
      display: 'block'
    }
  }, data.map((v, i) => {
    const h = v / max * (height - 6);
    return /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: i * w + w * 0.18,
      y: height - h,
      width: w * 0.64,
      height: h,
      rx: "1.2",
      fill: color,
      opacity: i === data.length - 1 ? 1 : 0.55
    });
  }));
};

// Area line for the big traffic chart
const AreaLine = ({
  data,
  color = A.blue,
  height = 220
}) => {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const w = 1000;
  const stepX = w / Math.max(data.length - 1, 1);
  const norm = v => height - 24 - (v - min) / (max - min || 1) * (height - 48);
  const pts = data.map((v, i) => [i * stepX, norm(v)]);
  const linePath = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${w},${height - 4} L0,${height - 4} Z`;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${w} ${height}`,
    preserveAspectRatio: "none",
    style: {
      width: '100%',
      height,
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "gradTraffic",
    x1: "0",
    x2: "0",
    y1: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: color,
    stopOpacity: "0.28"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: color,
    stopOpacity: "0"
  }))), [0.2, 0.5, 0.8].map((p, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: "0",
    x2: w,
    y1: p * height,
    y2: p * height,
    stroke: A.line2,
    strokeWidth: "1",
    strokeDasharray: "3 4"
  })), /*#__PURE__*/React.createElement("path", {
    d: areaPath,
    fill: "url(#gradTraffic)"
  }), /*#__PURE__*/React.createElement("path", {
    d: linePath,
    fill: "none",
    stroke: color,
    strokeWidth: "2.5",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  }), pts.length > 0 && /*#__PURE__*/React.createElement("circle", {
    cx: pts.at(-1)[0],
    cy: pts.at(-1)[1],
    r: "5",
    fill: "#fff",
    stroke: color,
    strokeWidth: "2.5"
  }));
};

// Skeleton loader for a KPI card
const StatSkeleton = () => /*#__PURE__*/React.createElement("div", {
  style: {
    background: '#fff',
    borderRadius: 16,
    border: `1px solid ${A.line}`,
    padding: 20
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: "60%",
  h: 12,
  mb: 12
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: "40%",
  h: 28,
  mb: 8
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: "30%",
  h: 10
}));
function fmtNum(n) {
  if (n == null) return '—';
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toLocaleString('fa-IR');
}
function fmtDelta(val, suffix = '٪') {
  if (val == null) return null;
  return (val >= 0 ? '+' : '') + val + suffix;
}
const AdminDashboard = ({
  go
}) => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const cols = isMobile ? 1 : isTablet ? 2 : 4;
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [trafficRange, setTrafficRange] = React.useState(7); // 7 | 30

  React.useEffect(() => {
    setLoading(true);
    fetch('/api/dashboard').then(r => r.json()).then(d => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  // Derive greeting based on hour
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'صبح بخیر' : hour < 17 ? 'روز بخیر' : 'عصر بخیر';
  const adminName = (SEED?.currentAdmin?.name || SEED?.users?.[0]?.name || 'مدیر').split(' ')[0];

  // Traffic data sliced by range
  const trafficFull = data?.traffic?.data30 || Array(30).fill(0);
  const trafficSlice = trafficRange === 7 ? trafficFull.slice(-7) : trafficFull;
  const kpi = data?.kpi || {};
  const traffic = data?.traffic || {};
  const toneMap = {
    green: A.green,
    blue: A.blue,
    amber: A.amber,
    purple: A.purple,
    gray: A.body,
    red: A.red
  };
  const toneBackground = {
    green: A.greenSft,
    blue: A.blueSft,
    amber: A.amberSft,
    purple: A.purpleSft,
    gray: '#EEF0F6',
    red: '#FEF2F2'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: isMobile ? 16 : 22
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 20,
      padding: isMobile ? 18 : 24,
      flexWrap: 'wrap',
      background: `linear-gradient(135deg, ${A.blueTnt} 0%, #fff 60%)`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 14,
      background: A.blue,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "sparkle",
    size: 22
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 800,
      color: A.ink,
      letterSpacing: '-0.02em'
    }
  }, "سلام ", adminName, "، ", greeting, " 👋"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: A.body,
      marginTop: 4
    }
  }, loading ? 'در حال بارگذاری آمار…' : kpi.views7 > 0 ? `در ۷ روز گذشته ${fmtNum(kpi.views7)} بازدید ثبت شد${kpi.postsNew7 > 0 ? ` و ${kpi.postsNew7} مقاله منتشر شد` : ''}.` : `${kpi.postsPublished} مقاله منتشر شده · ${kpi.openTickets} تیکت باز`))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    icon: "ext",
    onClick: () => window.open('megraz-final-design.html', '_blank')
  }, "پیش‌نمایش سایت"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus",
    onClick: () => go('blog-editor')
  }, "مقالهٔ جدید")))), loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: 14
    }
  }, [1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement(StatSkeleton, {
    key: i
  }))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "بازدید کل (۷ روز)",
    value: fmtNum(kpi.views7),
    delta: fmtDelta(kpi.views7Growth),
    deltaTone: kpi.views7Growth >= 0 ? 'green' : 'red',
    icon: "eye",
    accent: A.blue
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "دانلودها",
    value: fmtNum(kpi.totalDownloads),
    delta: kpi.totalDownloads > 0 ? 'کل' : null,
    deltaTone: "green",
    icon: "download",
    accent: A.green
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "مقالهٔ منتشر شده",
    value: String(kpi.postsPublished),
    delta: kpi.postsNew7 > 0 ? `+${kpi.postsNew7} این هفته` : null,
    deltaTone: "green",
    icon: "page",
    accent: A.purple
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "تیکت‌های باز",
    value: String(kpi.openTickets),
    delta: kpi.unreadMessages > 0 ? `${kpi.unreadMessages} پیام جدید` : null,
    deltaTone: "amber",
    icon: "help",
    accent: A.amber
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '2fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Card, {
    header: "بازدید وبسایت",
    headerExtra: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, [['۷ روز', 7], ['۳۰ روز', 30]].map(([label, val]) => /*#__PURE__*/React.createElement("button", {
      key: val,
      onClick: () => setTrafficRange(val),
      style: {
        padding: '6px 12px',
        borderRadius: 8,
        border: trafficRange === val ? `1px solid ${A.blue}` : `1px solid ${A.line}`,
        background: trafficRange === val ? A.blueSft : '#fff',
        color: trafficRange === val ? A.blue : A.body,
        fontSize: 12,
        fontWeight: 700,
        cursor: 'pointer',
        fontFamily: 'inherit'
      }
    }, label))),
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px 6px'
    }
  }, loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 0 24px'
    }
  }, /*#__PURE__*/React.createElement(AdminBone, {
    w: "30%",
    h: 28,
    mb: 16
  }), /*#__PURE__*/React.createElement(AdminBone, {
    w: "100%",
    h: 170,
    r: 12
  })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 18,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      fontWeight: 700
    }
  }, "میانگین روزانه"), /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 28,
      fontWeight: 800,
      color: A.ink,
      letterSpacing: '-0.02em',
      marginTop: 2
    }
  }, fmtNum(traffic.dailyAvg))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      fontWeight: 700
    }
  }, "یکتا (۷ روز)"), /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 16,
      fontWeight: 800,
      color: A.ink,
      marginTop: 2
    }
  }, fmtNum(traffic.uniqueViews7))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      fontWeight: 700
    }
  }, "نرخ پرش"), /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 16,
      fontWeight: 800,
      color: A.ink,
      marginTop: 2
    }
  }, traffic.bounceRate, "٪")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      fontWeight: 700
    }
  }, "میانگین جلسه"), /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 16,
      fontWeight: 800,
      color: A.ink,
      marginTop: 2
    }
  }, traffic.avgSession)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, trafficSlice.every(v => v === 0) ? /*#__PURE__*/React.createElement("div", {
    style: {
      height: 120,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: A.muted,
      fontSize: 13,
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "eye",
    size: 28,
    color: A.faint
  }), /*#__PURE__*/React.createElement("span", null, "بازدیدی ثبت نشده — صبر کنید تا کاربران سایت را ببینند")) : /*#__PURE__*/React.createElement(AreaLine, {
    data: trafficSlice,
    color: A.blue
  }))))), /*#__PURE__*/React.createElement(Card, {
    header: "کانال‌های ورودی",
    padding: 20
  }, loading ? [1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(AdminBone, {
    w: "100%",
    h: 10,
    mb: 6
  }), /*#__PURE__*/React.createElement(AdminBone, {
    w: "100%",
    h: 8,
    r: 999
  }))) : (data?.channels || []).map(c => /*#__PURE__*/React.createElement("div", {
    key: c.name,
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 12.5,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: A.ink2
    }
  }, c.name), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      fontWeight: 800,
      color: A.ink
    }
  }, c.val, "٪")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      borderRadius: 999,
      background: A.line2,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${c.val}%`,
      height: '100%',
      background: c.color,
      borderRadius: 999
    }
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1.4fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Card, {
    header: "فعالیت‌های اخیر",
    headerExtra: /*#__PURE__*/React.createElement("button", {
      style: linkBtn()
    }, "مشاهده همه"),
    padding: 6
  }, loading ? [1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 12,
      padding: '12px 14px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement(AdminBone, {
    w: 36,
    h: 36,
    r: 10,
    style: {
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(AdminBone, {
    w: "70%",
    h: 12,
    mb: 6
  }), /*#__PURE__*/React.createElement(AdminBone, {
    w: "50%",
    h: 10
  })))) : data?.activity?.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 20px',
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "sparkle",
    size: 28,
    color: A.faint
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, "هنوز فعالیتی ثبت نشده")) : (data?.activity || []).map((a, i, arr) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 14,
      padding: '12px 14px',
      borderRadius: 10,
      borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: toneBackground[a.tone] || A.blueSft,
      color: toneMap[a.tone] || A.blue
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: a.icon,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: A.ink2,
      lineHeight: 1.7
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: A.ink
    }
  }, a.who), " ", a.what), a.where && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 2,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, a.where)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: A.muted,
      whiteSpace: 'nowrap',
      paddingTop: 4
    }
  }, a.ago)))), /*#__PURE__*/React.createElement(Card, {
    header: "دسترسی سریع",
    padding: 6
  }, [{
    t: 'مدیریت مقاله‌های بلاگ',
    icon: 'page',
    page: 'blog-posts',
    tone: 'blue'
  }, {
    t: 'پاسخ به تیکت‌های پشتیبانی',
    icon: 'help',
    page: 'support',
    tone: 'amber'
  }, {
    t: 'مدیریت دانلودها',
    icon: 'download',
    page: 'downloads',
    tone: 'green'
  }, {
    t: 'تنظیمات تغییرات نسخه',
    icon: 'spark',
    page: 'changelog',
    tone: 'purple'
  }].map((item, i, arr) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 14px',
      cursor: 'pointer',
      borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${A.line2}`,
      borderRadius: 10
    },
    onClick: () => go(item.page)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: toneBackground[item.tone] || A.blueSft,
      color: toneMap[item.tone] || A.blue
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: item.icon,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 13,
      fontWeight: 700,
      color: A.ink
    }
  }, item.t), /*#__PURE__*/React.createElement(AI, {
    n: "arrow",
    size: 14,
    color: A.muted,
    style: {
      transform: 'rotate(180deg)'
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile || isTablet ? '1fr' : '1.4fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Card, {
    header: "پربازدیدترین مقاله‌ها",
    headerExtra: /*#__PURE__*/React.createElement("button", {
      onClick: () => go('blog-posts'),
      style: linkBtn()
    }, "مدیریت بلاگ"),
    padding: 0
  }, loading ? [1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 14,
      padding: '14px 20px',
      borderBottom: `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement(AdminBone, {
    w: 28,
    h: 28,
    r: 8,
    style: {
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(AdminBone, {
    w: "80%",
    h: 13,
    mb: 6
  }), /*#__PURE__*/React.createElement(AdminBone, {
    w: "40%",
    h: 10
  })), /*#__PURE__*/React.createElement(AdminBone, {
    w: 40,
    h: 20
  }))) : (data?.topPosts || []).length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 20px',
      textAlign: 'center',
      color: A.muted,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(AI, {
    n: "page",
    size: 28,
    color: A.faint
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, "هنوز مقاله‌ای منتشر نشده"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus",
    size: "sm",
    onClick: () => go('blog-editor')
  }, "اولین مقاله"))) : (data?.topPosts || []).map((p, i, arr) => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 20px',
      borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      background: A.blueSft,
      color: A.blue,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 12,
      fontWeight: 800,
      flexShrink: 0
    }
  }, ['۱', '۲', '۳', '۴', '۵'][i]), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: A.ink,
      letterSpacing: '-0.01em',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, p.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 2
    }
  }, p.cat, " · ", p.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'end',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: A.ink
    }
  }, fmtNum(p.views)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: A.muted
    }
  }, "بازدید"))))), /*#__PURE__*/React.createElement(Card, {
    header: "دانلود اپ — مجموع",
    padding: 20
  }, loading ? [1, 2, 3].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 14,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(AdminBone, {
    w: 38,
    h: 38,
    r: 10,
    style: {
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(AdminBone, {
    w: "100%",
    h: 10,
    mb: 8
  }), /*#__PURE__*/React.createElement(AdminBone, {
    w: "100%",
    h: 6,
    r: 999
  })))) : (() => {
    const pd = data?.platformDownloads || {};
    const platforms = [{
      id: 'android',
      label: 'اندروید',
      icon: 'andro',
      color: '#3DDC84',
      val: pd['android'] || pd['اندروید'] || 0
    }, {
      id: 'windows',
      label: 'ویندوز',
      icon: 'win',
      color: '#00A4EF',
      val: pd['windows'] || pd['ویندوز'] || 0
    }, {
      id: 'ios',
      label: 'iOS (وب)',
      icon: 'apple',
      color: '#000',
      val: pd['ios'] || pd['iOS'] || 0
    }];
    const maxVal = Math.max(...platforms.map(p => p.val), 1);
    return /*#__PURE__*/React.createElement(React.Fragment, null, platforms.map(p => /*#__PURE__*/React.createElement("div", {
      key: p.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 10,
        background: A.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(AI, {
      n: p.icon,
      size: 22
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: A.ink
      }
    }, p.label), /*#__PURE__*/React.createElement("span", {
      className: "num",
      style: {
        fontSize: 13,
        fontWeight: 800,
        color: A.ink
      }
    }, fmtNum(p.val))), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 6,
        borderRadius: 999,
        background: A.line2
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${p.val / maxVal * 100}%`,
        height: '100%',
        background: p.color,
        borderRadius: 999
      }
    }))))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      full: true,
      kind: "outline",
      icon: "download",
      onClick: () => go('downloads')
    }, "مدیریت دانلودها")));
  })())));
};
function linkBtn() {
  return {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: 12.5,
    fontWeight: 700,
    color: A.blue,
    padding: '4px 8px',
    borderRadius: 6
  };
}
window.AdminDashboard = AdminDashboard;