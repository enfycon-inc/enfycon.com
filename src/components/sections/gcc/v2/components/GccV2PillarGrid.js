function GccV2PillarCard({ pillar, delay }) {
  return (
    <div className="gcc-v2-pillar-card wow fadeInUp" data-wow-delay={delay}>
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
  );
}

export default function GccV2PillarGrid({ pillars }) {
  return (
    <div className="gcc-v2-pillars__grid">
      {pillars.map((pillar, index) => (
        <GccV2PillarCard
          key={pillar.title}
          pillar={pillar}
          delay={`${0.2 + index * 0.1}s`}
        />
      ))}
    </div>
  );
}
