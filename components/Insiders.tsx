// "Our Insiders" (core team) and "The Insider Circle" (advisors, partners
// and community) panels for the About page (/about, "Team" in the nav),
// plus MeetTheInsiders, the homepage summary strip that points to it.

const TAG = "font-mono text-[0.82rem] tracking-wide text-accent inline-block mb-5";

function Eyebrow({ children }: { children: string }) {
  return <span className={TAG}>{children}</span>;
}

export const team = [
  {
    initials: "AS",
    photo: "/team/alex-simonson.png",
    name: "Alex Simonson",
    badge: "SALES SAVANT",
    practice: ["Commercial Advisory", "Sales Leadership"],
    bio: "Experienced Martech sales leader, Alex leads our commercial operations and client engagements, providing our vendor clients with commercial clarity and sales leadership best practices.",
    quote:
      "\u201CA clear communicator, Alex has been extremely effective and has driven the sales and marketing team to a joined up well oiled machine.\u201D",
    cite: "\u2014 Matt Alridge, former CEO, Mango Solutions",
    linkedin: "https://www.linkedin.com/in/alex-simonson/",
  },
  {
    initials: "JF",
    photo: "/team/john-field.png",
    name: "John Field",
    badge: "MARTECH MAVEN",
    practice: ["Analyst Advisory", "Technology Selection"],
    bio: "Most recently a Gartner Senior Director Analyst, John is a true Martech Maven, with a two-decade career leading pre-sales, product marketing and product strategy for some of the best-known Martech vendors.",
    quote:
      "\u201CStarted at a point in our trajectory where we really needed someone to step in and contribute. And boy o' boy did you. I can't thank you enough for everything you've done for us.\u201D",
    cite: "\u2014 Justin Anovick, former Chief Product Officer, Optimizely",
    linkedin: "https://www.linkedin.com/in/martechmaven/",
  },
  {
    initials: "IT",
    photo: "/team/ian-truscott.png",
    name: "Ian Truscott",
    badge: "CANDID COUNSEL",
    practice: ["Marketing Strategy", "Content & Editorial"],
    bio: "From hands-on techie to 4x CMO, with agency and analyst stops along the way, Ian is a real Insider. He's faced the awkward questions from both sides: what buyers should ask, and how vendors should answer.",
    quote:
      "\u201CI recommend anyone looking for a voice of reason in the software technology world to seek Ian's input.\u201D",
    cite: "\u2014 Siobhan Fagan, Editor-in-Chief, Reworked",
    linkedin: "https://www.linkedin.com/in/iantruscott/",
  },
];

// The Insider Circle: advisors and partners outside the core team. Both kinds
// share one 96px-tall media slot so names and badges line up whatever the
// image shape — a square headshot sits like the team photos, a wide logo is
// contained within the slot, left-aligned.
export const circle = [
  {
    kind: "ADVISOR",
    name: "Jeff Clark",
    media: { type: "photo" as const, src: "/circle/jeff-clark.png" },
    bio: "Independent marketing consultant with extensive experience running high-tech marketing teams and a former Research Director at Forrester Research.",
    link: { href: "https://www.linkedin.com/in/jjclark08/", label: "Connect on LinkedIn →" },
  },
  {
    kind: "PARTNER",
    name: "Torrie Communications",
    media: { type: "logo" as const, src: "/circle/torrie-communications.svg" },
    bio: "Led by experienced AR (Analyst Relations) expert, Beth Torrie, Torrie Communications helps organizations incrementally improve each interaction and meet or exceed their overall goals with industry analysts.",
    link: { href: "https://www.torriecommunications.com", label: "Visit torriecommunications.com →" },
  },
  {
    kind: "COMMUNITY",
    name: "Rockstar CMO",
    media: { type: "logo" as const, src: "/circle/rockstar-cmo.webp" },
    bio: "Ian\u2019s B2B marketing podcast. Since 2020, its guests have shared their marketing street knowledge, and they\u2019re part of our extended community: CMOs, founders and marketing leaders who\u2019ve been there too.",
    link: { href: "https://rockstarcmo.com", label: "Listen at rockstarcmo.com →" },
  },
];

export function OurInsiders() {
  return (
    <section className="border-t border-hairline">
      <div className="mx-auto max-w-[1180px] px-8 py-24">
        <Eyebrow>[ meet the team ]</Eyebrow>
        <h2 className="font-display text-[1.8rem] font-semibold sm:text-[2.1rem]">Our Insiders</h2>
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
          {team.map((m) => (
            <div key={m.name}>
              <img
                src={m.photo}
                alt={m.name}
                width={96}
                height={96}
                className="mb-[22px] h-[96px] w-[96px] border-[1.5px] border-accent object-cover"
              />
              <h3 className="font-display text-[1.2rem] font-semibold">{m.name}</h3>
              <span className="my-[10px] inline-block border-[1.5px] border-cobalt px-3 py-[5px] font-mono text-[0.78rem] tracking-wide text-cobalt">
                {m.badge}
              </span>
              <p className="mb-3 font-mono text-[0.74rem] uppercase leading-[1.6] tracking-wide text-muted">
                {m.practice.map((area, i) => (
                  <span key={area}>
                    {i > 0 && <span className="mx-1.5 text-accent">/</span>}
                    {area}
                  </span>
                ))}
              </p>
              <p className="min-h-[150px] text-[1.02rem] text-muted">{m.bio}</p>
              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-[22px] inline-block font-mono text-[0.78rem] tracking-wide text-cobalt hover:underline"
              >
                Connect on LinkedIn →
              </a>
              <blockquote className="mb-2.5 border-l-2 border-hairline pl-4 text-[1.02rem] italic">
                {m.quote}
              </blockquote>
              <cite className="block pl-[18px] font-mono text-[0.8rem] not-italic text-muted">
                {m.cite}
              </cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InsiderCircle() {
  return (
    <section className="border-t border-hairline">
      <div className="mx-auto max-w-[1180px] px-8 py-24">
        <Eyebrow>[ advisors, partners &amp; community ]</Eyebrow>
        <h2 className="font-display text-[1.8rem] font-semibold sm:text-[2.1rem]">The Insider Circle</h2>
        <p className="mt-4 max-w-[640px] text-[1.05rem] text-muted">
          The advisors, partners and wider community we work alongside.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {circle.map((c) => (
            <div key={c.name} className="border-t-[3px] border-hairline pt-7">
              <div className="mb-[22px] flex h-[96px] items-center">
                {c.media.type === "photo" ? (
                  <img
                    src={c.media.src}
                    alt={c.name}
                    width={96}
                    height={96}
                    className="h-[96px] w-[96px] border-[1.5px] border-accent object-cover"
                  />
                ) : (
                  <img
                    src={c.media.src}
                    alt={`${c.name} logo`}
                    className="h-auto max-h-[60px] w-auto max-w-full object-contain object-left"
                  />
                )}
              </div>
              <h3 className="font-display text-[1.2rem] font-semibold">{c.name}</h3>
              <span className="my-[10px] inline-block border-[1.5px] border-cobalt px-3 py-[5px] font-mono text-[0.78rem] tracking-wide text-cobalt">
                {c.kind}
              </span>
              <p className="mb-4 text-[1.02rem] text-muted">{c.bio}</p>
              <a
                href={c.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-mono text-[0.78rem] tracking-wide text-cobalt hover:underline"
              >
                {c.link.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Homepage summary of the About page: short pitch and a "Meet the team"
// button on the left, the three team headshots (name + badge) on the right,
// each linking through to /about.
export function MeetTheInsiders() {
  return (
    <section className="border-t border-hairline">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-14 px-8 py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div>
          <Eyebrow>[ the team ]</Eyebrow>
          <h2 className="mb-5 font-display text-[1.8rem] font-semibold sm:text-[2.1rem]">Meet the Insiders</h2>
          <p className="max-w-[52ch] text-[1.1rem] text-muted">
            A former Gartner analyst, a 4x CMO and a martech sales leader. Between us, we&rsquo;ve been the
            analyst, the vendor and the buyer, and we&rsquo;re backed by a circle of advisors and partners.
          </p>
          <a
            href="/about"
            className="mt-9 inline-block bg-void px-[26px] py-4 font-mono text-[0.88rem] tracking-wide text-paper transition-colors hover:bg-accent"
          >
            Meet the team →
          </a>
        </div>
        <ul className="grid grid-cols-3 gap-4 sm:gap-8">
          {team.map((m) => (
            <li key={m.name}>
              <a href="/about" className="group block">
                <img
                  src={m.photo}
                  alt=""
                  width={160}
                  height={160}
                  className="mb-4 aspect-square w-full max-w-[160px] border-[1.5px] border-accent object-cover"
                />
                <span className="block font-display text-[0.98rem] font-semibold leading-tight group-hover:text-cobalt sm:text-[1.1rem]">
                  {m.name}
                </span>
                <span className="mt-1.5 block font-mono text-[0.64rem] tracking-wide text-cobalt sm:text-[0.74rem]">
                  {m.badge}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
