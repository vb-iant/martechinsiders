/**
 * Social-share (OG) card for individual blog posts: dark background,
 * category label + date, title, author headshot + byline, MI logo.
 * Colors come from app/globals.css via readThemeColors(); fonts from the
 * site OG config. Blog index, sitewide and other cards still use
 * renderOgImage() in ./render.tsx.
 */

import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { readThemeColors } from "./theme-colors";
import { ogSize } from "./render";
import type { OgTemplateConfig } from "./types";

export interface PostCardInput {
  title: string;
  category?: string;
  /** ISO date string, e.g. "2026-12-17". */
  date?: string;
  authorNames: string[];
  /** Public path of the first author's headshot, e.g. "/team/ian-truscott.png". */
  avatar?: string;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  // Written-out month (e.g. "17 DEC 2026") to avoid US/UK ambiguity.
  return d
    .toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    .toUpperCase();
}

function avatarDataUrl(publicPath: string | undefined): string | null {
  if (!publicPath) return null;
  const filePath = path.join(process.cwd(), "public", publicPath);
  if (!fs.existsSync(filePath)) return null;
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : ext === ".webp" ? "image/webp" : "image/png";
  return `data:${mime};base64,${fs.readFileSync(filePath).toString("base64")}`;
}

async function loadFonts(config: OgTemplateConfig) {
  if (!config.fontUrls) return undefined;
  const get = (url: string) => fetch(url, { cache: "force-cache" }).then((r) => r.arrayBuffer());
  const [bold, medium] = await Promise.all([get(config.fontUrls.bold), get(config.fontUrls.medium)]);
  return [
    { name: "OG", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "OG", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

export async function renderPostOgImage(config: OgTemplateConfig, input: PostCardInput) {
  const colors = readThemeColors();
  const bg = colors["--color-void"] ?? "#14161a";
  const accent = colors["--color-accent"] ?? "#f46524";
  const paper = colors["--color-paper"] ?? "#fdfdfb";
  const ink = colors["--color-ink"] ?? "#f5f4f2";
  const dim = "#9a9ea6";

  const fonts = await loadFonts(config);
  const avatar = avatarDataUrl(input.avatar);
  const date = input.date ? formatDate(input.date) : "";
  const byline = input.authorNames.length ? `By ${input.authorNames.join(" & ")}` : "";
  const titleSize = input.title.length > 70 ? 50 : input.title.length > 48 ? 56 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: bg,
          padding: "68px 76px",
          ...(fonts ? { fontFamily: "OG" } : {}),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              background: accent,
              color: paper,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.12em",
              padding: "10px 18px",
            }}
          >
            {(input.category ?? config.siteName).toUpperCase()}
          </div>
          {date && (
            <div style={{ display: "flex", fontSize: 20, fontWeight: 500, letterSpacing: "0.12em", color: dim }}>
              {date}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 1.1,
            color: paper,
            maxWidth: 1000,
          }}
        >
          {input.title}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {avatar && (
              <img
                src={avatar}
                width={64}
                height={64}
                style={{ borderRadius: 32, background: "#2a2d33" }}
              />
            )}
            {byline && (
              <div style={{ display: "flex", fontSize: 24, fontWeight: 500, color: ink }}>{byline}</div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                width: 52,
                height: 52,
                background: accent,
                alignItems: "center",
                justifyContent: "center",
                color: paper,
                fontSize: 19,
                fontWeight: 700,
              }}
            >
              MI
            </div>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 700, color: paper }}>{config.siteName}</div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, ...(fonts ? { fonts } : {}) }
  );
}
