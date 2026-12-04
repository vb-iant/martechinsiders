import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LetsTalk } from "@/components/LetsTalk";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Services | Martech Insiders",
    description:
      "Market research, client services for martech buyers, and vendor advisory, from a team that has been the analyst, the vendor, and the buyer.",
    path: "/services",
    image: "/services/opengraph-image",
  }),
  // Hidden until approved: unlinked from nav and kept out of search results.
  // Remove this when the page is signed off and linked from the header.
  robots: { index: false, follow: false },
};

const TAG = "font-mono text-[0.82rem] tracking-wide text-accent inline-block mb-5";
const BUTTON =
  "inline-block bg-void px-[26px] py-4 font-mono text-[0.88rem] tracking-wide text-paper transition-colors hover:bg-accent";

function Eyebrow({ children, invisible = false }: { children: string; invisible?: boolean }) {
  return <span className={`${TAG}${invisible ? " invisible" : ""}`}>{children}</span>;
}

type ListItem = { label?: string; text: string };
type Service = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string[];
  listTitle: string;
  list: ListItem[];
  outro: string;
  cta: { href: string; label: string };
  callout?: { tag: string; title: string; text: string; cta: { href: string; label: string } };
};

const services: Service[] = [
  {
    id: "market-research",
    eyebrow: "[ for buyers & vendors ]",
    title: "Market research",
    intro: [
      "We have a passion for and curiosity about marketing technology, and the problems it solves.",
      "Our research looks at the challenges customer experience leaders and marketers face, and where technology, including AI, can help. It draws on what we hear from buyers and vendors every week, and on our own years in both seats.",
    ],
    listTitle: "Our research covers",
    list: [
      { text: "Martech strategy" },
      { text: "Vendor selection" },
      { text: "Customer experience" },
      { text: "AI" },
    ],
    outro:
      "You’ll find it in our Insider Insights. Vendors can also commission research of their own, from a short Insider Quick Take to a full research paper.",
    cta: { href: "/blog", label: "Read our insights →" },
  },
  {
    id: "client-services",
    eyebrow: "[ for buyers ]",
    title: "Client services",
    intro: [
      "Multiple CMO surveys tell us technology can swallow up 20–30% of a marketing budget. It’s a fixed cost that competes with campaigns, events, and paid media, so getting it right and proving its return matters.",
      "We help marketing and digital leaders make those decisions with confidence. Because we’ve worked inside the vendors, we know how they sell, and what to ask before you sign.",
    ],
    listTitle: "How we help",
    list: [
      { text: "Stack and spend audits" },
      { text: "Vendor selection, from RFP to demo to shortlist" },
      { text: "Commercial and contract review" },
      { text: "Adoption and ROI reviews" },
      { text: "AI readiness" },
    ],
    outro:
      "Client work is scoped as projects, with clear deliverables and a fixed fee. Start with a complimentary stack review: a short call where we give you our candid view of your stack, your spend, and where the risks are.",
    cta: { href: "/contact", label: "Book a stack review →" },
  },
  {
    id: "vendor-advisory",
    eyebrow: "[ for vendors ]",
    title: "Vendor advisory",
    intro: [
      "We help innovative vendors understand buyer needs and the wider category, and sharpen how they tell their differentiated story. That’s how they build trust in the market, something features and functions can’t do alone.",
      "We’ve worked in product, marketing, and sales at martech vendors, and we’ve sat across the table as analysts and buyers.",
    ],
    listTitle: "How we help",
    list: [
      {
        label: "Advisory",
        text: "workshops, inquiry calls, and reviews of your analyst briefings, demos, and pricing",
      },
      {
        label: "Market intelligence",
        text: "category reports, competitive analysis, and win/loss reviews",
      },
      {
        label: "Research and content",
        text: "research papers, briefs, case studies, and expert speakers for your events",
      },
      {
        label: "Bespoke support",
        text: "product launches, partner programs, and analyst evaluations",
      },
    ],
    outro:
      "Vendor engagements run on Insider Credits, so you can spend on what you need from quarter to quarter.",
    cta: { href: "/contact", label: "Let’s get started →" },
    callout: {
      tag: "[ free for vendors ]",
      title: "Book a free quarterly briefing",
      text: "We\u2019re always happy to hear from vendors. Your briefings keep our research and our advice to buyers current, so if you\u2019re relevant to our coverage, we offer a free briefing every quarter.",
      cta: { href: "/contact", label: "Book your briefing \u2192" },
    },
  },
];

export default function ServicesPage() {
  return (
    <div className="font-manrope bg-paper text-void text-lg leading-[1.7]">
      <SiteHeader />

      {/* HERO */}
      <section className="mx-auto grid max-w-[1180px] grid-cols-1 gap-16 px-8 pb-24 pt-16 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <Eyebrow>[ services ]</Eyebrow>
          <h1 className="font-display text-[2.3rem] font-semibold leading-[1.16] tracking-tight sm:text-[2.8rem] lg:text-[3.4rem]">
            How we help
          </h1>
        </div>
        <div>
          <Eyebrow invisible>[ services ]</Eyebrow>
          <p className="mb-8 text-[1.15rem] text-muted">
            We&rsquo;ve been the analyst, the vendor, and the buyer. That experience shapes each of our three
            services: research into the market, advice for the organizations buying marketing technology, and
            advice for the vendors selling it.
          </p>
          <ul className="border-t border-hairline">
            {services.map((s, i) => (
              <li key={s.id} className="border-b border-hairline">
                <a
                  href={`#${s.id}`}
                  className="flex items-baseline gap-4 py-3.5 font-display text-[1.1rem] font-semibold transition-colors hover:text-accent"
                >
                  <span className="font-mono text-[0.78rem] font-normal tracking-wide text-accent">
                    0{i + 1}
                  </span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      {services.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-hairline">
          <div className={`mx-auto grid max-w-[1180px] grid-cols-1 gap-12 px-8 pt-24 md:grid-cols-[1.1fr_0.9fr] md:gap-16 ${s.callout ? "pb-14" : "pb-24"}`}>
            <div>
              <Eyebrow>{s.eyebrow}</Eyebrow>
              <h2 className="mb-6 font-display text-[1.8rem] font-semibold sm:text-[2.1rem]">{s.title}</h2>
              {s.intro.map((p, i) => (
                <p key={i} className="mb-5 text-[1.08rem] text-muted">
                  {p}
                </p>
              ))}
            </div>

            <div className="md:pt-[3.1rem]">
              <div className="border-t-[3px] border-accent pt-6">
                <h3 className="mb-4 font-mono text-[0.82rem] uppercase tracking-wide text-void">
                  {s.listTitle}
                </h3>
                <ul>
                  {s.list.map((item) => (
                    <li
                      key={item.label ?? item.text}
                      className="flex gap-3 border-b border-hairline py-3 text-[1.03rem] last:border-b-0"
                    >
                      <span aria-hidden="true" className="font-mono text-accent">
                        /
                      </span>
                      <span>
                        {item.label ? (
                          <>
                            <strong className="font-semibold text-void">{item.label}:</strong>{" "}
                            <span className="text-muted">{item.text}</span>
                          </>
                        ) : (
                          <span className="text-void">{item.text}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mb-8 mt-8 text-[1.03rem] text-muted">{s.outro}</p>
              <a href={s.cta.href} className={BUTTON}>
                {s.cta.label}
              </a>
            </div>
          </div>
          {s.callout && (
            <div className="mx-auto max-w-[1180px] px-8 pb-24">
              <div className="grid grid-cols-1 items-center gap-8 border-[1.5px] border-accent p-8 sm:p-10 md:grid-cols-[1fr_auto] md:gap-12">
                <div>
                  <Eyebrow>{s.callout.tag}</Eyebrow>
                  <h3 className="mb-3 font-display text-[1.5rem] font-semibold leading-snug">
                    {s.callout.title}
                  </h3>
                  <p className="max-w-[62ch] text-[1.03rem] text-muted">{s.callout.text}</p>
                </div>
                <a href={s.callout.cta.href} className={`${BUTTON} justify-self-start whitespace-nowrap`}>
                  {s.callout.cta.label}
                </a>
              </div>
            </div>
          )}
        </section>
      ))}

      {/* CONTACT */}
      <LetsTalk heading="Not sure where to start?" />

      <SiteFooter />
    </div>
  );
}
