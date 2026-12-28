import type { Metadata, Viewport } from "next";
import { Open_Sans, STIX_Two_Text } from "next/font/google";
import { Arrivals } from "@/components/Arrivals";
import { Glide } from "@/components/Glide";
import { PhoneMotion } from "@/components/PhoneMotion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isDemo } from "@/content/asset";
import { site } from "@/content/site";
import "./globals.css";

// STIX was made for scientific publishing; Open Sans is IEEE's own web typeface.
const serif = STIX_Two_Text({ subsets: ["latin"], variable: "--f-serif" });
const sans = Open_Sans({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.shortName}` },
  description: site.description,
  robots: isDemo ? { index: false, follow: false } : undefined,
};
export const viewport: Viewport = { themeColor: "#002855" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <Arrivals />
        <Glide />
        <PhoneMotion />
      </body>
    </html>
  );
}
