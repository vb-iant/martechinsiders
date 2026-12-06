// About page "Insider views" panel: two columns, one per author, each with
// that author's latest posts and a link to their author archive. Framed by
// the perspective each brings (the analyst's view, the marketer's view)
// rather than "Latest from …", so the reader sees why they'd read each one.
// Server component: reads content/blog at build time, like LatestInsights.

import Link from "next/link";
import { getAuthorBySlug, getPostsByAuthor } from "@/lib/blog/local-authors";
import { AuthorAvatar } from "@/components/blog/AuthorAvatar";
import { formatPostDate } from "@/lib/blog/format-date";
import { ReadMore } from "@/components/blog/ReadMore";

type Column = { slug: string; label: string; standfirst: string; border: string };

const COLUMNS: Column[] = [
  {
    slug: "john-field",
    label: "The analyst’s view",
    standfirst: "How the analysts see the market, and how to brief them, from a former Gartner analyst.",
    border: "border-t-cobalt",
  },
  {
    slug: "ian-truscott",
    label: "The marketer’s view",
    standfirst: "What buyers should ask and how vendors should answer, from a 4x CMO.",
    border: "border-t-accent",
  },
];

export function InsiderViews({ perAuthor = 1 }: { perAuthor?: number }) {
  const columns = COLUMNS.map((c) => ({
    ...c,
    author: getAuthorBySlug(c.slug),
    posts: getPostsByAuthor(c.slug).slice(0, perAuthor),
  })).filter((c) => c.author && c.posts.length > 0);

  if (columns.length === 0) return null;

  return (
    <section className="border-t border-hairline">
      <div className="mx-auto max-w-[1180px] px-8 py-24">
        <span className="mb-5 inline-block font-mono text-[0.82rem] tracking-wide text-accent">
          [ insider views ]
        </span>
        <h2 className="font-display text-[1.8rem] font-semibold sm:text-[2.1rem]">Two sides of the table</h2>
        {/* Each column spans six rows shared via subgrid (header, standfirst,
            title, excerpt, read more, archive link) so the two columns line up
            whatever the title and excerpt lengths. */}
        <div className="mt-12 grid grid-cols-1 gap-x-16 md:grid-cols-2">
          {columns.map((c) => {
            const post = c.posts[0];
            return (
              <div key={c.slug} className={`row-span-6 mb-14 grid grid-rows-subgrid gap-y-0 border-t-4 last:mb-0 md:mb-0 pt-6 ${c.border}`}>
                <div className="mb-4 flex items-center gap-4">
                  <AuthorAvatar author={c.author} size={56} />
                  <div>
                    <h3 className="font-display text-[1.3rem] font-semibold leading-tight">{c.label}</h3>
                    <span className="font-mono text-[0.78rem] tracking-wide text-muted">
                      {c.author!.name} · {c.author!.role}
                    </span>
                  </div>
                </div>
                <p className="mb-6 text-[1.02rem] text-muted">{c.standfirst}</p>
                <div className="border-t border-hairline pt-6">
                  <span className="mb-1.5 block font-mono text-[0.74rem] tracking-wide text-muted">
                    {formatPostDate(post.date)}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-display text-[1.12rem] font-semibold leading-snug hover:text-cobalt"
                  >
                    {post.title}
                  </Link>
                </div>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-muted">{post.excerpt}</p>
                <div className="border-b border-hairline pb-6 pt-4">
                  <ReadMore slug={post.slug} title={post.title} />
                </div>
                <div>
                  <Link
                    href={`/blog/author/${c.slug}`}
                    className="mt-6 inline-block font-mono text-[0.8rem] tracking-wide text-cobalt hover:underline"
                  >
                    More from {c.author!.name.split(" ")[0]} →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
