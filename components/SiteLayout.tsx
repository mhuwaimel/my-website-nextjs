import "@/app/globals.css";
import type { ReactNode } from "react";
import NextTopLoader from "nextjs-toploader";
import Script from "next/script";
import { Toaster } from "sonner";

import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import Navbar from "@/components/Shared/NavBar";
import Footer from "@/components/Shared/Footer";
import ScrollToTop from "@/components/Shared/ScrollToTop";

import { siteConfig, languageLinks } from "@/config/seo";
import type { Metadata } from "next";
import { tajawal } from "@/config/fonts";
import GoogleAnalyticsWithSuspense from "@/components/GoogleAnalytics";
import { searchEndpointMetadata } from "@/lib/agent-search";

const agentSearch = searchEndpointMetadata();

export const metadata: Metadata = {
  applicationName: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  authors: [{ name: siteConfig.name, url: "https://github.com/mhuwaimel" }],
  title: {
    default: siteConfig.longTitle,
    template: "%s | " + siteConfig.title,
  },
  verification: {
    google: siteConfig.verification,
    other: { "msvalidate.01": siteConfig.bingVerification },
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  alternates: languageLinks("/"),
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "/",
    title: siteConfig.longTitle,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  icons: {
    icon: "/assets/favicon.ico",
    shortcut: "/assets/favicon-32x32.png",
    apple: "/assets/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  twitter: {
    card: "summary_large_image",
    creator: "@mohdaziz_9",
    images: [
      { url: "/api/og", width: 1200, height: 630, alt: siteConfig.name },
    ],
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6936f5",
};

// Applied before hydration so direction + theme never flash on first paint.
const noFlashScript = `
(function(){try{
  var t=localStorage.getItem('pref-theme');
  var html=document.documentElement;
  if(t==='dark'){html.classList.add('dark');html.setAttribute('data-theme','dark');}
  else if(t==='light'){html.setAttribute('data-theme','light');}
}catch(e){}})();
`;

export default function SiteLayout({ children, english = false }: { children: ReactNode; english?: boolean }) {
  return (
    <html
      dir={english ? "ltr" : "rtl"}
      lang={english ? "en" : "ar"}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      {/* App Router root document shared by both languages. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <meta name="agent:instructions" content={agentSearch.instructions} />
        <meta name="agent:endpoint" content={agentSearch.endpoint} />
        <meta name="agent:method" content={agentSearch.method} />
        <meta name="agent:documentation" content={agentSearch.documentation} />
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="3f49fb09-bc89-49e7-9897-061308b825c6"
        />
      </head>
      <body
        className={`${tajawal.className} antialiased`}
        suppressHydrationWarning
      >
        <PreferencesProvider defaultDir={english ? "ltr" : "rtl"} defaultTheme="light">
          <NextTopLoader
            color="#6936f5"
            height={3}
            showSpinner={false}
            shadow="0 0 10px #6936f5"
          />

          <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-50">
              <Navbar />
            </header>

            <main className="grow">
              <div className="mx-auto w-full max-w-[1180px] px-6">
                {children}
              </div>
            </main>

            <Footer />
            <ScrollToTop />
          </div>

          <Toaster richColors position="top-center" />
        </PreferencesProvider>
        <GoogleAnalyticsWithSuspense
          ga_id={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS || ""}
        />
      </body>
    </html>
  );
}
