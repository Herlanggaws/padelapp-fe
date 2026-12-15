import Link from "next/link";
import { FOOTER_LINKS } from "./landingContent";

const LINK_CLASSES =
  "rounded-sm text-xs uppercase tracking-[0.1em] text-[#A1A1AA] hover:text-[#F9F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9FE870]";

export default function LandingFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0E0F0C]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="flex flex-col gap-1">
          <span className="text-lg font-black text-[#F9F9FF]">RallyRank</span>
          <span className="text-xs tabular-nums text-[#A1A1AA]">
            © {new Date().getFullYear()} RallyRank
          </span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          {FOOTER_LINKS.map((link) =>
            link.isExternal ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASSES}
              >
                {link.label}
              </a>
            ) : (
              <Link key={link.label} href={link.href} className={LINK_CLASSES}>
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
