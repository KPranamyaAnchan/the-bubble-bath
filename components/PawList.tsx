import Icon from "./Icon";

// Bullet list with pink paw markers.
export default function PawList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] lg:text-base">
          <Icon name="paw" className="mt-1 size-4 shrink-0 text-pink" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
