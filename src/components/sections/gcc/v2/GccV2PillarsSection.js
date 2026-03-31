export default function GccV2PillarsSection({ pillars }) {
  return (
    <section className="gcc-v2-pillars" id="gcc-v2-services">
      <div className="gcc-v2-container">
        <div className="gcc-v2-pillars__header wow fadeInUp" data-wow-delay="0.1s">
          <span className="gcc-v2-label">What We Do</span>
          <h2>Our Four Core Pillars</h2>
          <p>
            End-to-end support for organizations looking to build or expand
            their GCC operations in India.
          </p>
        </div>
        <div className="gcc-v2-pillars__grid">
          {pillars.map((pillar, index) => (
            <div
              className="gcc-v2-pillar-card wow fadeInUp"
              data-wow-delay={`${0.2 + index * 0.1}s`}
              key={pillar.title}
            >
              <div className="pillar-icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <ul>
                {pillar.items.map((item) => (
                  <li key={item}>
                    <span className="check-icon">✔</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
