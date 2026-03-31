import GccV2SectionIntro from "./GccV2SectionIntro";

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

export default function GccV2ReadySpace({ content }) {
  return (
    <div className="gcc-v2-ready-space" id="gcc-v2-ready-space">
      <GccV2SectionIntro
        className="gcc-v2-ready-space__header"
        title={content.heading}
        description={content.description}
        delay="0.1s"
      />

      {content.rows.map((row, index) => (
        <ReadySpaceRow
          key={`${row.feature.title}-${index}`}
          row={row}
          delay={`${0.2 + index * 0.1}s`}
        />
      ))}
    </div>
  );
}
