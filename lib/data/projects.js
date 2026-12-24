export const DEFAULT_PROJECT_IMAGE = "/images/projects/project-default.svg";

export const projects = [
  {
    slug: "furniture-store-website",
    image: "/images/projects/Furniture Store Website.png",
    year: "2024",
    category: { fa: "فروشگاه", en: "Store" },
    title: { fa: "سایت فروشگاه مبلمان", en: "Furniture Store Website" },
    summary: {
      fa: "وبسایتی برای فروش محصولات چوبی و مبلمان اداری و خانگی",
      en: "A website for selling wooden products, as well as office and home furniture.",
    },
    description: {
      fa: "این وبسایت ، دموی یک فروشگاه اینترنتی برای فروش محصولات چوبی و مبلمان خانگی و اداری هستش. این وبسایت با HTML   و Tailwind CSS ساخته شده که قابلیت هایی مثل ریسپانسیو بودن برای تمامی دستگاه ها و انیمشین های نرم و روان داره.",
      en: "This is a complete personal website built with Next.js and Tailwind CSS. The main goal was a smooth experience in both Persian and English, where layout, font and text direction switch correctly. Language state is handled with Context and useEffect, and the user's choice is remembered.",
    },
    tags: ["HTML", "Tailwind CSS"],
    link: "https://arad5494.github.io/chair-shop/",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
