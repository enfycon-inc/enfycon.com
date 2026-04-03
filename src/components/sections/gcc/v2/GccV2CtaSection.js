export default function GccV2CtaSection({ content, onSecondaryClick }) {
  const handleSecondaryClick = (e) => {
    if (onSecondaryClick) {
      e.preventDefault();
      onSecondaryClick();
    } else if (content.secondaryAction.onClick) {
      e.preventDefault();
      content.secondaryAction.onClick();
    }
  };

  return (
    <div className="gcc-v2-cta" id="gcc-v2-contact">
      <div className="gcc-v2-cta__inner wow fadeInUp" data-wow-delay="0.1s">
        <div className="gcc-v2-cta__content">
          <h2>{content.heading}</h2>
          <p>{content.description}</p>
          <div className="gcc-v2-cta__actions">
            <a
              href={content.primaryAction.href || "#gcc-contact"}
              className="gcc-v2-btn-cta-primary"
            >
              {content.primaryAction.label}
            </a>
            <a
              href={content.secondaryAction.href || "#"}
              className="gcc-v2-btn-cta-secondary"
              onClick={handleSecondaryClick}
            >
              {content.secondaryAction.label}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
