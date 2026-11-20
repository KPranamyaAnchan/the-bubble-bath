import Image from "next/image";
import Button from "./Button";
import IconCircle from "./IconCircle";
import { site, type Service } from "@/lib/data";

// Service card with photo, description and booking button (Services page).
export default function ServiceDetailCard({ service }: { service: Service }) {
  return (
    <article
      id={service.slug}
      className="grid h-full scroll-mt-24 gap-4 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] rounded-card border-2 border-line bg-butter p-4 sm:gap-5 lg:p-5"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-pink-soft sm:aspect-auto sm:min-h-48">
        <Image
          src={service.image}
          alt={`${service.title} at The Bubble Bath`}
          fill
          sizes="(min-width: 1280px) 15vw, (min-width: 768px) 25vw, 45vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col py-1">
        <div className="flex items-start gap-3">
          <IconCircle icon={service.icon} size="sm" />
          <h3 className="pt-1.5 text-base leading-snug lg:text-lg">{service.title}</h3>
        </div>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-body">{service.description}</p>
        <Button href={site.bookHref} variant="pink" className="mt-5 self-start px-4! text-xs sm:text-sm">
          Book this service
        </Button>
      </div>
    </article>
  );
}
