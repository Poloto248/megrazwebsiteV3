// admin-dashboard.jsx — overview KPIs, traffic spark, recent activity, todo, top posts.

// Tiny inline sparkline (bars) — no charting lib needed
const Spark = ({
  data,
  color = A.blue,
  height = 60
}) => {
  const max = Math.max(...data);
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
  const max = Math.max(...data);
  const min = Math.min(...data);
  const w = 1000;
  const stepX = w / (data.length - 1);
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
  }), /*#__PURE__*/React.createElement("circle", {
    cx: pts.at(-1)[0],
    cy: pts.at(-1)[1],
    r: "5",
    fill: "#fff",
    stroke: color,
    strokeWidth: "2.5"
  }));
};
const AdminDashboard = ({
  go
}) => {
  const {
    isMobile,
    isTablet
  } = window.useAdminViewport();
  const cols = isMobile ? 1 : isTablet ? 2 : 4;
  const traffic = [120, 152, 138, 180, 175, 210, 195, 240, 232, 268, 254, 290, 305, 286, 320, 348, 332, 376, 392, 410, 422, 415, 460, 482, 470, 510, 528, 540, 565, 590];
  const activity = [{
    who: 'سحر کریمی',
    what: 'مقالهٔ تازه‌ای منتشر کرد',
    where: 'بازاریابی پیامکی برای کارگاه‌های کوچک',
    ago: '۲ دقیقه پیش',
    tone: 'green',
    icon: 'page'
  }, {
    who: 'علی محمدی',
    what: 'نسخهٔ ۴٫۲٫۱ را منتشر کرد',
    where: 'تغییرات نسخه',
    ago: '۳۵ دقیقه پیش',
    tone: 'blue',
    icon: 'spark'
  }, {
    who: 'حسین قاسمی',
    what: 'تیکت #۱۲۴۰۶ را پاسخ داد',
    where: 'فاکتور چاپی روی پرینتر حرارتی',
    ago: '۱ ساعت پیش',
    tone: 'amber',
    icon: 'help'
  }, {
    who: 'مریم احمدی',
    what: 'پیش‌نویس جدید ذخیره کرد',
    where: 'راهنمای مدیریت موجودی پارچه',
    ago: '۲ ساعت پیش',
    tone: 'gray',
    icon: 'pen'
  }, {
    who: 'سیستم',
    what: 'پشتیبان‌گیری ابری انجام شد',
    where: '۸٫۲ گیگابایت داده',
    ago: '۵ ساعت پیش',
    tone: 'purple',
    icon: 'cube'
  }];
  const todos = [{
    t: 'بازبینی ۲ پیش‌نویس مقالهٔ بلاگ',
    who: 'سحر کریمی',
    due: 'امروز',
    tone: 'amber'
  }, {
    t: 'پاسخ به ۴ تیکت پشتیبانی باز',
    who: 'حسین قاسمی',
    due: 'امروز',
    tone: 'red'
  }, {
    t: 'تأیید ترجمهٔ کوردی نسخهٔ ۴٫۲٫۱',
    who: 'هاوار محمدی',
    due: 'فردا',
    tone: 'blue'
  }, {
    t: 'انتشار اعلان نسخهٔ جدید',
    who: 'علی محمدی',
    due: '۲ روز دیگر',
    tone: 'gray'
  }];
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
  }, "سلام علی، صبح بخیر 👋"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: A.body,
      marginTop: 4
    }
  }, "در ۷ روز گذشته بازدید سایت ۲۲٪ رشد داشت و ۶ مقاله منتشر شد."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    kind: "outline",
    icon: "ext",
    onClick: () => window.open('طرح نهایی مگراز.html', '_blank')
  }, "پیش‌نمایش سایت"), /*#__PURE__*/React.createElement(Btn, {
    kind: "primary",
    icon: "plus",
    onClick: () => go('blog-editor')
  }, "مقالهٔ جدید")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    label: "بازدید کل (۷ روز)",
    value: "۲۸٬۴۲۰",
    delta: "+۲۲٪",
    deltaTone: "green",
    icon: "eye",
    accent: A.blue
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "دانلودها",
    value: "۱٬۸۴۲",
    delta: "+۸٪",
    deltaTone: "green",
    icon: "download",
    accent: A.green
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "مقالهٔ منتشر شده",
    value: "۵۱",
    delta: "+۶",
    deltaTone: "green",
    icon: "page",
    accent: A.purple
  }), /*#__PURE__*/React.createElement(Stat, {
    label: "تیکت‌های باز",
    value: "۴",
    delta: "−۲",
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
    }, ['۷ روز', '۳۰ روز', '۹۰ روز'].map((t, i) => /*#__PURE__*/React.createElement("button", {
      key: t,
      style: {
        padding: '6px 12px',
        borderRadius: 8,
        border: i === 0 ? `1px solid ${A.blue}` : `1px solid ${A.line}`,
        background: i === 0 ? A.blueSft : '#fff',
        color: i === 0 ? A.blue : A.body,
        fontSize: 12,
        fontWeight: 700,
        cursor: 'pointer',
        fontFamily: 'inherit'
      }
    }, t))),
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px 6px'
    }
  }, /*#__PURE__*/React.createElement("div", {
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
  }, "۴٬۰۶۰")), /*#__PURE__*/React.createElement("div", {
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
  }, "یکتا"), /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 16,
      fontWeight: 800,
      color: A.ink,
      marginTop: 2
    }
  }, "۱۸٬۹۲۰")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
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
  }, "۲۸٪")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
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
  }, "۲ دقیقه")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(AreaLine, {
    data: traffic,
    color: A.blue
  })))), /*#__PURE__*/React.createElement(Card, {
    header: "کانال‌های ورودی",
    padding: 20
  }, [{
    name: 'جستجوی ارگانیک',
    val: 58,
    color: A.blue
  }, {
    name: 'ورود مستقیم',
    val: 22,
    color: A.green
  }, {
    name: 'شبکه‌های اجتماعی',
    val: 12,
    color: A.purple
  }, {
    name: 'ایمیل و پیامک',
    val: 5,
    color: A.amber
  }, {
    name: 'سایر',
    val: 3,
    color: A.faint
  }].map(c => /*#__PURE__*/React.createElement("div", {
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
  }, activity.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 14,
      padding: '12px 14px',
      borderRadius: 10,
      borderBottom: i === activity.length - 1 ? 'none' : `1px solid ${A.line2}`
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
      background: {
        blue: A.blueSft,
        green: A.greenSft,
        amber: A.amberSft,
        purple: A.purpleSft,
        gray: '#EEF0F6'
      }[a.tone],
      color: {
        blue: A.blue,
        green: A.green,
        amber: A.amber,
        purple: A.purple,
        gray: A.body
      }[a.tone]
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
  }, a.who), " ", a.what), /*#__PURE__*/React.createElement("div", {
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
    header: "کارهای امروز",
    padding: 6
  }, todos.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      padding: '12px 14px',
      borderBottom: i === todos.length - 1 ? 'none' : `1px solid ${A.line2}`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: 6,
      marginTop: 1,
      border: `1.7px solid ${A.line}`,
      background: '#fff',
      flexShrink: 0,
      cursor: 'pointer'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: A.ink,
      letterSpacing: '-0.01em'
    }
  }, t.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: A.muted,
      marginTop: 2
    }
  }, t.who)), /*#__PURE__*/React.createElement(Pill, {
    tone: t.tone
  }, t.due))))), /*#__PURE__*/React.createElement("div", {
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
  }, SEED.posts.filter(p => p.status === 'منتشر شده').sort((a, b) => b.views - a.views).slice(0, 5).map((p, i, arr) => /*#__PURE__*/React.createElement("div", {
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
  }, p.views.toLocaleString('fa-IR')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: A.muted
    }
  }, "بازدید"))))), /*#__PURE__*/React.createElement(Card, {
    header: "دانلود اپ — ۷ روز اخیر",
    padding: 20
  }, [{
    id: 'and',
    label: 'اندروید',
    icon: 'andro',
    val: 1240,
    color: '#3DDC84'
  }, {
    id: 'win',
    label: 'ویندوز',
    icon: 'win',
    val: 410,
    color: '#00A4EF'
  }, {
    id: 'ios',
    label: 'iOS (وب)',
    icon: 'apple',
    val: 192,
    color: '#000'
  }].map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      marginBottom: 16,
      lastChild: {
        marginBottom: 0
      }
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
  }, p.val.toLocaleString('fa-IR'))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 999,
      background: A.line2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${p.val / 1240 * 100}%`,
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
  }, "مدیریت دانلودها")))));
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