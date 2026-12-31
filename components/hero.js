import Image from "next/image";
import { NARROW, WIDE } from "./hero-paths";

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
  return (
    <div className="relative ml-[calc(var(--u)*13)] w-[calc(var(--u)*80)] md:ml-[calc(var(--u)*37)] md:w-[calc(var(--u)*42)]">
      <Image
        src="/daniel.webp"
        alt="Daniel Shin at a restaurant table, in round glasses and a dark shirt, reaching for a bottle"
        width={1260}
        height={1080}
        sizes="(min-width: 768px) 34vw, 80vw"
        priority
        className="h-auto w-full"
      />
      <Line path={WIDE} className="hidden md:block" />
      <Line path={NARROW} className="md:hidden" />
    </div>
  );
}
