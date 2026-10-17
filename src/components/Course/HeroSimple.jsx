// src/components/Course/HeroSimple.jsx
import "@styles/Course/Hero.css";
import { useId } from "react";
import { Link } from "react-router-dom";

function toValidHeading(level) {
  const n = parseInt(String(level).replace(/[^\d]/g, ""), 10);
  return `h${n >= 1 && n <= 6 ? n : 2}`;
}

export default function HeroSimple({
  imageSrc = "",
  imageAlt = "",
  imageHref,
  heading,
  headingLevel = "h2",
  text,
  children,
  imagePosition = "right",
  colorClass = "",
  className = "",
  ariaLabel,
  dataTestId,
  id = "",
}) {
  const fullImageSrc = `${import.meta.env.BASE_URL}${imageSrc}`;
  const uid = useId();
  const HeadingTag = toValidHeading(headingLevel);
  const base = id || (heading ? heading.toLowerCase().replace(/\s+/g, "-") : "simple-feature");
  const sectionId = id || `${base}-${uid}`;
  const headingId = heading ? `${sectionId}-heading` : undefined;

  const Media = (
    <div className="sf-media">
      {imageHref ? (
        <Link to={imageHref} className="sf-media-link" aria-label={imageAlt}>
          <img src={fullImageSrc} alt={imageAlt} className="sf-img" loading="lazy" />
        </Link>
      ) : (
        <img src={fullImageSrc} alt={imageAlt} className="sf-img" loading="lazy" />
      )}
    </div>
  );

  const Copy = (
    <div className="sf-copy">
      {heading && (
        <HeadingTag id={headingId} className="sf-title">
          {imageHref ? (
            <Link to={imageHref} className="sf-heading-link">
              {heading}
            </Link>
          ) : (
            heading
          )}
        </HeadingTag>
      )}
      {text && <p className="sf-text">{text}</p>}
      {children}
    </div>
  );

  return (
    <section
      id={sectionId}
      className={`sf ${colorClass} ${className}`.trim()}
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={dataTestId}
    >
      <div className={`sf-grid sf-${imagePosition === "left" ? "left" : "right"}`}>
        {imagePosition === "left" ? (
          <>
            {Media}
            {Copy}
          </>
        ) : (
          <>
            {Copy}
            {Media}
          </>
        )}
      </div>
    </section>
  );
}