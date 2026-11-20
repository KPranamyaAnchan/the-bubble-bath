import IconCircle from "./IconCircle";
import type { IconName } from "@/lib/data";

type Props = { step: string; title: string; text: string; icon: IconName };

// White numbered card used for the "visit" steps on the About page.
export default function StepCard({ step, title, text, icon }: Props) {
  return (
    <article className="relative h-full rounded-card bg-white p-6 lg:p-7">
      <span aria-hidden className="absolute right-6 top-5 font-display text-4xl font-semibold text-pink-soft">
        {step}
      </span>
      <IconCircle icon={icon} />
      <h3 className="mt-5 text-xl lg:text-h3">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-body">{text}</p>
    </article>
  );
}
