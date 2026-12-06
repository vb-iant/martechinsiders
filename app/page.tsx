import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LetsTalk } from "@/components/LetsTalk";
import { LatestInsights } from "@/components/blog/LatestInsights";
import { OurInsiders, InsiderCircle } from "@/components/Insiders";

const TAG = "font-mono text-[0.82rem] tracking-wide text-accent inline-block mb-5";

function Eyebrow({ children, invisible = false }: { children: string; invisible?: boolean }) {
  return <span className={`${TAG}${invisible ? " invisible" : ""}`}>{children}</span>;
}

const services = [
  {
    title: "Market research",
    paragraphs: [
      "We have a passion for and curiosity about marketing technology, and the problems it solves — especially today, with AI in the mix.",
      "Our industry research explores the challenges facing customer experience leaders and marketers, and how the right technology can genuinely help.",
    ],
  },
  {
    title: "Client Services",
    paragraphs: [
      "Multiple CMO surveys tell us technology can swallow up 20–30% of a marketing budget — a fixed cost that eats into campaigns, events, and paid ads.",
      "Getting that spend right, and proving its return, is critical — and that's exactly where we help.",
    ],
  },
  {
    title: "Vendor advisory",
    paragraphs: [
      "We help innovative vendors understand buyer needs and the wider category, and sharpen how they tell their differentiated story.",
      "That's how they build real trust in the market — something features and functions can't do alone.",
    ],
  },
];

export default function Home() {
  return (
    <div className="font-manrope bg-paper text-void text-lg leading-[1.7]">
      <SiteHeader />

      {/* HERO */}
      <section className="mx-auto grid max-w-[1180px] grid-cols-1 gap-16 px-8 pb-24 pt-16 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <Eyebrow>[ briefing ]</Eyebrow>
          <h1 className="font-display text-[2.3rem] font-semibold leading-[1.16] tracking-tight sm:text-[2.8rem] lg:text-[3.4rem]">
            Because we&rsquo;ve been there, we are the Martech Insiders
          </h1>
        </div>
        <div>
          <Eyebrow invisible>[ briefing ]</Eyebrow>
          <p className="mb-5 text-[1.15rem] text-muted">
            Not career consultants or analysts who haven&rsquo;t sat in your seat — we are insiders from the
            marketing technology industry.
          </p>
          <p className="mb-5 text-[1.15rem] text-muted">
            We&rsquo;ve advised large corporations on their marketing technology choices as analysts and
            consultants. We&rsquo;ve been on the inside, helping drive sales, marketing, and product strategy
            for some of the best-known marketing technology vendors, and we&rsquo;ve been on the buyer side as
            marketing leaders.
          </p>
          <p className="mb-8 text-[1.15rem] text-muted">
            The combination creates a specialist consultancy that helps buyers and vendors make better
            decisions.
          </p>
          <a
            href="/contact"
            className="inline-block bg-void px-[26px] py-4 font-mono text-[0.88rem] tracking-wide text-paper transition-colors hover:bg-accent"
          >
            Get in touch
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-[1180px] px-8 py-24">
          <Eyebrow>[ services ]</Eyebrow>
          <h2 className="font-display text-[1.8rem] font-semibold sm:text-[2.1rem]">How We Help</h2>
          <div className="mt-12 grid grid-cols-1 gap-9 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="border-t-[3px] border-accent pt-6">
                <h3 className="font-display text-[1.25rem] font-semibold mb-4">{s.title}</h3>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="mb-3.5 text-[1.03rem] text-muted last:mb-0">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <a
            href="/services"
            className="mt-11 inline-block bg-void px-[26px] py-4 font-mono text-[0.88rem] tracking-wide text-paper transition-colors hover:bg-accent"
          >
            Read more
          </a>
        </div>
      </section>

      {/* INSIDER INSIGHTS — latest blog posts */}
      <LatestInsights />

      {/* ABOUT US / TEAM */}
      <OurInsiders />

      {/* INSIDER CIRCLE — advisors & partners */}
      <InsiderCircle />

      {/* CONTACT */}
      <LetsTalk />

      {/* FOOTER */}
      <SiteFooter />
    </div>
  );
}
