// Yellow highlighter stroke behind a word, as used in the page headings.
export default function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <span aria-hidden className="absolute inset-x-[-0.08em] bottom-[0.06em] h-[0.48em] -rotate-1 rounded-md bg-sun" />
      <span className="relative">{children}</span>
    </span>
  );
}
