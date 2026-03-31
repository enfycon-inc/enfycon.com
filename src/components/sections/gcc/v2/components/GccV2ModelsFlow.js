export default function GccV2ModelsFlow({ models, delay = "0.2s" }) {
  return (
    <div className="gcc-v2-models-split__flow wow fadeInUp" data-wow-delay={delay}>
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
  );
}
