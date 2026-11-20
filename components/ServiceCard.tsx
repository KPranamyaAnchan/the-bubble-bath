import IconCircle from "./IconCircle";
import type { IconName } from "@/lib/data";

type Props = { title: string; text: string; icon: IconName };

// Compact service card used on the homepage grid.
export default function ServiceCard({ title, text, icon }: Props) {
  return (
    <article className="h-full rounded-card border-2 border-line bg-butter p-6 transition hover:-translate-y-1 hover:shadow-card">
      <IconCircle icon={icon} />
      <h3 className="mt-5 text-xl lg:text-h3">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-body lg:text-base">{text}</p>
    </article>
  );
}
