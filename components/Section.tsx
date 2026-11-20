type Props = {
  children: React.ReactNode;
  className?: string; // background colour, overflow, extra bottom padding, etc.
  innerClassName?: string; // layout of the centred content column (grid, flex...)
  decor?: React.ReactNode; // decorative shapes/waves positioned against the full-width section
  hero?: boolean; // first section under the header: lighter top padding
  id?: string;
};

// Shared section wrapper. Sides: 80px desktop (lg:px-20), 48px tablet (md:px-12), 24px mobile.
// Bottom: 80px / 48px / 48px. Top is lighter (56px / 40px / 40px), and lighter still for hero sections.
// Content sits in a 1600px column (the 160px gutter at 1920px in the designs).
export default function Section({ children, className = "", innerClassName = "", decor, hero = false, id }: Props) {
  const top = hero ? "pt-8 md:pt-10 lg:pt-12" : "pt-10 lg:pt-14";
  // Default bottom padding, unless the page sets its own (e.g. extra room for a wave edge).
  const bottom = /(^|\s)(\w+:)?pb-/.test(className) ? "" : "pb-12 lg:pb-20";
  return (
    <section id={id} className={`relative px-6 md:px-12 lg:px-20 ${top} ${bottom} ${className}`}>
      {decor}
      <div className={`relative mx-auto max-w-[1600px] ${innerClassName}`}>{children}</div>
    </section>
  );
}
