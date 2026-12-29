import { metadataFor, Shell } from "@/views/Shell";

export const metadata = metadataFor("bn");
export { viewport } from "@/views/Shell";

export default function BanglaLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="bn">{children}</Shell>;
}
