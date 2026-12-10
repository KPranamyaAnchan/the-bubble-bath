import type { Metadata } from "next";
import { site } from "./data";

type PageSeo = {
  title: string; // page title, without the " | The Bubble Bath" suffix
  description: string;
  path: string; // e.g. "/about/" (with the trailing slash the exported pages use)
  absoluteTitle?: boolean; // true: use `title` as is, without the brand suffix (homepage)
};

// Title, description, canonical address and share-preview tags for one page.
// Next.js replaces the layout's openGraph object instead of merging it, so every page builds
// its own full set here; the share image comes from app/opengraph-image.png.
export function pageMetadata({ title, description, path, absoluteTitle = false }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
