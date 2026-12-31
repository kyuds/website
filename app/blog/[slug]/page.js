import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Taper } from "@/components/page";
import { formatDate, getLocalPosts } from "@/lib/posts";

// Every local post is rendered at build time; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getLocalPosts().map(({ slug }) => ({ slug }));
}

async function findPost(params) {
  const { slug } = await params;
  return getLocalPosts().find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }) {
  const { title } = await findPost(params);
  return { title };
}

export default async function Post({ params }) {
  const { title, date, body } = await findPost(params);

  return (
    <main className="min-h-dvh pt-6 pb-20">
      <nav className="flex justify-between px-gutter text-[22px] leading-[44px] italic">
        <Link href="/">Daniel Shin</Link>
        <Link href="/blog">Blog</Link>
      </nav>
      <article>
        <header className="mx-auto max-w-[728px] px-6 pt-8 pb-8 md:pt-14">
          <h1 className="text-[clamp(36px,4vw,56px)] leading-[1.05] font-normal tracking-[-0.02em] text-balance italic">
            {title}
          </h1>
          <time dateTime={date} className="mt-4 block font-sans text-[13px]">
            {formatDate(date, { day: "numeric", month: "long", year: "numeric" })}
          </time>
        </header>
        <Taper />
        <div className="mx-auto max-w-[728px] px-6 pt-8">
          <div className="prose">
            <Markdown remarkPlugins={[remarkGfm]}>{body}</Markdown>
          </div>
        </div>
      </article>
    </main>
  );
}
