import Image from "next/image";

type Props = { image: string; name: string; rotate?: number };

// Taped polaroid photo for the "fluff hall of fame".
export default function Polaroid({ image, name, rotate = 0 }: Props) {
  return (
    <figure
      className="relative bg-white p-3 pb-4 shadow-polaroid transition hover:z-10 hover:rotate-0 hover:scale-105"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-sun/90" />
      <div className="relative aspect-square overflow-hidden border border-dashed border-black/20">
        <Image src={image} alt={`${name}, freshly groomed at The Bubble Bath`} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
      </div>
      <figcaption className="mt-3 text-center text-sm font-semibold">{name}</figcaption>
    </figure>
  );
}
