import GccV2PillarGrid from "./components/GccV2PillarGrid";
import GccV2SectionIntro from "./components/GccV2SectionIntro";

export default function GccV2PillarsSection({ content, pillars }) {
  return (
    <section className="gcc-v2-pillars" id="gcc-v2-services">
      <div className="gcc-v2-container">
        <GccV2SectionIntro
          eyebrow={content.eyebrow}
          title={content.heading}
          description={content.description}
          className="gcc-v2-pillars__header"
          delay="0.1s"
        />
        <GccV2PillarGrid pillars={pillars} />
      </div>
    </section>
  );
}
