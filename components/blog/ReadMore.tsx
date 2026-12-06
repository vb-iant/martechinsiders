// "Read more →" link for post panels and cards, so a post can be opened from
// the bottom of its card as well as its title. The post title is added for
// screen readers, since a page can carry several identical "Read more" links.

import Link from "next/link";

export function ReadMore({ slug, title, className = "" }: { slug: string; title: string; className?: string }) {
  return (
    <Link
      href={`/blog/${slug}`}
      className={`inline-block font-mono text-[0.78rem] tracking-wide text-cobalt hover:underline ${className}`}
    >
      Read more<span className="sr-only">: {title}</span> →
    </Link>
  );
}
