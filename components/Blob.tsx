// Soft organic shape drawn with CSS border-radius, so it scales to any box without stretching.
// Size, position, colour and rotation come from className, e.g.
// <Blob className="inset-0 rotate-6 bg-pink-soft" />. The shapes are also exported so an
// image can be clipped to the same outline as the shape behind it.
export const blobShapes = {
  pebble: "58% 42% 52% 48% / 46% 54% 46% 54%", // wide rounded pebble
  drop: "62% 38% 44% 56% / 54% 46% 54% 46%", // tilted egg / drop
  bean: "44% 56% 62% 38% / 58% 42% 58% 42%", // soft bean
  round: "50% 50% 48% 52% / 52% 50% 50% 48%", // almost round
};

type Props = { className?: string; shape?: keyof typeof blobShapes };

export default function Blob({ className = "", shape = "pebble" }: Props) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute block ${className}`}
      style={{ borderRadius: blobShapes[shape] }}
    />
  );
}
