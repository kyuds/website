import { Entry, Page, Section, Taper } from "@/components/page";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata = { title: "Blog" };

export default function Blog() {
  // Posts arrive newest first, so the years come out in that order too.
  const years = new Map();
  for (const post of getPosts()) {
    const year = post.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), post]);
  }

  return (
    <Page title="Blog">
      {years.size === 0 && (
        <>
          <Taper />
          <p className="px-gutter pt-5 text-[clamp(22px,1.75vw,26px)] leading-[1.15] italic">
            Nothing here yet.
          </p>
        </>
      )}
      {[...years].map(([year, posts]) => (
        <Section key={year} heading={year}>
          {posts.map(({ slug, title, date, href, site }) => (
            <Entry
              key={slug}
              title={title}
              detail={site && `Written on ${site}`}
              date={formatDate(date, { day: "numeric", month: "short" })}
              dateTime={date}
              href={href}
            />
          ))}
        </Section>
      ))}
    </Page>
  );
}
