import Icon from "./Icon";

// Bullet list with pink paw markers.
export default function PawList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base md:text-lg">
          <Icon name="paw" className="mt-1 size-4 shrink-0 text-pink" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
