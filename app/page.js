import Link from "next/link";
import Hero from "@/components/hero";

const BIO =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const SOCIALS = [
  {
    name: "X",
    href: "https://x.com/kyud_s",
    icon: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/kyuds",
    icon: "M2.5 8.6h4.2V22H2.5V8.6ZM4.6 2a2.45 2.45 0 1 1 0 4.9 2.45 2.45 0 0 1 0-4.9ZM9.4 8.6h4v1.85h.06c.56-1.05 1.93-2.16 3.97-2.16 4.24 0 5.02 2.8 5.02 6.42V22h-4.18v-6.46c0-1.54-.03-3.52-2.15-3.52-2.15 0-2.48 1.68-2.48 3.41V22H9.4V8.6Z",
  },
];

export default function Home() {
  return (
    // overflow-clip, not hidden: the line art runs past both edges and must not be scrollable
    <main className="intro flex min-h-dvh flex-col justify-center overflow-clip">
      <div className="mx-auto w-[calc(var(--u)*100)]">
        <Hero />
      </div>
      <div className="mx-auto mt-7 grid w-full gap-4 px-6 md:mt-[calc(var(--u)*4)] md:w-[calc(var(--u)*100)] md:grid-cols-[1fr_calc(var(--u)*43)] md:items-end md:gap-[calc(var(--u)*3)] md:pr-[calc(var(--u)*6)] md:pl-[calc(var(--u)*9)]">
        <h1 className="text-[52px] leading-[0.95] font-normal tracking-[-0.03em] whitespace-nowrap italic md:text-[calc(var(--u)*8.4)]">
          Daniel Shin
        </h1>
        <div>
          <p className="text-[18px] leading-[1.4] text-pretty md:text-[clamp(16px,calc(var(--u)*1.5),21px)]">
            {BIO}
          </p>
          <nav className="mt-2 flex items-center gap-5">
            <Link href="/blog" className="text-[28px] leading-[44px] font-bold italic">
              Blog
            </Link>
            <Link href="/cv" className="text-[28px] leading-[44px] font-bold italic">
              CV
            </Link>
            <div className="-ml-[13px] flex">
              {SOCIALS.map(({ name, href, icon }) => (
                <a key={name} href={href} aria-label={name} className="grid size-11 place-items-center">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[18px]">
                    <path d={icon} />
                  </svg>
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </main>
  );
}
