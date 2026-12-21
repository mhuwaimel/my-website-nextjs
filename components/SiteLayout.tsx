import "@/app/globals.css";
import type { ReactNode } from "react";
import { noFlashScript } from "@/components/Shared/theme-script";
import NextTopLoader from "nextjs-toploader";
import Script from "next/script";
import { Toaster } from "sonner";

import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import Navbar from "@/components/Shared/NavBar";
import Footer from "@/components/Shared/Footer";
import ScrollToTop from "@/components/Shared/ScrollToTop";

import { siteConfig, languageLinks } from "@/config/seo";
import type { Metadata } from "next";
import { body, display, englishBody, englishDisplay, mono } from "@/config/fonts";
import Analytics from "@/components/GoogleAnalytics";
import { searchEndpointMetadata } from "@/lib/agent-search";

const agentSearch = searchEndpointMetadata();

export const metadata: Metadata = {
  creator: siteConfig.name,
  publisher: siteConfig.name,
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
  themeColor: "#135444",
};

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
          strategy="lazyOnload"
          src="https://cloud.umami.is/script.js"
          data-website-id={process.env.NEXT_PUBLIC_UMAMI_TRACKING_ID || "3f49fb09-bc89-49e7-9897-061308b825c6"}
        />
      </head>
      <body
        className={`${body.variable} ${display.variable} ${englishBody.variable} ${englishDisplay.variable} ${mono.variable} antialiased`}
        suppressHydrationWarning
      >
        <PreferencesProvider defaultDir={english ? "ltr" : "rtl"} defaultTheme="light">
          <NextTopLoader
            color="var(--accent)"
            height={3}
            showSpinner={false}
            shadow={false}
          />

          <div className="flex min-h-screen flex-col">
            <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-60 focus:bg-background focus:p-3">
              {english ? "Skip to content" : "انتقل إلى المحتوى"}
            </a>
            <header className="sticky top-0 z-50 bg-background">
              <Navbar />
            </header>

            <main id="content" className="grow">
              <div className="page-width">
                {children}
              </div>
            </main>

            <Footer english={english} />
            <ScrollToTop />
          </div>

          <Toaster position="top-center" dir={english ? "ltr" : "rtl"} toastOptions={{ classNames: { toast: "!bg-background !text-foreground !border-rule", description: "!text-muted-foreground", error: "!text-destructive" } }} />
        </PreferencesProvider>
        <Analytics
          ga_id={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS || ""}
        />
      </body>
    </html>
  );
}
