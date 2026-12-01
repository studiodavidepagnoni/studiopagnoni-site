import type { Metadata, Viewport } from "next";
import { AppProviders } from "@/components/layout/AppProviders";
import { CookieBannerDeferred } from "@/components/layout/CookieBannerDeferred";
import { LocaleHtmlLang } from "@/components/layout/LocaleHtmlLang";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeaderDeferred } from "@/components/layout/SiteHeaderDeferred";
import { SiteHeaderShell } from "@/components/layout/SiteHeaderShell";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { CspMeta } from "@/components/security/CspMeta";
import { withBasePath } from "@/lib/utils/basePath";
import { FONT_DISPLAY_PRELOAD_HREF, fontDisplay, fontSans } from "@/lib/fonts";
import { jsonLdGraph, rootMetadata } from "@/lib/config/seo";
import { site } from "@/lib/config/site";
import "./globals.css";

const siteOrigin = site.url.replace(/\/$/, "");

/** Notch / home indicator: `viewport-fit=cover` + safe-area in CSS (header, drawer, cookie bar). */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  ...rootMetadata,
  icons: {
    // URL stabili (niente ?v=): Google richiede path favicon stabili.
    // PNG ≥96 prima: Google Search usa raster e raccomanda >48px.
    icon: [
      { url: withBasePath("/icon-96.png"), type: "image/png", sizes: "96x96" },
      { url: withBasePath("/icon-192.png"), type: "image/png", sizes: "192x192" },
      { url: withBasePath("/icon-48.png"), type: "image/png", sizes: "48x48" },
      { url: withBasePath("/favicon.ico"), type: "image/x-icon" },
      { url: withBasePath("/icon.svg"), type: "image/svg+xml" },
    ],
    shortcut: [{ url: withBasePath("/favicon.ico"), type: "image/x-icon" }],
    apple: [{ url: withBasePath("/apple-touch-icon.png"), type: "image/png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        {/* Font display presto in head (href stabile). Preload LCP hero: solo in page home. */}
        <link
          rel="preload"
          as="font"
          href={withBasePath(FONT_DISPLAY_PRELOAD_HREF)}
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <CspMeta />
        <link rel="describedby" href={`${siteOrigin}/llms.md`} title="LLM site index" />
        <link rel="alternate" type="text/markdown" href={`${siteOrigin}/llms.md`} title="llms.md" />
        <link rel="alternate" type="text/markdown" href={`${siteOrigin}/llms-full.md`} title="llms-full.md" />
        <link rel="alternate" type="text/plain" href={`${siteOrigin}/llms.txt`} title="llms.txt" />
        <link rel="alternate" type="text/plain" href={`${siteOrigin}/llms-full.txt`} title="llms-full.txt" />
      </head>
      <body
        className={`${fontSans.variable} ${fontDisplay.variable} ${fontSans.className} antialiased theme-site max-md:overflow-x-clip`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }} />
        <LocaleHtmlLang />
        <SkipToContent />
        <SiteHeaderShell />
        <SiteHeaderDeferred />
        <AppProviders>
          <CookieBannerDeferred />
          {children}
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
