/**
 * Light versions (WebP) of the large photos, in three widths.
 * The browser picks the smallest width that is sharp enough for the screen (srcset + sizes),
 * so a phone downloads about 10 to 30 KB instead of 2 MB.
 * The new files are in public/images/opt/. The original PNG files stay in public/images and are no longer loaded.
 */

type Responsive = { src: string; srcSet: string; width: number; height: number };

const set = (base: string, width: number, height: number): Responsive => ({
  src: `/AGENCE/images/opt/${base}-1280.webp`,
  srcSet: [640, 960, 1280].map((w) => `/AGENCE/images/opt/${base}-${w}.webp ${w}w`).join(", "),
  width,
  height,
});

const map: Record<string, Responsive> = {
  "/AGENCE/images/تحديث المستفيد.png": set("audience-client", 1280, 655),
  "/AGENCE/images/تحديث مقدم الخدمة.png": set("audience-provider", 1280, 720),
};

/** The light version of a photo, or the photo as it is if it has none */
export function responsiveImage(src: string): Responsive | { src: string; srcSet?: undefined; width: number; height: number } {
  return map[src] ?? { src, width: 1240, height: 832 };
}