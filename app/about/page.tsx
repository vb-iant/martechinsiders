import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LetsTalk } from "@/components/LetsTalk";
import { OurInsiders, InsiderCircle } from "@/components/Insiders";
import { InsiderViews } from "@/components/blog/InsiderViews";

// Hidden pending approval: not linked from the header, footer or homepage,
// and kept out of search results. To launch, remove `robots` below, add a
// header/footer link, and drop the team and circle panels from app/page.tsx.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "About us | Martech Insiders",
    description:
      "Meet the Martech Insiders: a former Gartner analyst, a 4x CMO and a martech sales leader who have been the analyst, the vendor and the buyer.",
    path: "/about",
    image: "/about/opengraph-image",
  }),
  robots: { index: false, follow: false },
};

const TAG = "font-mono text-[0.82rem] tracking-wide text-accent inline-block mb-5";
const BUTTON =
  "inline-block bg-void px-[26px] py-4 font-mono text-[0.88rem] tracking-wide text-paper transition-colors hover:bg-accent";

function Eyebrow({ children, invisible = false }: { children: string; invisible?: boolean }) {
  return <span className={`${TAG}${invisible ? " invisible" : ""}`}>{children}</span>;
}

export default function AboutPage() {
  return (
    <div className="font-manrope bg-paper text-void text-lg leading-[1.7]">
      <SiteHeader />

      {/* HERO */}
      <section className="mx-auto grid max-w-[1180px] grid-cols-1 gap-16 px-8 pb-24 pt-16 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <Eyebrow>[ about us ]</Eyebrow>
          <h1 className="font-display text-[2.3rem] font-semibold leading-[1.16] tracking-tight sm:text-[2.8rem] lg:text-[3.4rem]">
            Meet the Insiders
          </h1>
        </div>
        <div>
          <Eyebrow invisible>[ about us ]</Eyebrow>
          <p className="mb-5 text-[1.15rem] text-muted">
            We&rsquo;re not career consultants, or analysts who&rsquo;ve never sat in your seat. Between us,
            we&rsquo;ve worked on every side of the marketing technology industry.
          </p>
          <p className="mb-5 text-[1.15rem] text-muted">
            As analysts and consultants, we&rsquo;ve advised large corporations on their martech choices.
            Inside the vendors, we&rsquo;ve driven sales, marketing and product strategy for some of the
            best-known names in the category. And as marketing leaders, we&rsquo;ve been the buyer.
          </p>
          <p className="text-[1.15rem] text-muted">
            That&rsquo;s why we call ourselves insiders, and it&rsquo;s why buyers and vendors trust us to
            help them make better decisions.
          </p>
        </div>
      </section>

      {/* THE TEAM */}
      <OurInsiders />

      {/* INSIDER VIEWS — latest posts from John and Ian */}
      <InsiderViews />

      {/* SERVICES CTA */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-[1180px] px-8 py-24">
          <div className="grid grid-cols-1 items-center gap-8 border-[1.5px] border-accent p-8 sm:p-10 md:grid-cols-[1fr_auto] md:gap-12">
            <div>
              <Eyebrow>[ services ]</Eyebrow>
              <h2 className="mb-3 font-display text-[1.5rem] font-semibold leading-snug">
                Put that experience to work
              </h2>
              <p className="max-w-[62ch] text-[1.03rem] text-muted">
                Market research, advice for the organizations buying marketing technology, and advice for
                the vendors selling it. See how we can help you.
              </p>
            </div>
            <a href="/services" className={`${BUTTON} justify-self-start whitespace-nowrap`}>
              Explore our services →
            </a>
          </div>
        </div>
      </section>

      {/* INSIDER CIRCLE — advisors & partners */}
      <InsiderCircle extended />

      {/* CONTACT */}
      <LetsTalk
        heading="Get an Insider on your side"
        intro="Whether you’re choosing martech or selling it, we’ve sat in your seat. Tell us what you’re facing and we’ll give you a candid view."
        prompt="Talk to an Insider."
      />

      <SiteFooter />
    </div>
  );
}
