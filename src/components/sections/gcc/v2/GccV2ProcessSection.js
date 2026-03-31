export default function GccV2ProcessSection({ content, steps }) {
  return (
    <section className="gcc-v2-process" id="gcc-v2-process">
      <div className="gcc-v2-container">
        <div className="gcc-v2-process__header wow fadeInUp" data-wow-delay="0.1s">
          <span className="gcc-v2-label">{content.eyebrow}</span>
          <h2>{content.heading}</h2>
          <p>{content.description}</p>
        </div>
        <div className="gcc-v2-process__track">
          {steps.map((step, index) => (
            <div
              className="gcc-v2-step wow fadeInUp"
              data-wow-delay={`${0.2 + index * 0.15}s`}
              key={step.num}
              style={{ "--step-color": step.color }}
            >
              <div className="gcc-v2-step__circle">
                <span className="step-num">{step.num}</span>
              </div>
              <div className="gcc-v2-step__title">{step.title}</div>
              <p className="gcc-v2-step__desc">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="gcc-v2-process__img-showcase wow fadeInUp" data-wow-delay="0.4s">
          <img src={content.image.src} alt={content.image.alt} />
        </div>
      </div>
    </section>
  );
}
