# SEO حرفه‌ای برای وب‌سایت‌های فارسی

## اصول پایه

### ۱. Meta Tags ضروری برای هر صفحه

```html
<!-- اطلاعات اصلی صفحه -->
<title>عنوان صفحه | نام برند</title>
<meta name="description" content="توضیح ۱۵۰-۱۶۰ کاراکتری از محتوای صفحه شامل کلیدواژه اصلی" />
<meta name="keywords" content="کلیدواژه۱, کلیدواژه۲, کلیدواژه۳" />
<meta name="robots" content="index, follow" />
<meta name="author" content="نام برند" />
<meta name="application-name" content="نام اپلیکیشن" />
<meta name="theme-color" content="#رنگ-برند" />
<link rel="canonical" href="https://domain.com/url-صفحه" />

<!-- آیکون سایت -->
<link rel="icon" href="/assets/logo.png" type="image/png" />
<link rel="apple-touch-icon" href="/assets/logo.png" />

<!-- Open Graph برای شبکه‌های اجتماعی -->
<meta property="og:type" content="website" />
<meta property="og:url" content="https://domain.com/url-صفحه" />
<meta property="og:title" content="عنوان صفحه | نام برند" />
<meta property="og:description" content="توضیح ۱۵۰-۱۶۰ کاراکتری" />
<meta property="og:image" content="https://domain.com/assets/og-image.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:site_name" content="نام سایت" />
<meta property="og:locale" content="fa_IR" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="عنوان صفحه | نام برند" />
<meta name="twitter:description" content="توضیح ۱۵۰-۱۶۰ کاراکتری" />
<meta name="twitter:image" content="https://domain.com/assets/og-image.jpg" />
```

### ۲. Structured Data (JSON-LD) — اسکیمای Organization برای تمام صفحات

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://domain.com/#organization",
  "name": "نام برند",
  "url": "https://domain.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://domain.com/assets/logo.png"
  },
  "description": "توضیح برند",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "availableLanguage": {"@type": "Language", "name": "Persian"}
  }
}
```

---

## اسکیمای هر نوع صفحه

### صفحه اصلی (Homepage)
```json
{
  "@type": "WebSite",
  "name": "نام سایت",
  "url": "https://domain.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://domain.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

### درباره ما (AboutPage)
```json
{
  "@type": "AboutPage",
  "url": "https://domain.com/about",
  "name": "درباره ما | نام برند",
  "description": "...",
  "inLanguage": "fa",
  "publisher": {"@id": "https://domain.com/#organization"}
}
```

### تماس با ما (ContactPage)
```json
{
  "@type": "ContactPage",
  "url": "https://domain.com/contact",
  "name": "تماس با ما | نام برند",
  "description": "...",
  "inLanguage": "fa"
}
```

### پشتیبانی / FAQ
```json
{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "سوال اول؟",
      "acceptedAnswer": {"@type": "Answer", "text": "جواب اول"}
    }
  ]
}
```

### راهنمای نصب (HowTo)
```json
{
  "@type": "HowTo",
  "name": "عنوان راهنما",
  "description": "...",
  "step": [
    {"@type": "HowToStep", "name": "مرحله ۱", "text": "توضیح مرحله"},
    {"@type": "HowToStep", "name": "مرحله ۲", "text": "توضیح مرحله"}
  ]
}
```

### مقاله (Article)
```json
{
  "@type": "Article",
  "headline": "عنوان مقاله",
  "description": "...",
  "author": {"@type": "Organization", "name": "نام برند"},
  "publisher": {"@id": "https://domain.com/#organization"},
  "inLanguage": "fa",
  "datePublished": "YYYY-MM-DD",
  "dateModified": "YYYY-MM-DD"
}
```

### بلاگ (Blog)
```json
{
  "@type": "Blog",
  "name": "بلاگ نام برند",
  "url": "https://domain.com/blog",
  "description": "...",
  "publisher": {"@id": "https://domain.com/#organization"},
  "inLanguage": "fa"
}
```

### BreadcrumbList (ناوبری خرده‌نان — برای همه صفحات زیر صفحه اصلی)
```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "خانه", "item": "https://domain.com"},
    {"@type": "ListItem", "position": 2, "name": "عنوان صفحه", "item": "https://domain.com/page"}
  ]
}
```

---

## robots.txt بهینه برای سایت مگراز

```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin-login
Disallow: /api/
Crawl-delay: 1

Sitemap: https://megraz.com/sitemap.xml
```

---

## sitemap.xml — اولویت‌بندی صفحات

| صفحه | priority | changefreq |
|------|----------|------------|
| / (صفحه اصلی) | 1.0 | weekly |
| /blog | 0.9 | weekly |
| /about | 0.8 | monthly |
| /contact | 0.7 | monthly |
| /blog?post=... (مقالات) | 0.7 | monthly |
| /support | 0.7 | monthly |
| /help | 0.6 | weekly |
| /changelog | 0.6 | weekly |
| /printer-guide | 0.5 | monthly |
| /prereq-guide | 0.5 | monthly |

---

## چک‌لیست SEO صفحه جدید

- [ ] `<title>` — شامل کلیدواژه اصلی + نام برند، حداکثر ۶۰ کاراکتر
- [ ] `<meta name="description">` — ۱۵۰-۱۶۰ کاراکتر، دارای Call-to-Action
- [ ] `<meta name="keywords">` — ۵-۱۰ کلیدواژه فارسی مرتبط
- [ ] `<meta name="robots" content="index, follow">` یا `noindex` برای صفحات admin
- [ ] `<link rel="canonical">` — آدرس کامل صفحه
- [ ] `<link rel="icon">` — favicon
- [ ] `og:image` — تصویر ۱۲۰۰×۶۳۰ پیکسل
- [ ] `og:locale` — `fa_IR` برای فارسی
- [ ] `twitter:card` — `summary_large_image` وقتی og:image دارید
- [ ] JSON-LD — Organization + نوع صفحه مرتبط
- [ ] BreadcrumbList — برای صفحات زیرین
- [ ] `lang="fa"` و `dir="rtl"` روی `<html>`
- [ ] `theme-color` — رنگ برند برای موبایل

---

## نکات مهم سئو فارسی

1. **کلیدواژه‌های فارسی** — از هر دو شکل نوشتاری استفاده کنید: "نرم افزار" و "نرم‌افزار"
2. **عدد فارسی** — در محتوا از اعداد فارسی (۱،۲،۳) استفاده کنید اما در meta ها عدد انگلیسی بگذارید
3. **URL ها** — از URL های انگلیسی برای ساختار SEO بهتر استفاده کنید (`/about` نه `/درباره-ما`)
4. **هدف جستجو** — کلیدواژه‌هایی که کاربران فارسی‌زبان جستجو می‌کنند بیابید
5. **سرعت صفحه** — استفاده از `compression`, `Cache-Control` مناسب
6. **Mobile-first** — سایت باید در موبایل کاملاً responsive باشد
