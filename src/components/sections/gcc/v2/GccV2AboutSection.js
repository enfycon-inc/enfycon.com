import GccV2ReadySpace from "./components/GccV2ReadySpace";
import GccV2SectionIntro from "./components/GccV2SectionIntro";

export default function GccV2AboutSection({ content }) {
  return (
    <section className="gcc-v2-about" id="gcc-v2-about">
      <div className="gcc-v2-container">
        <div className="gcc-v2-about__grid">
          <GccV2SectionIntro
            eyebrow={content.eyebrow}
            title={content.headline}
            description={content.paragraphs}
            className=""
            titleClassName="gcc-v2-about__headline"
            descriptionClassName="gcc-v2-about__text"
            animationClassName="wow fadeInLeft"
            delay="0.1s"
          />
          <div className="wow fadeInRight" data-wow-delay="0.3s">
            <img
              src={content.image.src}
              alt={content.image.alt}
              className="gcc-v2-about__img"
            />
          </div>
        </div>

        <GccV2ReadySpace content={content.readySpace} />
      </div>
    </section>
  );
}
