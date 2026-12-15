import StoreButtons from "@/components/StoreButtons";
import PosterImage from "./PosterImage";
import { SIGN_IN_POSTER } from "./landingContent";

export default function DownloadSection() {
  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="scroll-mt-16 bg-[#0E0F0C] text-[#F9F9FF]"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <div className="flex flex-col items-start gap-6">
          <h2
            id="download-heading"
            className="text-balance text-3xl font-black tracking-tight md:text-5xl"
          >
            Get RallyRank
          </h2>
          <p className="text-pretty text-base text-[#A1A1AA] md:text-lg">
            Free on the App Store and Google Play.
          </p>
          <StoreButtons />
        </div>

        <div className="hidden w-full max-w-[280px] justify-self-end md:block">
          <PosterImage poster={SIGN_IN_POSTER} sizes="280px" />
        </div>
      </div>
    </section>
  );
}
