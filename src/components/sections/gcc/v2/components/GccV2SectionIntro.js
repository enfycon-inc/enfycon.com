export default function GccV2SectionIntro({
  eyebrow,
  title,
  description,
  as = "h2",
  className = "",
  titleClassName = "",
  descriptionClassName = "",
  animationClassName = "wow fadeInUp",
  delay = "0.1s",
}) {
  const HeadingTag = as;
  const descriptions = Array.isArray(description)
    ? description.filter(Boolean)
    : description
      ? [description]
      : [];

  return (
    <div
      className={[className, animationClassName].filter(Boolean).join(" ")}
      data-wow-delay={delay}
    >
      {eyebrow ? <span className="gcc-v2-label">{eyebrow}</span> : null}
      {title ? <HeadingTag className={titleClassName}>{title}</HeadingTag> : null}
      {descriptions.map((item, index) => (
        <p key={`${item}-${index}`} className={descriptionClassName}>
          {item}
        </p>
      ))}
    </div>
  );
}
