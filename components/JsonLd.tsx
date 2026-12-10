// Writes structured data for search engines into the page (see lib/schema.ts).
// Several schemas on one page go into a single @graph block.
export default function JsonLd({ data }: { data: object[] }) {
  const json = { "@context": "https://schema.org", "@graph": data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }}
    />
  );
}
