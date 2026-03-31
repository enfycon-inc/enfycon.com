export default function GccV2AdvantageSection({
  rows,
  capabilities,
  capabilitiesContent,
}) {
  return (
    <section className="gcc-v2-advantage">
      <div className="gcc-v2-container">
        <div className="gcc-v2-advantage__header wow fadeInUp" data-wow-delay="0.1s">
          <span className="gcc-v2-label">Why enfycon</span>
          <h2 className="gcc-v2-advantage__headline">The enfycon Advantage</h2>
        </div>

        <div className="gcc-v2-advantage__table-wrap wow fadeInUp" data-wow-delay="0.2s">
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th>The enfycon Advantage</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature}>
                  <td>{row.feature}</td>
                  <td>{row.advantage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="gcc-v2-capabilities">
          <div className="wow fadeInLeft" data-wow-delay="0.2s">
            <h3 className="gcc-v2-capabilities__title">{capabilitiesContent.title}</h3>
            <p className="gcc-v2-capabilities__desc">
              {capabilitiesContent.description}
            </p>
            <ul className="gcc-v2-capabilities__list">
              {capabilities.map((capability, index) => (
                <li
                  key={capability}
                  className="wow fadeInUp"
                  data-wow-delay={`${0.3 + index * 0.1}s`}
                >
                  <span className="cap-dot" />
                  {capability}
                </li>
              ))}
            </ul>
          </div>
          <div className="gcc-v2-capabilities__img-wrap wow fadeInRight" data-wow-delay="0.3s">
            <img
              src={capabilitiesContent.image.src}
              alt={capabilitiesContent.image.alt}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
