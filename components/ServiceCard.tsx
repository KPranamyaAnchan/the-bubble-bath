import Link from "next/link";
import IconCircle from "./IconCircle";
import type { IconName } from "@/lib/data";

type Props = { title: string; text: string; icon: IconName; href: string };

// Compact service card used on the homepage grid; the whole card links to the service page.
export default function ServiceCard({ title, text, icon, href }: Props) {
  return (
    <Link
      href={href}
      className="block h-full rounded-card border-2 border-line bg-butter p-4 transition duration-300 hover:-translate-y-1 hover:border-pink hover:shadow-card focus-visible:border-pink focus-visible:outline-none lg:p-5"
    >
      <article>
        <IconCircle icon={icon} />
        <h3 className="mt-3 text-base lg:text-lg">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-body">{text}</p>
      </article>
    </Link>
  );
}
