import GccV2ProcessTrack from "./components/GccV2ProcessTrack";
import GccV2SectionIntro from "./components/GccV2SectionIntro";

export default function GccV2ProcessSection({ content, steps }) {
  return (
    <section className="gcc-v2-process" id="gcc-v2-process">
      <div className="gcc-v2-container">
        <GccV2SectionIntro
          eyebrow={content.eyebrow}
          title={content.heading}
          description={content.description}
          className="gcc-v2-process__header"
          delay="0.1s"
        />
        <GccV2ProcessTrack steps={steps} />

        <div className="gcc-v2-process__img-showcase wow fadeInUp" data-wow-delay="0.4s">
          <img src={content.image.src} alt={content.image.alt} />
        </div>
      </div>
    </section>
  );
}
