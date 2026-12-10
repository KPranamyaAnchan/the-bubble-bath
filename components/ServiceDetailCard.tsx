// import Image from "next/image";
import Link from "next/link";
import BookButton from "./booking/BookButton";
import IconCircle from "./IconCircle";
import type { Service } from "@/lib/data";

// Service card (Services page): title, description and booking button.
// The photo is commented out until real service photos arrive: uncomment the Image import and
// the photo block below, and set each service's `image` in lib/data.ts.
// The title and "More details" link to the service page; "Book this service" opens the
// booking popup.
export default function ServiceDetailCard({ service }: { service: Service }) {
  return (
    <article
      id={service.slug}
      className="group flex h-full scroll-mt-24 flex-col rounded-card border-2 border-line bg-butter p-3 transition duration-300 hover:-translate-y-1 hover:border-pink hover:shadow-card"
    >
      {/* Photo (placeholder for now):
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-pink-soft">
        <Image
          src={service.image}
          alt={`${service.title} at The Bubble Bath`}
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div> */}
      <div className="flex flex-1 flex-col px-2 pb-2 pt-2">
        <div className="flex items-center gap-2.5">
          <IconCircle icon={service.icon} size="sm" />
          <h3 className="text-base leading-snug lg:text-lg">
            <Link href={`/services/${service.slug}`} className="hover:text-berry">
              {service.title}
            </Link>
          </h3>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{service.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <BookButton variant="pink" size="sm" service={service.title}>
            Book this service
          </BookButton>
          <Link
            href={`/services/${service.slug}`}
            className="border-b-2 border-pink pb-0.5 text-sm font-semibold text-berry"
            aria-label={`More details about ${service.title}`}
          >
            More details
          </Link>
        </div>
      </div>
    </article>
  );
}
