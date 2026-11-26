import IconCircle from "./IconCircle";
import type { IconName } from "@/lib/data";

type Props = { title: string; text: string; icon: IconName };

// Compact service card used on the homepage grid. Not a link while the service pages are
// switched off (app/services/_service-page); add an href back when they go live.
export default function ServiceCard({ title, text, icon }: Props) {
  return (
    <article className="h-full rounded-card border-2 border-line bg-butter p-4 transition duration-300 hover:-translate-y-1 hover:border-pink hover:shadow-card lg:p-5">
      <IconCircle icon={icon} />
      <h3 className="mt-3 text-base lg:text-lg">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-body">{text}</p>
    </article>
  );
}
