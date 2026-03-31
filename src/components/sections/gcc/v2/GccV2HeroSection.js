export default function GccV2HeroSection({ content }) {
  return (
    <section className="gcc-v2-hero geometric-bg" id="gcc-v2-home">
      <div className="gcc-v2-container" style={{ width: "100%" }}>
        <div className="gcc-v2-hero__grid">
          <div className="gcc-v2-hero__text">
            <span className="gcc-v2-hero__badge wow fadeInDown" data-wow-delay="0.1s">
              <span className="badge-icon">{content.badgeIcon}</span>
              {content.badge}
            </span>
            <h1 className="wow fadeInUp" data-wow-delay="0.2s">
              {content.titlePrefix}{" "}
              <span className="gcc-v2-hero__accent">{content.titleAccent}</span>{" "}
              {content.titleSuffix}
            </h1>
            <p className="gcc-v2-hero__desc wow fadeInUp" data-wow-delay="0.3s">
              {content.description}
            </p>
            <div className="gcc-v2-hero__actions wow fadeInUp" data-wow-delay="0.4s">
              <a href={content.primaryAction.href} className="gcc-v2-btn-primary">
                {content.primaryAction.label}
              </a>
              <button className="gcc-v2-btn-secondary">
                {content.secondaryAction.label}
              </button>
            </div>
          </div>

          <div className="gcc-v2-hero__visual">
            <div className="gcc-v2-hero__img-wrap wow fadeInRight" data-wow-delay="0.2s">
              <img src={content.image.src} alt={content.image.alt} />
            </div>
            <div className="gcc-v2-hero__float-stat wow zoomIn" data-wow-delay="0.5s">
              <div className="stat-icon">{content.stat.icon}</div>
              <div>
                <div className="stat-value">{content.stat.value}</div>
                <div className="stat-label">{content.stat.label}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
