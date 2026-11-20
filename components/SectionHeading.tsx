import Eyebrow from "./Eyebrow";
import type { IconName } from "@/lib/data";

type Props = {
  eyebrow?: string;
  eyebrowIcon?: IconName;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  size?: "display" | "h1" | "h2" | "h2-sm";
  className?: string;
};

const sizes = {
  display: "text-4xl lg:text-display",
  h1: "text-3xl lg:text-h1",
  h2: "text-2xl sm:text-3xl lg:text-h2",
  "h2-sm": "text-2xl lg:text-3xl",
};

export default function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  align = "left",
  as: Tag = "h2",
  size = "h2",
  className = "",
}: Props) {
  const center = align === "center";
  return (
    <div className={`reveal ${center ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <Eyebrow icon={eyebrowIcon} className={`mb-3 ${center ? "justify-center" : ""}`}>
          {eyebrow}
        </Eyebrow>
      )}
      <Tag className={sizes[size]}>{title}</Tag>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-base text-body ${center ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
    </div>
  );
}
