import type { MetadataRoute } from "next";
import { asset } from "@/content/asset";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** What a phone shows when the site is kept on its home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name, short_name: site.shortName, description: site.description,
    start_url: asset("/"), scope: asset("/"), display: "minimal-ui", background_color: "#ffffff", theme_color: "#002855",
    icons: [
      { src: asset("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
      { src: asset("/icons/icon-maskable.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
