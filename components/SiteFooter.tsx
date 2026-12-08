import { CookiePreferencesLink } from "@/components/CookiePreferencesLink";
import { MiLogo } from "@/components/MiLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#2a2d33] bg-void py-[72px] text-paper">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-16 px-8 md:grid-cols-[1.3fr_1fr]">
        <div className="flex items-start gap-6">
          <MiLogo className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />
          <div>
            <h3 className="mb-4 font-display text-[1.2rem] font-bold">Martech Insiders™</h3>
            <p className="max-w-[44ch] text-[1.02rem] text-[#b8bbc0]">
              Martech Insiders helps marketing technology buyers and vendors make better decisions through experienced,
              independent advice from practitioners who have spent decades inside the category.
            </p>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-display text-[1.05rem] font-bold">Get in touch</h3>
          <div className="mb-[26px] font-mono text-[0.9rem] [overflow-wrap:anywhere]">
            <div className="mb-[10px]">
              Email:{" "}
              <a href="mailto:hello@martechinsiders.com" className="text-accent">
                hello@martechinsiders.com
              </a>
            </div>
            <div>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/company/martechinsiders"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent"
              >
                linkedin.com/company/martechinsiders
              </a>
            </div>
            <div className="mt-[10px]">
              Say hello:{" "}
              <a href="/contact" className="text-accent">
                martechinsiders.com/contact
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-11 max-w-[1180px] border-t border-[#2a2d33] px-8 pt-[26px] text-center text-[0.82rem] leading-[1.8] text-[#8b8f96]">
        <p>
          Rockstar CMO Ltd trading as Martech Insiders™ | Company registration no: 11714688 | Martech
          Insiders is a{" "}
          <a
            href="https://trademarks.ipo.gov.uk/ipo-tmcase/page/Results/1/UK00003521957"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent"
          >
            registered UK trademark
          </a>
        </p>
        <p className="mt-4 flex justify-center gap-4">
          <a href="/faq" className="text-accent">
            FAQ
          </a>
          <a href="/privacy-policy" className="text-accent">
            Privacy policy
          </a>
          <CookiePreferencesLink />
          {/* Stand-in until there are enough pages to justify a footer nav. */}
          <a href="/blog" className="text-accent">
            Blog
          </a>
        </p>
      </div>
    </footer>
  );
}
