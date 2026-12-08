import { MiLogo } from "@/components/MiLogo";

const NAV = [
  { href: "/services", label: "SERVICES" },
  { href: "/about", label: "TEAM" },
  { href: "/blog", label: "INSIGHTS" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-hairline bg-paper/90 backdrop-blur-xs">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-2 px-4 py-[22px] sm:px-8">
        {/* Phones get the square MI mark: the wordmark plus four nav items
            doesn't fit under 640px. */}
        <a href="/" aria-label="Martech Insiders home" className="shrink-0 sm:hidden">
          <MiLogo className="h-9 w-9" />
        </a>
        <a href="/" className="hidden whitespace-nowrap font-display text-[1.1rem] font-bold sm:inline">
          Martech Insiders<span className="text-accent">™</span>
          <span aria-hidden="true" className="cursor-blink ml-1 text-accent font-medium">
            |
          </span>
        </a>
        <nav className="flex items-center gap-2 min-[360px]:gap-3 sm:gap-7">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-mono text-[0.64rem] tracking-wide transition-colors hover:text-accent min-[360px]:text-[0.7rem] sm:text-[0.8rem]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/contact"
          className="whitespace-nowrap border-[1.5px] border-void px-2 py-[9px] font-mono text-[0.64rem] min-[360px]:px-2.5 min-[360px]:text-[0.7rem] tracking-wide sm:px-[18px] sm:py-[11px] sm:text-[0.8rem] transition-colors hover:border-accent hover:bg-accent hover:text-paper"
        >
            GET IN TOUCH
          </a>
        </nav>
      </div>
    </header>
  );
}
