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

export const metadata = {
  applicationName: "AradCode",
  title: {
    default: "آراد محمدیان | توسعه‌دهنده فرانت‌اند و React",
    template: "%s | AradCode",
  },
  description:
    "سایت شخصی آراد محمدیان، توسعه‌دهنده فرانت‌اند و React؛ معرفی تخصص‌ها، پروژه‌ها و راه‌های ارتباطی.",
  keywords: ["AradCode", "آراد محمدیان", "فرانت‌اند", "React", "Next.js", "Tailwind CSS", "پورتفولیو"],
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
