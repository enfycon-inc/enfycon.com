"use client";

/**
 * Reusable component for injecting JSON-LD schema markup into the page.
 * @param {Object} props - Component props
 * @param {Object} props.schema - The JSON-LD schema object
 */
export default function SchemaMarkup({ schema }) {
  if (!schema) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
