// Decorative soap bubble. Size and position it with className.
export default function Bubble({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute animate-float-slow rounded-full border border-white/90 bg-radial-[at_30%_30%] from-white/80 via-white/20 to-white/5 ${className}`}
    />
  );
}
