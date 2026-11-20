import Icon from "./Icon";
import type { IconName } from "@/lib/data";

type Props = { icon: IconName; variant?: "sun" | "outline"; size?: "sm" | "md" | "lg"; className?: string };

const sizes = { sm: "size-10", md: "size-12 lg:size-14", lg: "size-14 lg:size-16" };

// Round icon badge: solid yellow (cards) or pink outline (feature row).
export default function IconCircle({ icon, variant = "sun", size = "md", className = "" }: Props) {
  const style = variant === "sun" ? "bg-sun text-ink" : "border-2 border-pink bg-white text-ink";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full ${sizes[size]} ${style} ${className}`}>
      <Icon name={icon} className="size-1/2" />
    </span>
  );
}
