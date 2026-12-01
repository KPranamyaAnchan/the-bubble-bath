import Image from "next/image";
import Icon from "./Icon";

type Photo = { src: string; alt: string };
type Props = { before: Photo; after: Photo; caption: string; category: string };

// Gallery card showing a groom side by side: "Before" on the left, "After" on the right,
// with an arrow between them and a caption underneath.
export default function BeforeAfterCard({ before, after, caption, category }: Props) {
  const panes = [
    { photo: before, label: "Before", pill: "left-3 bg-ink text-white" },
    { photo: after, label: "After", pill: "right-3 bg-sun text-ink" },
  ];

  return (
    <figure className="group rounded-card bg-white p-2.5 shadow-card">
      <div className="relative grid grid-cols-2 gap-2">
        {panes.map(({ photo, label, pill }) => (
          <div key={label} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-butter">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 13vw, (min-width: 768px) 17vw, (min-width: 640px) 25vw, 50vw"
              className="object-cover object-[50%_55%] transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
            />
            <span className={`absolute bottom-3 rounded-full px-3 py-1 text-xs font-semibold ${pill}`}>{label}</span>
          </div>
        ))}
        {/* Arrow between the two photos */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 inline-flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-pink text-ink"
        >
          <Icon name="arrow" className="size-5" />
        </span>
      </div>
      {/* Same caption style as the other gallery cards: title + category pill */}
      <figcaption className="flex items-center justify-between gap-3 px-1.5 pb-1 pt-3 text-sm font-semibold">
        {caption}
        <span className="shrink-0 rounded-full bg-blush px-2.5 py-1 text-xs text-berry">{category}</span>
      </figcaption>
    </figure>
  );
}
