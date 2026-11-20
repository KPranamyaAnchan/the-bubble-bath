import IconCircle from "./IconCircle";
import type { IconName } from "@/lib/data";

type Props = { title: string; text: string; icon?: IconName };

// Centred icon + title + text, used in the "Why pups love us" row.
export default function FeatureItem({ title, text, icon = "bone" }: Props) {
  return (
    <div className="text-center">
      <IconCircle icon={icon} variant="outline" size="lg" />
      <h3 className="mt-3 text-base lg:text-lg">{title}</h3>
      <p className="mx-auto mt-1 max-w-xs text-sm text-berry">{text}</p>
    </div>
  );
}
