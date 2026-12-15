import { PLAYER_BENEFITS } from "./landingContent";

export default function PlayersSection() {
  return (
    <section
      aria-labelledby="players-heading"
      className="bg-[#F9F9FF] text-[#18181B]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2
          id="players-heading"
          className="text-balance text-3xl font-black tracking-tight md:text-4xl"
        >
          For players, not just organizers
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-16">
          {PLAYER_BENEFITS.map((benefit) => (
            <div key={benefit.title} className="max-w-md">
              <h3 className="text-lg font-semibold">{benefit.title}</h3>
              <p className="mt-2 text-pretty text-[#5F5E5E]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
