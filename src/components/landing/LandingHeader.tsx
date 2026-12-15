import Link from "next/link";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9FE870]";

export default function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 bg-[#0E0F0C]">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:px-8">
        <span className="text-xl font-black text-[#F9F9FF] md:text-2xl">
          RallyRank
        </span>

        <nav aria-label="Primary" className="flex items-center gap-5">
          <Link
            href="/login"
            className={`whitespace-nowrap rounded-md px-2 py-2 text-sm text-[#F9F9FF] hover:text-[#9FE870] ${FOCUS_RING}`}
          >
            Log in
          </Link>
          <a
            href="#download"
            className={`hidden whitespace-nowrap rounded-full bg-[#9FE870] px-4 py-2 text-sm sm:inline-flex font-medium text-[#0E0F0C] transition-transform hover:bg-[#B3F08A] active:scale-[0.96] ${FOCUS_RING}`}
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
