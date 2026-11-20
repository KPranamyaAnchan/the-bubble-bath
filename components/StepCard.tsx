import IconCircle from "./IconCircle";
import type { IconName } from "@/lib/data";

type Props = { step: string; title: string; text: string; icon: IconName };

// White numbered card used for the "visit" steps on the About page.
export default function StepCard({ step, title, text, icon }: Props) {
  return (
    <article className="relative h-full rounded-card bg-white p-4 lg:p-5">
      <span aria-hidden className="absolute right-5 top-4 font-display text-2xl font-semibold text-pink-soft">
        {step}
      </span>
      <IconCircle icon={icon} />
      <h3 className="mt-3 text-base lg:text-lg">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-body">{text}</p>
    </article>
  );
}
