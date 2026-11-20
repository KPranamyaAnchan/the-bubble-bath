type Props = {
  children: React.ReactNode;
  className?: string; // background colour, overflow, extra padding, etc.
  innerClassName?: string; // layout of the centred content column (grid, flex...)
  decor?: React.ReactNode; // decorative shapes/waves positioned against the full-width section
  id?: string;
};

// Shared section wrapper: 80px padding on desktop (lg:p-20), 48px on tablet (md:p-12),
// 24px sides on mobile. Content sits in a 1600px column (the 160px gutter at 1920px in the designs).
export default function Section({ children, className = "", innerClassName = "", decor, id }: Props) {
  return (
    <section id={id} className={`relative px-6 py-12 md:p-12 lg:p-20 ${className}`}>
      {decor}
      <div className={`relative mx-auto max-w-[1600px] ${innerClassName}`}>{children}</div>
    </section>
  );
}
