import Icon from "./Icon";
import type { IconName } from "@/lib/data";

type Props = { icon: IconName; variant?: "sun" | "outline"; size?: "sm" | "md" | "lg"; className?: string };

// Badge and icon scale together so the icon always sits comfortably inside.
const sizes = {
  sm: "size-7 [&_svg]:size-3.5",
  md: "size-9 [&_svg]:size-[18px]",
  lg: "size-10 [&_svg]:size-5",
};

// Small round icon badge: solid yellow (cards) or pink outline (feature row).
export default function IconCircle({ icon, variant = "sun", size = "md", className = "" }: Props) {
  const style = variant === "sun" ? "bg-sun text-ink" : "border-[1.5px] border-pink bg-white text-ink";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full ${sizes[size]} ${style} ${className}`}>
      <Icon name={icon} />
    </span>
  );
}
