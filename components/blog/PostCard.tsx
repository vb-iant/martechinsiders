// Post card for the grid index — ported from mediasurface's reference
// implementation (src/components/blog/PostCard.tsx: accent border cycling
// by index, tag pill, title, excerpt, byline) but restyled with MI's own
// brand tokens and square-corner convention instead of mediasurface's
// unbranded rounded-pill demo styling.
//
// The tag pill's color cycles by the tag's own position in
// content/tags.json (accentIndexForTag), not the card's grid position, so
// a given tag always renders in the same color wherever it appears —
// matching the same [accent, cobalt, void] cycle used for OG-image
// accents (lib/og/martechinsiders-config.ts).

import Link from "next/link";
import { formatPostDate } from "@/lib/blog/format-date";
import type { PostSummary } from "@/lib/storage/schema";
import { getPrimaryTag, accentIndexForTag } from "@/lib/blog/local-tags";
import { AuthorByline } from "@/components/blog/AuthorByline";
import { ReadMore } from "@/components/blog/ReadMore";

const ACCENT = [
  { border: "border-t-accent", pill: "border-accent text-accent hover:bg-accent hover:text-paper" },
  { border: "border-t-cobalt", pill: "border-cobalt text-cobalt hover:bg-cobalt hover:text-paper" },
  { border: "border-t-void", pill: "border-void text-void hover:bg-void hover:text-paper" },
];

// `featured` gives the blog index larger, punchier titles; related-post
// cards on article pages keep the smaller default.
export function PostCard({ post, index, featured = false }: { post: PostSummary; index: number; featured?: boolean }) {
  const primaryTag = getPrimaryTag(post.tags);
  const accent = ACCENT[index % ACCENT.length];
  const tagAccent = ACCENT[accentIndexForTag(primaryTag?.slug) % ACCENT.length];

  // Each card spans five rows of its parent grid (tag, title, byline,
  // excerpt, read more) and shares them via subgrid, so bylines and Read more
  // links line up across a row whatever the title and excerpt lengths. The
  // parent grid needs `md:grid-cols-3` (or similar); the card sets its own
  // row gap, and the parent must have no row gap of its own (a parent gap-y
  // would be split into the shared rows); the card's mb-14 spaces rows of cards.
  return (
    <div className={`row-span-5 mb-14 grid grid-rows-subgrid gap-y-0 border-t-4 pt-6 ${accent.border}`}>
      <div>
        {primaryTag && (
          <Link
            href={`/blog?tag=${primaryTag.slug}`}
            className={`mb-4 inline-block border-[1.5px] px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wide transition-colors ${tagAccent.pill}`}
          >
            {primaryTag.name}
          </Link>
        )}
      </div>
      <h2
        className={`mb-3 font-display font-semibold ${
          featured
            ? "text-[1.45rem] leading-[1.2] tracking-tight sm:text-[1.6rem]"
            : "text-[1.15rem] leading-snug"
        }`}
      >
        <Link href={`/blog/${post.slug}`} className="hover:text-cobalt">
          {post.title}
        </Link>
      </h2>
      <div className="mb-4 font-mono text-[0.76rem] text-muted">
        <AuthorByline author={post.author} /> · {formatPostDate(post.date)}
      </div>
      <p className="mb-4 font-manrope text-[0.95rem] leading-relaxed text-muted">{post.excerpt}</p>
      <div>
        <ReadMore slug={post.slug} title={post.title} />
      </div>
    </div>
  );
}
