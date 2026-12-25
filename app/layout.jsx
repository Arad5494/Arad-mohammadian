import localFont from "next/font/local";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import "./globals.css";

const vazirmatn = localFont({
  src: [
    { path: "../public/fonts/Vazirmatn-FD-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/Vazirmatn-FD-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/Vazirmatn-FD-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/Vazirmatn-FD-Bold.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/Vazirmatn-FD-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "../public/fonts/Vazirmatn-FD-Black.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
});

const siteUrl = "https://arad5494.github.io/Arad-mohammadian";
const siteTitle = "آراد محمدیان | توسعه‌دهنده فرانت‌اند و React";
const siteDescription = "آراد محمدیان، توسعه‌دهنده فرانت‌اند و React";
const shareImage = `${siteUrl}/images/arad-image/arad-image3.png`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "AradCode",
  title: {
    default: siteTitle,
    template: "%s | AradCode",
  },
  description: siteDescription,
  keywords: ["AradCode", "آراد محمدیان", "فرانت‌اند", "React", "Next.js", "Tailwind CSS", "پورتفولیو"],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "AradCode",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: shareImage, alt: "آراد محمدیان" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [shareImage],
  },
};

export const viewport = {
  themeColor: "#09112E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable} suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <LanguageProvider>
          <div className="page-shell flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
