// Social card for /services.

import { renderOgImage, ogSize, ogContentType } from "@/lib/og/render";
import { martechInsidersOgConfig } from "@/lib/og/martechinsiders-config";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Martech Insiders services: market research, client services and vendor advisory";

export default async function Image() {
  return renderOgImage(martechInsidersOgConfig, {
    eyebrow: "Services",
    title: "Market research, client services and vendor advisory",
  });
}
