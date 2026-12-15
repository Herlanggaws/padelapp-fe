import Image from "next/image";
import StoreButtons from "@/components/StoreButtons";

export default function HeroSection() {
  return (
    <section className="bg-[#0E0F0C] text-[#F9F9FF]">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-2 md:gap-12 md:px-8 md:pb-24 md:pt-16">
        <div className="flex flex-col items-start gap-6">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9FE870]">
            Padel &amp; tennis session organizer
          </p>
          <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Run your padel or tennis session from one phone.
          </h1>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-[#A1A1AA] md:text-lg">
            Generate rounds, enter scores court by court, put the live
            scoreboard on the TV, and share the results before everyone leaves
            the court.
          </p>
          <StoreButtons />
          <p className="text-pretty text-sm text-[#A1A1AA]">
            Already used by 100+ players. Free on iOS and Android.
          </p>
        </div>

        <Image
          src="/images/landing/hero-player.jpg"
          alt="Player on a lime green court holding up a ball toward the camera, with the RallyRank logo in the corner"
          width={899}
          height={1001}
          priority
          sizes="(min-width: 1152px) 560px, (min-width: 768px) 46vw, 100vw"
          className="h-auto w-full rounded-3xl object-cover outline outline-1 -outline-offset-1 outline-white/10"
        />
      </div>
    </section>
  );
}
