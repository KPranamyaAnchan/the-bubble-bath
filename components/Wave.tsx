// Soft wavy edge between two sections. The text colour sets the fill (e.g. "text-cream").
// "bottom" (default): sits at the bottom of a section, filled with the NEXT section's colour.
// "top": sits at the top of a section, filled with the PREVIOUS section's colour.
type Props = { className?: string; variant?: 1 | 2; position?: "top" | "bottom" };

const paths = {
  1: "M0 60 C 240 20 480 10 720 40 S 1200 90 1440 30 V100 H0 Z",
  2: "M0 40 C 300 90 600 80 900 50 S 1300 10 1440 50 V100 H0 Z",
};

export default function Wave({ className = "text-cream", variant = 1, position = "bottom" }: Props) {
  const place = position === "bottom" ? "bottom-0" : "top-0 rotate-180";
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 block h-10 w-full md:h-16 lg:h-20 ${place} ${className}`}
    >
      <path d={paths[variant]} fill="currentColor" />
    </svg>
  );
}
