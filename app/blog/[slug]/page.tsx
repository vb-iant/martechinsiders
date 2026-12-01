// Blog post detail. Statically generated via generateStaticParams,
// reading content/blog off the local filesystem — no GitHub API call, no
// GITHUB_TOKEN dependency. Ported from mediasurface's reference
// implementation (src/app/blog/[slug]/page.tsx) and restyled to MI's
// typography (Space Grotesk headings, Manrope body, accent/cobalt tokens).
//
// Hero is full-width (max-w-[1180px], matching the "More from the blog"
// section below it). The primary-tag pill sits above a 60/40 grid: title on
// the left, author block (64px avatar) + date/reading-time on the right,
// top-aligned with the title rather than the pill. (The AuthorBox at the
// foot of the post uses a larger 120px avatar.) A border-hairline rule closes the hero, echoing the same rule
// used above the related-posts section — the two full-width panels bookend
// the narrower (760px) reading column in between.
//
// A direct URL to a draft's slug 404s, same as a nonexistent slug.
// An author box (avatar, role, bio, LinkedIn) sits at the bottom of the
// article, above the tag list — components/blog/AuthorBox.tsx, ported
// from mediasurface's reference implementation (commit 515f970).
// Tag list and the primary-tag pill both link to /blog?tag=slug — there's
// no dedicated tag archive page (deliberately not built upstream either,
// see mediasurface's CLAUDE.md), so the filtered index is the "tag page."
// Related posts reuse the same PostCard grid as the index.
//
// remark-gfm enables GFM footnotes ([^1] refs + [^1]: definitions). The
// footnote definitions render as a section[data-footnotes] at the end of
// the body, styled in globals.css; its auto-generated "Footnotes" h2
// (id="footnote-label") is swapped for the site's mono "[ sources ]" label.

import type { Metadata } from "next";
import { formatPostDate } from "@/lib/blog/format-date";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  getLocalPost,
  getLocalPublishedSlugs,
  getRelatedPosts,
} from "@/lib/blog/local-content";
import { getPrimaryTag, getResolvedTags } from "@/lib/blog/local-tags";
import { getAuthorBySlug } from "@/lib/blog/local-authors";
import { normalizeAuthors } from "@/lib/storage/schema";
import { AuthorAvatar } from "@/components/blog/AuthorAvatar";
import { AuthorBox } from "@/components/blog/AuthorBox";
import { PostCard } from "@/components/blog/PostCard";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export function generateStaticParams() {
  return getLocalPublishedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getLocalPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: `${post.seoTitle ?? post.title} | Martech Insiders`,
    description: post.seoDescription ?? post.excerpt,
    path: `/blog/${slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getLocalPost(slug);

  if (!post) notFound();

  const primaryTag = getPrimaryTag(post.tags);
  const allTags = getResolvedTags(post.tags);
  const related = getRelatedPosts(post, 3);

  const authorSlugs = normalizeAuthors(post.author);

  return (
    <div className="font-manrope bg-paper text-void">
      <SiteHeader />

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1180px] px-8 pb-16 pt-24">
          <p className="mb-10">
            <Link href="/blog" className="font-mono text-[0.8rem] tracking-wide text-muted hover:text-cobalt">
              &larr; BACK TO BLOG
            </Link>
          </p>

          {primaryTag && (
            <Link
              href={`/blog?tag=${primaryTag.slug}`}
              className="mb-5 inline-block border-[1.5px] border-accent px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wide text-accent transition-colors hover:bg-accent hover:text-paper"
            >
              {primaryTag.name}
            </Link>
          )}

          <div className="grid grid-cols-1 gap-12 md:grid-cols-[3fr_2fr] md:items-start">
            <div>
              <h1 className="font-display text-[2.3rem] font-semibold leading-[1.12] tracking-tight sm:text-[3rem]">
                {post.title}
              </h1>
            </div>

            <div className="flex flex-col gap-5 md:items-start">
              {authorSlugs.map((slug) => {
                const author = getAuthorBySlug(slug);
                return (
                  <div key={slug} className="flex items-center gap-4">
                    <AuthorAvatar author={author} size={64} />
                    <div className="font-mono text-[0.82rem] leading-snug text-muted">
                      {author ? (
                        <Link
                          href={`/blog/author/${author.slug}`}
                          className="block font-semibold text-cobalt hover:underline"
                        >
                          {author.name}
                        </Link>
                      ) : (
                        <span className="block font-semibold">{slug}</span>
                      )}
                      {author?.role && (
                        <span className="mt-1.5 inline-block border-[1.5px] border-cobalt px-2 py-[3px] text-[0.64rem] tracking-wide text-cobalt">
                          {author.role}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
              <div className="font-mono text-[0.78rem] text-muted">
                {formatPostDate(post.date)} · {post.readingTime}
              </div>
            </div>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-[760px] px-8 py-24 text-lg leading-[1.7]">
        <div className="text-[1.05rem] text-void">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ node: _node, ...props }) =>
                props.id === "footnote-label" ? (
                  <h2
                    id={props.id}
                    className="mb-4 font-mono text-[0.82rem] font-normal tracking-wide text-accent"
                  >
                    [ sources ]
                  </h2>
                ) : (
                  <h2 className="mb-5 mt-16 font-display text-[1.3rem] font-semibold" {...props} />
                ),
              em: (props) => <em className="text-void" {...props} />,
              hr: () => <hr className="my-10 border-hairline" />,
              // A paragraph holding only an image renders as a figure; the
              // image's markdown title ("…" after the URL) becomes a small
              // figcaption, e.g. a chart's source credit.
              p: ({ node, ...props }) => {
                const kids = node?.children.filter(
                  (c) => !(c.type === "text" && !c.value.trim()),
                );
                const only = kids?.length === 1 ? kids[0] : undefined;
                if (only?.type === "element" && only.tagName === "img") {
                  const { src, alt, title } = only.properties as {
                    src?: string;
                    alt?: string;
                    title?: string;
                  };
                  return (
                    <figure className="my-10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={alt ?? ""} className="h-auto w-full" />
                      {title && (
                        <figcaption className="mt-3 font-mono text-[0.72rem] leading-snug tracking-wide text-muted">
                          {title}
                        </figcaption>
                      )}
                    </figure>
                  );
                }
                return <p className="my-4 leading-[1.75] text-muted" {...props} />;
              },
              a: (props) => <a className="text-cobalt hover:underline" {...props} />,
              ul: (props) => (
                <ul className="my-4 list-disc space-y-2 pl-6 leading-[1.75] text-muted marker:text-accent" {...props} />
              ),
              ol: (props) => (
                <ol className="my-4 list-decimal space-y-2 pl-6 leading-[1.75] text-muted marker:text-accent" {...props} />
              ),
            }}
          >
            {post.body}
          </ReactMarkdown>
        </div>

        <hr className="my-11 border-hairline" />
        <AuthorBox author={post.author} />

        {allTags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2.5">
            {allTags.map((tag) => (
              <Link
                key={tag.id}
                href={`/blog?tag=${tag.slug}`}
                className="border-[1.5px] border-hairline px-3 py-1.5 font-mono text-[0.72rem] tracking-wide text-muted hover:border-void hover:text-void"
              >
                {tag.name.toUpperCase()}
              </Link>
            ))}
          </div>
        )}
      </article>

      {related.length > 0 && (
        <section className="border-t border-hairline">
          <div className="mx-auto max-w-[1180px] px-8 py-24">
            <span className="mb-5 inline-block font-mono text-[0.82rem] tracking-wide text-accent">
              [ related reading ]
            </span>
            <h2 className="mb-14 font-display text-[1.8rem] font-semibold sm:text-[2.1rem]">
              More from the blog
            </h2>
            <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-3">
              {related.map((p, i) => (
                <PostCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}
