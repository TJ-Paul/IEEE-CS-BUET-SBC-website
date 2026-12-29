import { metadataFor, Shell } from "@/views/Shell";

export const metadata = metadataFor("en");
export { viewport } from "@/views/Shell";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
