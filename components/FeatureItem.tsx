import IconCircle from "./IconCircle";
import type { IconName } from "@/lib/data";

type Props = { title: string; text: string; icon?: IconName };

// Centred icon + title + text, used in the "Why pups love us" row.
export default function FeatureItem({ title, text, icon = "bone" }: Props) {
  return (
    <div className="text-center">
      <IconCircle icon={icon} variant="outline" size="lg" />
      <h3 className="mt-3 text-lg lg:text-h3">{title}</h3>
      <p className="mx-auto mt-2 max-w-xs text-[15px] text-berry">{text}</p>
    </div>
  );
}
