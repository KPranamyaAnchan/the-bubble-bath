import Icon from "./Icon";
import type { IconName } from "@/lib/data";

type Props = { children: React.ReactNode; icon?: IconName; className?: string };

// Small uppercase label above section headings.
export default function Eyebrow({ children, icon, className = "" }: Props) {
  return (
    <p className={`flex items-center gap-2 text-eyebrow uppercase text-berry ${className}`}>
      {icon && <Icon name={icon} className="size-4" />}
      {children}
    </p>
  );
}
