// Decorative organic blob. Position and colour it with className (e.g. "absolute ... text-pink-soft").
type Props = { className?: string; variant?: 1 | 2 | 3 };

const paths = {
  1: "M421 72c63 61 79 174 41 262s-136 156-237 141S35 386 13 290 39 76 121 31 358 11 421 72Z",
  2: "M380 40c78 46 116 158 86 256S332 476 226 474 26 398 8 296 70 64 168 22s134-28 212 18Z",
  3: "M440 160c30 110-40 250-160 290S30 430 10 300 60 50 190 20s220 30 250 140Z",
};

export default function Blob({ className = "", variant = 1 }: Props) {
  return (
    <svg aria-hidden viewBox="0 0 500 500" preserveAspectRatio="none" className={`pointer-events-none ${className}`}>
      <path d={paths[variant]} fill="currentColor" />
    </svg>
  );
}
