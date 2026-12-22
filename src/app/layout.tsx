import type { Metadata, Viewport } from "next";
import { Open_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isDemo } from "@/content/asset";
import { site } from "@/content/site";
import "./globals.css";

const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], variable: "--f-display" });
const sans = Open_Sans({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.shortName}` },
  description: site.description,
  robots: isDemo ? { index: false, follow: false } : undefined,
};
export const viewport: Viewport = { themeColor: "#00629b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        {isDemo && <p className="demo">Demo with sample content</p>}
      </body>
    </html>
  );
}
