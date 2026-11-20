import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/data";

type Props = { post: Post; className?: string };

// Blog post preview card (Blogs grid and "Keep reading").
export default function BlogCard({ post, className = "bg-butter" }: Props) {
  return (
    <article className={`group h-full rounded-card p-2.5 transition hover:-translate-y-1 hover:shadow-card ${className}`}>
      <Link href={`/blogs/${post.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
          <span className="self-start rounded-full bg-blush px-2.5 py-1 text-xs font-semibold text-berry">{post.category}</span>
          <h3 className="mt-2 text-base leading-snug lg:text-lg">{post.title}</h3>
          <p className="mt-auto pt-3 text-sm text-body">
            {post.date} · {post.readTime}
          </p>
        </div>
      </Link>
    </article>
  );
}
