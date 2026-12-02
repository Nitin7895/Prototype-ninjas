import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { de } from "@/content/de";
import { QuoteProvider } from "@/components/quote/QuoteProvider";
import { QuoteDrawer } from "@/components/quote/QuoteDrawer";
import { Toast } from "@/components/quote/Toast";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Logo } from "@/components/layout/Logo";
import { Footer } from "@/components/layout/Footer";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: de.meta.title, template: "%s | EX-ADD" },
  description: de.meta.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={openSans.variable}>
      <body className="flex min-h-screen flex-col">
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
        <QuoteProvider addedMessage={de.toast.added}>
          <a
            href="#inhalt"
            className="sr-only z-[60] rounded-lg bg-white px-4 py-3 font-bold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {de.a11y.skipToContent}
          </a>
          <TopBar />
          <Header logo={<Logo />} />
          <main id="inhalt" className="flex-1">
            {children}
          </main>
          <Footer />
          <QuoteDrawer />
          <Toast />
        </QuoteProvider>
      </body>
    </html>
  );
}
