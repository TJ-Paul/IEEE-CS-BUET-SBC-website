import type { Metadata, Viewport } from "next";
import { Noto_Sans_Bengali, Noto_Serif_Bengali, Open_Sans, STIX_Two_Text } from "next/font/google";
import { Arrivals } from "@/components/Arrivals";
import { Glide } from "@/components/Glide";
import { PhoneMotion } from "@/components/PhoneMotion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isDemo } from "@/content/asset";
import { site } from "@/content/site";
import { words } from "@/content/words";
import type { Lang } from "@/data/events";
import "@/app/globals.css";

// STIX was made for scientific publishing; Open Sans is IEEE's own web typeface. Noto carries the Bangla.
const serif = STIX_Two_Text({ subsets: ["latin"], variable: "--f-serif" });
const sans = Open_Sans({ subsets: ["latin"], variable: "--f-sans" });
const serifBn = Noto_Serif_Bengali({ subsets: ["bengali"], variable: "--f-serif-bn", preload: false });
const sansBn = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--f-sans-bn", preload: false });
export const fonts = `${serif.variable} ${sans.variable} ${serifBn.variable} ${sansBn.variable}`;

export const metadataFor = (lang: Lang): Metadata => ({
  title: lang === "bn"
    ? { default: `${words.bn.society} ${words.bn.branch}`, template: `%s | ${site.shortName}` }
    : { default: site.name, template: `%s | ${site.shortName}` },
  description: lang === "bn" ? words.bn.heroLead : site.description,
  robots: isDemo ? { index: false, follow: false } : undefined,
  appleWebApp: { title: site.shortName, statusBarStyle: "default" },
});
export const viewport: Viewport = { themeColor: "#002855" };

/** The frame of every public page: header, footer and the motion between them. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={fonts}>
      <body>
        <a className="skip" href="#main">{words[lang].skip}</a>
        <SiteHeader lang={lang} />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter lang={lang} year={new Date().getFullYear()} />
        <Arrivals />
        <Glide />
        <PhoneMotion />
      </body>
    </html>
  );
}
