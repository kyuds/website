import Link from "next/link";

// Shared frame for every page except the intro: name on top, big italic title, and
// the tapering rule below it.
export function Page({ title, children }) {
  return (
    <main className="min-h-dvh pt-6 pb-24">
      <div className="px-gutter">
        <Link href="/" className="text-[22px] leading-[44px] italic">
          Daniel Shin
        </Link>
      </div>
      <h1 className="mt-5 mb-9 px-gutter text-display leading-[0.95] font-normal tracking-[-0.03em] italic">
        {title}
      </h1>
      <Taper />
      {children}
    </main>
  );
}

// A rule that starts thick and thins to a hairline.
export function Taper() {
  return (
    <svg
      viewBox="0 0 1000 10"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="currentColor"
      className="block h-2 w-full"
    >
      <path d="M0 0C160 0 330 4.4 1000 4.5V5.5C330 5.6 160 10 0 10Z" />
    </svg>
  );
}

// Every section after the first has a hairline above it, as wide as the text (the whole
// screen on phones). Rows sit 20px apart; pass a `space-y-*` class as `spacing` to add to that.
export function Section({ heading, spacing, children }) {
  return (
    <section className="[section+&]:mt-20">
      <div
        aria-hidden="true"
        className="hidden h-px bg-current md:mx-gutter [section+section>&]:block"
      />
      <div className="grid gap-x-8 gap-y-2 px-gutter pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
        <h2 className="text-[clamp(28px,2.4vw,36px)] leading-[1.1] font-semibold lining-nums">
          {heading}
        </h2>
        <ol className={spacing}>{children}</ol>
      </div>
    </section>
  );
}

// One line in a section. Becomes a link when it has somewhere to go.
export function Entry({ title, detail, date, dateTime, href }) {
  const row = (
    <>
      <span>
        <span className="block text-[clamp(22px,1.75vw,26px)] leading-[1.15] text-balance italic group-hover:font-bold">
          {title}
        </span>
        {detail && (
          <span className="block text-[clamp(17px,1.2vw,18px)] leading-[1.4]">{detail}</span>
        )}
      </span>
      <time dateTime={dateTime} className="font-sans text-[13px]">
        {date}
      </time>
    </>
  );
  const layout = "grid items-baseline gap-x-8 py-2.5 md:grid-cols-[minmax(0,1fr)_auto]";

  return (
    <li>
      {href ? (
        <Link href={href} className={`group ${layout}`}>
          {row}
        </Link>
      ) : (
        <div className={layout}>{row}</div>
      )}
    </li>
  );
}
