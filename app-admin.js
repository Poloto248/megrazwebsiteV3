// Admin App — extracted from inline script in پنل مدیریت.html

// Inject shimmer keyframes once (shared with homepage if loaded together)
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
const AdminBone = ({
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
const AdminSkeleton = () => /*#__PURE__*/React.createElement("div", {
  style: {
    direction: 'rtl',
    fontFamily: '"Estedad","Vazirmatn",system-ui,sans-serif',
    background: '#F5F7FB',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    height: 60,
    background: '#fff',
    borderBottom: '1px solid #E6E8EF',
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    gap: 16,
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 120,
  h: 26
}), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 200,
  h: 34,
  r: 10
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 36,
  h: 36,
  r: 999
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 36,
  h: 36,
  r: 999
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 36,
  h: 36,
  r: 999
})), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 240,
    background: '#fff',
    borderInlineStart: '1px solid #E6E8EF',
    padding: '20px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 80,
  h: 13,
  mb: 8,
  style: {
    opacity: 0.5
  }
}), [100, 130, 110, 145, 120].map((w, i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
    borderRadius: 10
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 20,
  h: 20,
  r: 6
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: w,
  h: 16
}))), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 1,
    background: '#E6E8EF',
    margin: '12px 0'
  }
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 80,
  h: 13,
  mb: 8,
  style: {
    opacity: 0.5
  }
}), [115, 140, 100, 125].map((w, i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
    borderRadius: 10
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 20,
  h: 20,
  r: 6
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: w,
  h: 16
}))), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 1,
    background: '#E6E8EF',
    margin: '12px 0'
  }
}), [110, 130, 95].map((w, i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
    borderRadius: 10
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 20,
  h: 20,
  r: 6
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: w,
  h: 16
})))), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    padding: '28px 32px',
    overflow: 'auto'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 28
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 60,
  h: 16
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 6,
  h: 6,
  r: 999,
  style: {
    opacity: 0.4
  }
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 80,
  h: 16
})), /*#__PURE__*/React.createElement(AdminBone, {
  w: 220,
  h: 36,
  r: 10,
  mb: 28
}), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
    marginBottom: 28
  }
}, [0, 1, 2, 3].map(i => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    background: '#fff',
    borderRadius: 16,
    padding: '22px 20px',
    border: '1px solid #E6E8EF'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 80,
  h: 14
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 36,
  h: 36,
  r: 10
})), /*#__PURE__*/React.createElement(AdminBone, {
  w: 100,
  h: 32,
  r: 8,
  mb: 8
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 120,
  h: 13
})))), /*#__PURE__*/React.createElement("div", {
  style: {
    background: '#fff',
    borderRadius: 16,
    border: '1px solid #E6E8EF',
    padding: '24px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 160,
  h: 22
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 120,
  h: 38,
  r: 10
})), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    flexDirection: 'column',
    gap: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr',
    gap: 16,
    padding: '12px 0',
    borderBottom: '1px solid #F0F2F7'
  }
}, [50, 90, 60, 60, 70].map((w, i) => /*#__PURE__*/React.createElement(AdminBone, {
  key: i,
  w: w,
  h: 13,
  style: {
    opacity: 0.5
  }
}))), [0, 1, 2, 3, 4, 5].map(row => /*#__PURE__*/React.createElement("div", {
  key: row,
  style: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr',
    gap: 16,
    padding: '16px 0',
    borderBottom: '1px solid #F0F2F7',
    alignItems: 'center'
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: 32,
  h: 32,
  r: 999
}), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  }
}, /*#__PURE__*/React.createElement(AdminBone, {
  w: '80%',
  h: 15
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: '55%',
  h: 12
})), /*#__PURE__*/React.createElement(AdminBone, {
  w: 70,
  h: 24,
  r: 999
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 80,
  h: 15
}), /*#__PURE__*/React.createElement(AdminBone, {
  w: 60,
  h: 30,
  r: 8
}))))))));
const ROUTES = {
  dashboard: {
    title: 'داشبورد',
    crumb: 'نمای کلی',
    Comp: window.AdminDashboard
  },
  'page-home': {
    title: 'صفحه اصلی',
    crumb: 'محتوا · صفحه اصلی',
    Comp: window.AdminPageHome
  },
  'page-about': {
    title: 'درباره ما',
    crumb: 'محتوا · درباره ما',
    Comp: window.AdminPageAbout
  },
  'page-contact': {
    title: 'تماس با ما',
    crumb: 'محتوا · تماس با ما',
    Comp: window.AdminPageContact
  },
  'page-printer-guide': {
    title: 'راهنمای پرینتر',
    crumb: 'محتوا · راهنمای پرینتر',
    Comp: window.AdminPagePrinterGuide
  },
  'page-prereq-guide': {
    title: 'راهنمای پیش‌نیاز نصب',
    crumb: 'محتوا · راهنمای پیش‌نیاز نصب',
    Comp: window.AdminPagePrereqGuide
  },
  'page-footer': {
    title: 'تنظیمات فوتر',
    crumb: 'محتوا · تنظیمات فوتر',
    Comp: window.AdminPageFooter
  },
  customers: {
    title: 'مدیریت مشتریان ما',
    crumb: 'محتوا · مشتریان ما',
    Comp: window.AdminCustomers
  },
  'blog-posts': {
    title: 'مقاله‌های بلاگ',
    crumb: 'بلاگ · مقاله‌ها',
    Comp: window.AdminBlogPosts
  },
  'blog-categories': {
    title: 'دسته‌بندی‌ها',
    crumb: 'بلاگ · دسته‌بندی‌ها',
    Comp: window.AdminBlogCategories
  },
  'blog-editor': {
    title: 'ویرایش مقاله',
    crumb: 'بلاگ · ویرایش مقاله',
    Comp: window.AdminBlogEditor
  },
  changelog: {
    title: 'تغییرات نسخه',
    crumb: 'محصول · تغییرات نسخه',
    Comp: window.AdminChangelog
  },
  downloads: {
    title: 'دانلودها',
    crumb: 'محصول · دانلودها',
    Comp: window.AdminDownloads
  },
  languages: {
    title: 'زبان‌ها',
    crumb: 'محصول · زبان‌ها',
    Comp: window.AdminLanguages
  },
  'help-categories': {
    title: 'دسته‌بندی‌های راهنما',
    crumb: 'مرکز کمک · دسته‌بندی‌ها',
    Comp: window.AdminHelpCategories
  },
  'help-articles': {
    title: 'مقالات راهنما',
    crumb: 'مرکز کمک · راهنماها',
    Comp: window.AdminHelpArticles
  },
  'help-article-editor': {
    title: 'ویرایش راهنما',
    crumb: 'مرکز کمک · ویرایش مقاله',
    Comp: window.AdminHelpArticleEditor
  },
  support: {
    title: 'پشتیبانی و سوالات متداول',
    crumb: 'پشتیبانی · FAQ و هیرو',
    Comp: window.AdminSupport
  },
  tickets: {
    title: 'تیکت‌های پشتیبانی',
    crumb: 'ارتباط · تیکت‌ها',
    Comp: window.AdminTickets
  },
  messages: {
    title: 'پیام‌های تماس',
    crumb: 'ارتباط · پیام‌ها',
    Comp: window.AdminMessages
  },
  media: {
    title: 'کتابخانهٔ رسانه',
    crumb: 'سیستم · رسانه‌ها',
    Comp: window.AdminMedia
  },
  users: {
    title: 'کاربران مدیر',
    crumb: 'سیستم · کاربران',
    Comp: window.AdminUsers
  },
  settings: {
    title: 'تنظیمات',
    crumb: 'سیستم · تنظیمات',
    Comp: window.AdminSettings
  }
};
const getHashRoute = () => {
  const h = window.location.hash.slice(1);
  return h && ROUTES[h] ? h : 'dashboard';
};
const App = () => {
  const [loading, setLoading] = React.useState(true);
  const [route, setRoute] = React.useState(getHashRoute);
  const [routeArg, setRouteArg] = React.useState(null);
  React.useEffect(() => {
    let adminPhone = '';
    // Auth check first
    fetch('/api/admin/check').then(r => r.json()).then(d => {
      if (!d.authenticated) {
        window.location.replace('/admin-login');
        return;
      }
      adminPhone = d.phone || '';
      return fetch('/api/data').then(r => r.json());
    }).then(data => {
      if (!data) return;
      window.SEED = data;
      const users = data.users || [];
      window.SEED.currentAdmin = users.find(u => u.phone && u.phone === adminPhone)
        || users.find(u => u.role === 'صاحب امتیاز')
        || users[0]
        || null;
      setLoading(false);
    }).catch(err => {
      console.error("Error loading admin data from backend:", err);
      // On error, redirect to login for safety
      window.location.replace('/admin-login');
    });
  }, []);
  React.useEffect(() => {
    const onHash = () => {
      const r = getHashRoute();
      setRoute(r);
      setRouteArg(null);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const go = (r, arg) => {
    window.location.hash = r;
    setRoute(r);
    setRouteArg(arg || null);
    window.scrollTo({
      top: 0
    });
  };
  const cur = ROUTES[route] || ROUTES.dashboard;
  const Comp = cur.Comp || (() => /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32
    }
  }, "صفحه در دسترس نیست"));
  if (loading) {
    return /*#__PURE__*/React.createElement(AdminSkeleton, null);
  }
  return /*#__PURE__*/React.createElement(window.AdminShell, {
    route: route,
    routeTitle: cur.title,
    routeCrumb: cur.crumb,
    go: go
  }, /*#__PURE__*/React.createElement(Comp, {
    go: go,
    arg: routeArg
  }));
};