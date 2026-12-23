export const DEFAULT_PROJECT_IMAGE = "/images/projects/project-default.svg";

export const projects = [
  {
    slug: "personal-portal",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2026",
    category: { fa: "وب‌سایت", en: "Website" },
    title: { fa: "پرتال شخصی دو زبانه", en: "Bilingual Personal Portal" },
    summary: {
      fa: "وب‌سایتی شخصی با پشتیبانی کامل از فارسی و انگلیسی و چیدمان راست‌به‌چپ.",
      en: "A personal website with full Persian and English support and RTL layout.",
    },
    description: {
      fa: "این پروژه یک وب‌سایت شخصی کامل است که با Next.js و Tailwind CSS ساخته شده است. هدف اصلی آن تجربه‌ای روان برای هر دو زبان فارسی و انگلیسی بود؛ به‌طوری که چیدمان، فونت و جهت متن در هر دو حالت به‌درستی تغییر کند. مدیریت زبان با Context و useEffect انجام می‌شود و انتخاب کاربر ذخیره می‌ماند.",
      en: "This is a complete personal website built with Next.js and Tailwind CSS. The main goal was a smooth experience in both Persian and English, where layout, font and text direction switch correctly. Language state is handled with Context and useEffect, and the user's choice is remembered.",
    },
    tags: ["Next.js", "Tailwind CSS", "React"],
    link: "#",
  },
  {
    slug: "task-dashboard",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2026",
    category: { fa: "داشبورد", en: "Dashboard" },
    title: { fa: "داشبورد مدیریت وظایف", en: "Task Management Dashboard" },
    summary: {
      fa: "داشبوردی برای مدیریت پروژه‌ها و وظایف روزانه با نمودار و فیلترهای سریع.",
      en: "A dashboard for projects and daily tasks with charts and quick filters.",
    },
    description: {
      fa: "داشبوردی برای مدیریت پروژه‌ها و وظایف روزانه با نمودار و فیلترهای سریع. اطلاعات از یک API دریافت می‌شوند و رابط کاربری با React به صورت کاملاً تعاملی ساخته شده است. بهینه‌سازی رندر و مدیریت وضعیت باعث شده تا صفحه‌ها حتی با داده‌های زیاد سریع بمانند.",
      en: "A dashboard for projects and daily tasks with charts and quick filters. Data comes from an API and the interface is fully interactive with React. Render optimization and careful state management keep the pages fast even with large data sets.",
    },
    tags: ["React", "JavaScript", "CSS"],
    link: "#",
  },
  {
    slug: "shop-landing",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2025",
    category: { fa: "فروشگاهی", en: "E-Commerce" },
    title: { fa: "لندینگ فروشگاه آنلاین", en: "Online Shop Landing Page" },
    summary: {
      fa: "صفحه فرود مدرن با طراحی ریسپانسیو و سرعت بارگذاری بالا.",
      en: "A modern landing page with responsive design and fast loading.",
    },
    description: {
      fa: "صفحه فرود مدرن با طراحی ریسپانسیو و سرعت بارگذاری بالا. این پروژه با تمرکز بر تجربه کاربری، نرخ تبدیل و سئوی فنی طراحی شده است. تصاویر بهینه شده‌اند و بخش‌های محصول با کارت‌های تعاملی و انیمیشن‌های نرم نمایش داده می‌شوند.",
      en: "A modern landing page with responsive design and fast loading. It focuses on user experience, conversion and technical SEO. Images are optimized and product sections use interactive cards with smooth animation.",
    },
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    link: "#",
  },
  {
    slug: "portfolio-gallery",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2025",
    category: { fa: "پورتفولیو", en: "Portfolio" },
    title: { fa: "گالری نمونه‌کارها", en: "Portfolio Gallery" },
    summary: {
      fa: "گالری پویا با صفحه‌بندی و نمایش جزئیات هر پروژه در صفحه جداگانه.",
      en: "A dynamic gallery with pagination and a detail page for each project.",
    },
    description: {
      fa: "گالری پویا با صفحه‌بندی و نمایش جزئیات هر پروژه در صفحه جداگانه. شماره صفحه در آدرس ذخیره می‌شود تا لینک‌ها قابل اشتراک باشند. مؤلفه‌های Suspense و Loading باعث می‌شوند انتظار کاربر کوتاه و دلپذیر باشد.",
      en: "A dynamic gallery with pagination and a detail page for each project. The page number lives in the URL so links can be shared. Suspense boundaries and loading states keep waiting short and pleasant.",
    },
    tags: ["Next.js", "React", "Tailwind CSS"],
    link: "#",
  },
  {
    slug: "weather-app",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2025",
    category: { fa: "وب‌اپلیکیشن", en: "Web App" },
    title: { fa: "اپلیکیشن هوای همراه", en: "Companion Weather App" },
    summary: {
      fa: "نمایش وضعیت هوا برای شهرهای مختلف با جست‌وجوی سریع و طراحی تمیز.",
      en: "Weather conditions for many cities with fast search and a clean design.",
    },
    description: {
      fa: "نمایش وضعیت هوا برای شهرهای مختلف با جست‌وجوی سریع و طراحی تمیز. داده‌ها از یک API عمومی دریافت می‌شوند و حالت‌های Loading و Error به‌صورت کامل مدیریت شده‌اند تا کاربر همیشه بازخورد واضح بگیرد.",
      en: "Weather conditions for many cities with fast search and a clean design. Data comes from a public API and loading and error states are fully handled so users always get clear feedback.",
    },
    tags: ["JavaScript", "React", "CSS"],
    link: "#",
  },
  {
    slug: "blog-platform",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2024",
    category: { fa: "بلاگ", en: "Blog" },
    title: { fa: "پلتفرم وبلاگ فنی", en: "Technical Blog Platform" },
    summary: {
      fa: "بلاگی سبک و سریع برای انتشار مقالات با ساختار سئوپسند.",
      en: "A fast, lightweight blog for technical articles with SEO-friendly structure.",
    },
    description: {
      fa: "بلاگی سبک و سریع برای انتشار مقالات با ساختار سئوپسند. از رندرینگ استاتیک استفاده شده تا صفحات در کسری از ثانیه باز شوند. طراحی ماژولار مقاله‌ها اجازه می‌دهد بخش‌های جدید بدون به‌هم‌ریختگی اضافه شوند.",
      en: "A fast, lightweight blog for technical articles with SEO-friendly structure. Static rendering makes pages open in a fraction of a second. A modular article design lets new sections be added without breaking the layout.",
    },
    tags: ["Next.js", "HTML", "CSS"],
    link: "#",
  },
  {
    slug: "analytics-panel",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2024",
    category: { fa: "داشبورد", en: "Dashboard" },
    title: { fa: "پنل تحلیل داده‌ها", en: "Data Analytics Panel" },
    summary: {
      fa: "پنلی برای مشاهده گزارش‌ها و روند رشد با جدول‌ها و نمودارهای واکنش‌گرا.",
      en: "A panel for reports and growth trends with responsive tables and charts.",
    },
    description: {
      fa: "پنلی برای مشاهده گزارش‌ها و روند رشد با جدول‌ها و نمودارهای واکنش‌گرا. کامپوننت‌ها با reusability بالا ساخته شده‌اند تا در بخش‌های مختلف پنل بدون تکرار کد استفاده شوند.",
      en: "A panel for reports and growth trends with responsive tables and charts. Highly reusable components are used across the panel so code is never repeated.",
    },
    tags: ["React", "Tailwind CSS", "JavaScript"],
    link: "#",
  },
  {
    slug: "restaurant-menu",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2024",
    category: { fa: "رستوران", en: "Restaurant" },
    title: { fa: "منوی دیجیتال رستوران", en: "Digital Restaurant Menu" },
    summary: {
      fa: "منوی دیجیتال با طراحی اشتها‌برانگیز و بارگذاری سریع روی موبایل.",
      en: "A digital menu with inviting design and fast mobile loading.",
    },
    description: {
      fa: "منوی دیجیتال با طراحی اشتها‌برانگیز و بارگذاری سریع روی موبایل. دسته‌بندی غذاها با فیلتر سریع انجام می‌شود و رابط کاربری برای صفحه‌های کوچک بهینه شده است.",
      en: "A digital menu with inviting design and fast mobile loading. Food categories use quick filters and the interface is optimized for small screens.",
    },
    tags: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
  {
    slug: "dev-toolkit",
    image: DEFAULT_PROJECT_IMAGE,
    year: "2023",
    category: { fa: "ابزار", en: "Tool" },
    title: { fa: "جعبه‌ابزار توسعه‌دهنده", en: "Developer Toolkit" },
    summary: {
      fa: "مجموعه‌ای از ابزارهای کوچک برای کارهای روزمره برنامه‌نویسی در مرورگر.",
      en: "A set of small browser tools for everyday programming tasks.",
    },
    description: {
      fa: "مجموعه‌ای از ابزارهای کوچک برای کارهای روزمره برنامه‌نویسی در مرورگر. هر ابزار یک کامپوننت مستقل است و می‌توان ابزارهای جدید را به‌سادگی اضافه کرد.",
      en: "A set of small browser tools for everyday programming tasks. Each tool is an isolated component, so new tools are easy to add.",
    },
    tags: ["JavaScript", "React", "Tailwind CSS"],
    link: "#",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
