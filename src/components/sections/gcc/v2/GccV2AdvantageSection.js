import GccV2AccordionCards from "./components/GccV2AccordionCards";
import GccV2AdvantageTable from "./components/GccV2AdvantageTable";
import GccV2SectionIntro from "./components/GccV2SectionIntro";

export default function GccV2AdvantageSection({
  content,
  rows,
  capabilities,
  capabilitiesContent,
}) {
  const capabilityCards =
    capabilitiesContent.cards?.length > 0
      ? capabilitiesContent.cards
      : capabilities.map((capability, index) => ({
          title: capability,
          description: "",
          src: capabilitiesContent.images?.[index]?.src || capabilitiesContent.image?.src,
          alt: capabilitiesContent.images?.[index]?.alt || capability,
        }));

  return (
    <section className="gcc-v2-advantage">
      <div className="gcc-v2-container">
        <GccV2SectionIntro
          eyebrow={content.eyebrow}
          title={content.heading}
          className="gcc-v2-advantage__header"
          titleClassName="gcc-v2-advantage__headline"
          delay="0.1s"
        />

        <GccV2AdvantageTable headers={content.tableHeaders} rows={rows} />

        <div className="gcc-v2-capabilities">
          <GccV2SectionIntro
            title={capabilitiesContent.title}
            description={capabilitiesContent.description}
            className="gcc-v2-capabilities__intro"
            titleClassName="gcc-v2-capabilities__title"
            descriptionClassName="gcc-v2-capabilities__desc"
            delay="0.2s"
          />

          <GccV2AccordionCards
            cards={capabilityCards}
            className="gcc-v2-capabilities-accordion"
            delay="0.3s"
          />
        </div>
      </div>
    </section>
  );
}
