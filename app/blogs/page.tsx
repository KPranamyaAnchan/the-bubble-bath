import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import Highlight from "@/components/Highlight";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { featuredPost, listedPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Grooming tips, coat care and health advice for happier coats and paws, from The Bubble Bath.",
};

export default function BlogsPage() {
  return (
    <>
      {/* Hero + featured post */}
      <Section
        hero
        className="overflow-hidden bg-butter"
        decor={<span aria-hidden className="absolute -left-32 -top-40 size-80 rounded-full bg-pink-soft lg:size-[26rem]" />}
      >
        <SectionHeading
          as="h1"
          size="display"
          eyebrow="The TBB Journal"
          title={
            <>
              Tips for <Highlight>happier</Highlight> coats
              <br className="hidden sm:block" /> and paws
            </>
          }
        />

        <article className="reveal relative mt-24 rounded-panel bg-white p-3 sm:mt-32 lg:mt-10 lg:p-5">
          <Image
            src="/images/dachshund-puppy-transparent.png"
            alt=""
            width={733}
            height={1100}
            priority
            sizes="224px"
            className="pointer-events-none absolute right-6 top-0 z-10 w-32 -translate-y-[60%] sm:w-40 lg:right-[8%] lg:w-56"
          />
          <Link href={`/blogs/${featuredPost.slug}`} className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
            <div className="relative aspect-[3/2] overflow-hidden rounded-card">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative px-3 pb-6 lg:px-0 lg:pb-0 lg:pr-10 lg:pt-24">
              <span className="inline-block rounded-full bg-sun px-3 py-1 text-xs font-semibold">Featured</span>
              <h2 className="mt-3 text-xl md:text-2xl lg:text-[1.75rem]">{featuredPost.title}</h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-body">{featuredPost.excerpt}</p>
              <p className="mt-4 text-sm font-semibold text-berry">
                {featuredPost.date} · {featuredPost.readTime}
              </p>
            </div>
          </Link>
        </article>
      </Section>

      {/* All posts */}
      <Section className="bg-cream">
        <h2 className="sr-only">Latest posts</h2>
        <ul className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listedPosts.map((post) => (
            <li key={post.slug} className="reveal">
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
