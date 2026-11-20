import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/BlogCard";
import Button from "@/components/Button";
import CtaBanner from "@/components/CtaBanner";
import Icon from "@/components/Icon";
import IconCircle from "@/components/IconCircle";
import PawList from "@/components/PawList";
import Section from "@/components/Section";
import ShareLinks from "@/components/ShareLinks";
import Wave from "@/components/Wave";
import { posts, type Post } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

// Full article for the designed post. Other posts show their summary until their content is written.
function BathGuide() {
  return (
    <>
      <p className="text-base leading-relaxed text-ink lg:text-lead">
        Bengaluru&apos;s weather is lovely for us, but it&apos;s a mixed bag for our dogs. Cool mornings, sudden rain,
        dusty Whitefield roads and damp evenings can leave a coat feeling greasy one week and dry the next. So the old
        &ldquo;once a month&rdquo; rule doesn&apos;t always fit. Let&apos;s work out what your dog actually needs.
      </p>
      <p>
        Every dog is different. A Golden Retriever who splashes through puddles every evening needs a different routine
        from a Shih Tzu who mostly lounges on the sofa. Coat type, activity level, skin sensitivity and even your
        home&apos;s humidity all play a part.
      </p>

      <h2>Start with the coat, not the calendar</h2>
      <p>
        Short-coated dogs like Beagles and Indie dogs usually do well with a bath every 4 to 6 weeks. Double-coated
        breeds such as Huskies and Golden Retrievers can go 6 to 8 weeks, as long as they are brushed regularly.
        Long-haired and curly breeds like Shih Tzus, Poodles and Lhasa Apsos tend to need a bath and trim every 3 to 4
        weeks to prevent tangles and skin trouble.
      </p>
      <p>
        Bathing too often strips the natural oils that keep skin healthy and the coat shiny. Bathing too rarely lets
        dirt, dander and bacteria build up, and that&apos;s when the itching starts.
      </p>

      <figure className="my-10">
        <div className="relative aspect-[12/5] overflow-hidden rounded-card">
          <Image
            src="/images/placeholders/blog-inline.svg"
            alt="A Golden Retriever being blow-dried at the salon"
            fill
            sizes="(min-width: 1024px) 900px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-3 text-center text-sm text-berry">
          A gentle blow-dry is just as important as the bath itself.
        </figcaption>
      </figure>

      <h2>Signs it&apos;s time for a bath</h2>
      <p>Your dog will usually tell you before you have to guess. Look out for these signs:</p>
      <PawList
        className="my-2"
        items={[
          "A “doggy smell” that returns within a day or two of cuddling",
          "Greasy, clumpy or dull-looking fur",
          "Scratching, scooting or licking paws more than usual",
        ]}
      />

      <blockquote className="relative my-10 rounded-card bg-blush px-6 py-5 font-display text-lg font-medium md:px-8 md:text-xl">
        <Icon name="paw" className="absolute -top-5 left-6 size-9 text-pink" />
        &ldquo;A good bath isn&apos;t about perfume. It&apos;s about healthy skin underneath.&rdquo;
      </blockquote>

      <h2>Monsoon and humidity: extra care</h2>
      <p>
        During the rains, damp fur is the biggest culprit behind skin infections and musty smells. After every muddy
        walk, wipe paws and the belly with a clean towel and make sure your dog is fully dry before they curl up on the
        bed. A wet coat that never fully dries can lead to hot spots, especially in thick-coated breeds.
      </p>

      <aside className="my-8 flex gap-4 rounded-card border-2 border-pink bg-white p-5 md:p-6">
        <IconCircle icon="sparkle" size="sm" />
        <div>
          <p className="font-display text-lg font-semibold">TBB tip</p>
          <p className="mt-1 text-[15px] text-body">
            Dry between the toes and under the ears. These are the two spots most owners miss, and they&apos;re where
            moisture and yeast like to hide.
          </p>
        </div>
      </aside>

      <p>
        If you&apos;re unsure how often your dog needs a visit, ask us at your next appointment. We&apos;ll check the
        coat and skin and suggest a schedule that suits your dog. Fresh coats, happy tails!
      </p>
    </>
  );
}

function Summary({ post }: { post: Post }) {
  return (
    <>
      <p className="text-base leading-relaxed text-ink lg:text-lead">{post.excerpt}</p>
      <p>
        The full article is on its way. In the meantime, our groomers are happy to answer questions about your
        dog&apos;s coat, skin and grooming routine at your next visit.
      </p>
    </>
  );
}

export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  // Suggest full articles first, then the newest summaries.
  const related = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(Boolean(b.body)) - Number(Boolean(a.body)))
    .slice(0, 3);

  return (
    <>
      {/* Header + cover */}
      <Section
        hero
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
        decor={
          <>
            <span aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-pink-soft lg:size-[26rem]" />
            <Wave className="text-cream" />
          </>
        }
      >
        <div className="mx-auto max-w-5xl text-center">
          <nav aria-label="Breadcrumb" className="flex justify-center">
            <ol className="flex items-center gap-2 text-sm font-semibold text-berry">
              <li>
                <Link href="/blogs" className="hover:underline">
                  Blogs
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <span aria-current="page" className="rounded-full bg-blush px-3 py-1">
                  {post.category}
                </span>
              </li>
            </ol>
          </nav>
          <h1 className="relative mt-4 text-3xl lg:text-h1">
            <Icon name="paw" className="absolute -left-10 top-2 hidden size-8 text-pink/60 xl:block" />
            {post.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-body">{post.excerpt}</p>
          <p className="mt-3 text-sm font-semibold text-berry">
            {post.date} · {post.readTime}
          </p>
        </div>
        <div className="reveal relative mx-auto mt-8 aspect-[2/1] max-w-5xl overflow-hidden rounded-panel border-2 border-line">
          <Image src={post.image} alt={post.title} fill priority sizes="(min-width: 1280px) 1152px, 100vw" className="object-cover" />
        </div>
      </Section>

      {/* Article */}
      <Section className="bg-cream pb-16 md:pb-20 lg:pb-24" decor={<Wave className="text-butter" variant={2} />}>
        <article className="article mx-auto max-w-[900px] space-y-4 text-[15px] leading-relaxed text-body lg:text-base">
          {post.body === "bath-guide" ? <BathGuide /> : <Summary post={post} />}

          <footer className="mt-10! flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
            <ul className="flex flex-wrap gap-2">
              {(post.tags ?? [post.category]).map((tag) => (
                <li key={tag} className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-ink">
                  {tag}
                </li>
              ))}
            </ul>
            <ShareLinks title={post.title} slug={post.slug} />
          </footer>
        </article>
      </Section>

      {/* Keep reading */}
      <Section className="bg-butter pb-0 md:pb-0 lg:pb-0">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">Keep reading</h2>
          <Button href="/blogs" variant="outline">
            All posts
          </Button>
        </div>
        <ul className="stagger mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <li key={p.slug} className="reveal">
              <BlogCard post={p} className="bg-cream" />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner title="Time for a fresh groom?" className="bg-butter" />
    </>
  );
}
