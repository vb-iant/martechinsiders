// Social card for /about.

import { renderOgImage, ogSize, ogContentType } from "@/lib/og/render";
import { martechInsidersOgConfig } from "@/lib/og/martechinsiders-config";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Meet the Martech Insiders";

export default async function Image() {
  return renderOgImage(martechInsidersOgConfig, {
    eyebrow: "About us",
    title: "Meet the Insiders: we've been the analyst, the vendor and the buyer",
  });
}
