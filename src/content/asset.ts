/** Path to a file in /public that also works when the site lives in a subfolder, as on GitHub Pages. */
export const asset = (path: string) => path.startsWith("data:") ? path : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/** True only on the GitHub Pages demo: shows the demo label and asks search engines to stay away. */
export const isDemo = process.env.NEXT_PUBLIC_DEMO === "1";
