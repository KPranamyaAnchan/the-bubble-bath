import Image from "next/image";
import Button from "./Button";
import IconCircle from "./IconCircle";
import { site, type Service } from "@/lib/data";

// Service card (Services page): photo on top, then title, description and booking button.
export default function ServiceDetailCard({ service }: { service: Service }) {
  return (
    <article
      id={service.slug}
      className="group flex h-full scroll-mt-24 flex-col rounded-card border-2 border-line bg-butter p-3 transition duration-300 hover:-translate-y-1 hover:border-pink hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-pink-soft">
        <Image
          src={service.image}
          alt={`${service.title} at The Bubble Bath`}
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-center gap-2.5">
          <IconCircle icon={service.icon} size="sm" />
          <h3 className="text-base leading-snug lg:text-lg">{service.title}</h3>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{service.description}</p>
        <Button href={site.bookHref} variant="pink" size="sm" className="mt-4 self-start">
          Book this service
        </Button>
      </div>
    </article>
  );
}
