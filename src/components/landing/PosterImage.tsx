import Image from "next/image";
import type { PosterImageProps } from "@/types/landing";

export default function PosterImage({ poster, sizes }: PosterImageProps) {
  return (
    <Image
      src={poster.src}
      alt={poster.alt}
      width={720}
      height={1560}
      sizes={sizes}
      className="h-auto w-full rounded-2xl outline outline-1 -outline-offset-1 outline-black/10"
    />
  );
}
