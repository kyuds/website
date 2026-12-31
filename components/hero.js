import { preload } from "react-dom";
import { NARROW, WIDE } from "./hero-paths";
import photo from "./photo/daniel.webp";
import photo480 from "./photo/daniel-480.avif";
import photo640 from "./photo/daniel-640.avif";
import photo828 from "./photo/daniel-828.avif";
import photo1080 from "./photo/daniel-1080.avif";
import photo1260 from "./photo/daniel-1260.avif";

// The sizes are made ahead of time rather than by next/image, whose resizing on
// request made first visits wait. Imported files are also cached for a year.
// daniel.webp is the original, and the fallback for browsers without AVIF.
const SRC_SET = [photo480, photo640, photo828, photo1080, photo1260]
  .map(({ src, width }) => `${src} ${width}w`)
  .join(", ");
const SIZES = "(min-width: 768px) min(34vw, 630px), 80vw";

// Plain hairlines that carry the drawing past both edges of any screen.
const ENDS = "M-20000 804.9H-690V808.1H-20000ZM1690 804.9H20000V808.1H1690Z";

// The drawing spans x -2000 to 3050 while the photo covers 0 to 1050, so relative
// to the photo it is 5050/1050 as wide and starts 2000/1050 to its left.
function Line({ path, className }) {
  return (
    <svg
      viewBox="-2000 250 5050 900"
      aria-hidden="true"
      fill="currentColor"
      className={`pointer-events-none absolute overflow-visible top-0 left-[-190.476%] w-[480.952%] max-w-none ${className}`}
    >
      <path fillRule="evenodd" d={path} />
      <path d={ENDS} />
    </svg>
  );
}

export default function Hero() {
  // Start the download from the top of the page, before the browser reaches it.
  preload(photo1260.src, {
    as: "image",
    type: "image/avif",
    imageSrcSet: SRC_SET,
    imageSizes: SIZES,
    fetchPriority: "high",
  });

  return (
    <div className="relative ml-[calc(var(--u)*13)] w-[calc(var(--u)*80)] md:ml-[calc(var(--u)*37)] md:w-[calc(var(--u)*42)]">
      <picture>
        <source type="image/avif" srcSet={SRC_SET} sizes={SIZES} />
        <img
          src={photo.src}
          alt="Daniel Shin at a restaurant table, in round glasses and a dark shirt, reaching for a bottle"
          width={photo.width}
          height={photo.height}
          fetchPriority="high"
          className="h-auto w-full"
        />
      </picture>
      <Line path={WIDE} className="hidden md:block" />
      <Line path={NARROW} className="md:hidden" />
    </div>
  );
}
