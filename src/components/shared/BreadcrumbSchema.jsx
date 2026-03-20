"use client";

/**
 * Reusable component for injecting BreadcrumbList JSON-LD schema.
 * @param {Object} props - Component props
 * @param {Array} props.items - Array of breadcrumb items [{ name: string, url: string }]
 */
export default function BreadcrumbSchema({ items }) {
  if (!items || !items.length) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
