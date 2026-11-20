import Link from "next/link";

type Variant = "sun" | "pink" | "outline";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  sun: "bg-sun text-ink hover:brightness-95",
  pink: "bg-pink text-ink hover:brightness-105",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export default function Button({ href, children, variant = "sun", size = "md", className = "" }: Props) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition ${variants[variant]} ${sizes[size]} ${className}`;
  if (href.startsWith("http") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
