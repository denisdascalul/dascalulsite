import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site.config";
import { MobileCallBar } from "@/components/MobileCallBar";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyWhatsapp } from "@/components/StickyWhatsapp";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.url),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: siteConfig.seo.url,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: siteConfig.company.name,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.company.name
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body>
        {children}
        <SiteFooter />
        <StickyWhatsapp />
        <MobileCallBar />
      </body>
    </html>
  );
}
