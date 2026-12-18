// OG image for a single post. Respects ogImageSource/featuredImage —
// "featured" serves the featured image directly, anything else
// (including unset, which defaults to "generated") generates a dark
// post card via renderPostOgImage (lib/og/post-card.tsx). Ported from mediasurface's reference implementation
// (src/app/blog/[slug]/opengraph-image.tsx).

import fs from "fs";
import path from "path";
import { getLocalPost, getLocalPublishedSlugs } from "@/lib/blog/local-content";
import { getPrimaryTag } from "@/lib/blog/local-tags";
import { getAuthorBySlug } from "@/lib/blog/local-authors";
import { normalizeAuthors } from "@/lib/storage/schema";
import { renderOgImage, ogSize, ogContentType } from "@/lib/og/render";
import { renderPostOgImage } from "@/lib/og/post-card";
import { martechInsidersOgConfig } from "@/lib/og/martechinsiders-config";

export const size = ogSize;
export const contentType = ogContentType;

// Pre-render every post's card at build time. Rendered on demand, the
// Vercel function can't read content/blog or app/globals.css (they aren't
// traced into the bundle), so every post fell back to the generic card.
export function generateStaticParams() {
  return getLocalPublishedSlugs().map((slug) => ({ slug }));
}

const EXT_CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getLocalPost(slug);

  if (!post) {
    return renderOgImage(martechInsidersOgConfig, { eyebrow: "Martech Insiders", title: "Blog" });
  }

  if (post.ogImageSource === "featured" && post.featuredImage) {
    const filePath = path.join(process.cwd(), "public", post.featuredImage);
    if (fs.existsSync(filePath)) {
      const ext = path.extname(filePath).toLowerCase();
      const buffer = fs.readFileSync(filePath);
      return new Response(new Uint8Array(buffer), {
        headers: { "Content-Type": EXT_CONTENT_TYPES[ext] ?? "application/octet-stream" },
      });
    }
    // featuredImage path set but file missing — fall through to
    // generated rather than erroring.
  }

  const primaryTag = getPrimaryTag(post.tags);
  const authors = normalizeAuthors(post.author)
    .map((slug) => getAuthorBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => a !== null);
  return renderPostOgImage(martechInsidersOgConfig, {
    title: post.title,
    category: primaryTag?.name,
    date: post.date,
    authorNames: authors.map((a) => a.name),
    avatar: authors[0]?.avatar,
  });
}
