import Link from "next/link";

type Variant = "sun" | "pink" | "outline";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  sun: "bg-sun text-ink hover:brightness-95",
  pink: "bg-pink text-ink hover:brightness-105",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-1.5 text-xs",
  md: "px-5 py-2 text-sm",
  lg: "px-6 py-2.5 text-sm lg:text-[15px]",
};

export type ButtonStyle = { variant?: Variant; size?: Size; className?: string };

// Shared pill button look, also used by BookButton and form submit buttons.
export function buttonClasses({ variant = "sun", size = "md", className = "" }: ButtonStyle = {}) {
  return `inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`;
}

type Props = ButtonStyle & { href: string; children: React.ReactNode };

export default function Button({ href, children, ...style }: Props) {
  const classes = buttonClasses(style);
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
