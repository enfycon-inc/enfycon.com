/**
 * Reusable component for injecting JSON-LD schema markup into the page.
 * @param {Object} props - Component props
 * @param {Object|string} props.schema - The JSON-LD schema object or raw JSON-LD string
 */
export default function SchemaMarkup({ schema }) {
  if (!schema) return null;

  const schemaMarkup = typeof schema === "string" ? schema : JSON.stringify(schema);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: schemaMarkup }}
    />
  );
}
