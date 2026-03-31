export default function GccV2ProcessTrack({ steps, delayBase = 0.2 }) {
  return (
    <div className="gcc-v2-process__track">
      {steps.map((step, index) => (
        <div
          className="gcc-v2-step wow fadeInUp"
          data-wow-delay={`${delayBase + index * 0.15}s`}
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
  );
}
