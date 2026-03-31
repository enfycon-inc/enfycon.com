function FeatureCircle({ feature }) {
  return (
    <div className="ready-feature-wrap">
      <div className={feature.crescentClassName}></div>
      <div className="feature-circle">
        <h4
          className={feature.titleClassName}
          dangerouslySetInnerHTML={{ __html: feature.title }}
        />
        <p dangerouslySetInnerHTML={{ __html: feature.description }} />
      </div>
    </div>
  );
}

function ReadySpaceRow({ row, delay }) {
  return (
    <div className={`${row.className} wow fadeInUp`} data-wow-delay={delay}>
      {row.feature.wrapOrder === "feature-first" ? (
        <>
          <FeatureCircle feature={row.feature} />
          <div className={row.imageClassName}>
            <img src={row.image.src} alt={row.image.alt} />
          </div>
        </>
      ) : (
        <>
          <div className={row.imageClassName}>
            <img src={row.image.src} alt={row.image.alt} />
          </div>
          <FeatureCircle feature={row.feature} />
        </>
      )}
    </div>
  );
}

export default function GccV2AboutSection({ content }) {
  return (
    <section className="gcc-v2-about" id="gcc-v2-about">
      <div className="gcc-v2-container">
        <div className="gcc-v2-about__grid">
          <div className="wow fadeInLeft" data-wow-delay="0.1s">
            <span className="gcc-v2-label">{content.eyebrow}</span>
            <h2 className="gcc-v2-about__headline">{content.headline}</h2>
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className="gcc-v2-about__text">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="wow fadeInRight" data-wow-delay="0.3s">
            <img
              src={content.image.src}
              alt={content.image.alt}
              className="gcc-v2-about__img"
            />
          </div>
        </div>

        <div className="gcc-v2-ready-space" id="gcc-v2-ready-space">
          <div className="gcc-v2-ready-space__header wow fadeInUp" data-wow-delay="0.1s">
            <h2>{content.readySpace.heading}</h2>
            <p>{content.readySpace.description}</p>
          </div>

          {content.readySpace.rows.map((row, index) => (
            <ReadySpaceRow
              key={`${row.feature.title}-${index}`}
              row={row}
              delay={`${0.2 + index * 0.1}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
