import GccV2ModelsFlow from "./components/GccV2ModelsFlow";

export default function GccV2ModelsSection({ content, models }) {
  return (
    <section className="gcc-v2-models-split" id="gcc-v2-models">
      <div className="gcc-v2-container">
        <h2 className="gcc-v2-models-split__title wow fadeInUp" data-wow-delay="0.1s">
          {content.title}
        </h2>

        <GccV2ModelsFlow models={models} delay="0.2s" />
      </div>
    </section>
  );
}
