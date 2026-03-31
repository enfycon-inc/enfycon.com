export default function GccV2ModelsSection({ models, title = "ENGAGEMENT MODELS" }) {
  return (
    <section className="gcc-v2-models-split" id="gcc-v2-models">
      <div className="gcc-v2-container">
        <h2 className="gcc-v2-models-split__title wow fadeInUp" data-wow-delay="0.1s">
          {title}
        </h2>

        <div className="gcc-v2-models-split__flow wow fadeInUp" data-wow-delay="0.2s">
          <div className="flow-line"></div>
          {models.map((model) => (
            <div className="flow-node" key={model.title}>
              <div className={`flow-circle ${model.variant}`}>
                <h4 className="flow-title">{model.title}</h4>
                <p className="flow-sub">{model.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
