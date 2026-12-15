import PosterImage from "./PosterImage";
import {
  MATCH_RESULT_POSTER,
  MATCH_SETUP_POSTER,
  SESSION_STEPS,
} from "./landingContent";

const POSTER_SIZES = "(min-width: 1152px) 260px, (min-width: 768px) 22vw, 42vw";

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-16 bg-[#F9F9FF] text-[#18181B]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:py-24">
        <div>
          <h2
            id="how-it-works-heading"
            className="text-balance text-3xl font-black tracking-tight md:text-4xl"
          >
            How a session runs
          </h2>
          <ol className="mt-8 flex flex-col gap-6">
            {SESSION_STEPS.map((step, stepIndex) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#18181B] text-sm font-medium tabular-nums text-[#9FE870]"
                >
                  {stepIndex + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-pretty text-[#5F5E5E]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-4 md:max-w-none">
          <PosterImage poster={MATCH_SETUP_POSTER} sizes={POSTER_SIZES} />
          <PosterImage poster={MATCH_RESULT_POSTER} sizes={POSTER_SIZES} />
        </div>
      </div>
    </section>
  );
}
