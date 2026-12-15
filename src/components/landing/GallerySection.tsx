import PosterImage from "./PosterImage";
import { GALLERY_POSTERS } from "./landingContent";

const POSTER_SIZES = "(min-width: 1152px) 352px, (min-width: 768px) 30vw, 260px";

const SCROLLER_CLASSES = [
  "snap-x snap-mandatory overflow-x-auto px-5 pb-4 scroll-pl-5",
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2F6C00]",
  "md:mx-auto md:grid md:max-w-6xl md:grid-cols-3 md:gap-8 md:overflow-visible md:px-8 md:pb-0",
].join(" ");

export default function GallerySection() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-white text-[#18181B]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
        <h2
          id="gallery-heading"
          className="text-balance text-3xl font-black tracking-tight md:text-4xl"
        >
          Inside the app
        </h2>
      </div>

      <div className="pb-16 pt-8 md:pb-24">
        <div
          role="region"
          aria-label="App screenshots"
          tabIndex={0}
          className={SCROLLER_CLASSES}
        >
          <ul className="flex w-max gap-4 md:contents">
            {GALLERY_POSTERS.map((poster) => (
              <li
                key={poster.src}
                className="w-[260px] shrink-0 snap-start md:w-auto"
              >
                <figure>
                  <PosterImage poster={poster} sizes={POSTER_SIZES} />
                  <figcaption className="mt-3 text-pretty text-sm text-[#5F5E5E]">
                    {poster.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
