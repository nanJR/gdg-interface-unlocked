import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader, BottomTabs } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Intro } from "@/components/Intro";
import { RouteTransitions } from "@/components/RouteTransitions";
import { Backdrop } from "@/components/Backdrop";

export const metadata: Metadata = {
  title: { default: "GDG on Campus RVCE", template: "%s · GDG on Campus RVCE" },
  description: "Workshops, talks, study jams and hackathons by the student developer community at RV College of Engineering. Sample site for Interface Unlocked.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f6fc" },
    { media: "(prefers-color-scheme: dark)", color: "#131416" },
  ],
};

// Runs before paint: always start in the visitor's system theme (no stored override), so there is no flash.
const themeScript = `(function(){try{var d=matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}try{if(sessionStorage.getItem('introSeen')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-intro')}catch(e){document.documentElement.classList.add('no-intro')}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Code:wght@400..600&family=Google+Sans+Flex:opsz,wght@6..144,400..800&display=swap"
        />
      </head>
      <body className="min-h-dvh pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="skip-link rounded-full border-2 border-line bg-surface px-4 py-3 font-semibold shadow-soft">
          Skip to content
        </a>
        <Intro />
        <Backdrop />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <BottomTabs />
        <RouteTransitions />
      </body>
    </html>
  );
}
