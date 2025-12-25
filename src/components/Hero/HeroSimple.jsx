import "@styles/Hero/Hero_Simple.css"; // add the CSS below
import { useId } from "react";

function toValidHeading(level) {
  const n = parseInt(String(level).replace(/[^\d]/g, ""), 10);
  return `h${n >= 1 && n <= 6 ? n : 2}`;
}

/**
 * SimpleFeature — a minimal 50/50 image + text promo block.
 *
 * Props:
 * - imageSrc       (string, required)
 * const isExternal = imgSrc.startsWith('http');
const fullImageSrc = isExternal ? imgSrc : `${import.meta.env.BASE_URL}${imgSrc}`;
 * - imageAlt       (string, required)
 * - imageHref      (string, optional)  // makes image clickable
 * - heading        (string, optional)
 * - headingLevel   (1-6 | "h1"-"h6", default "h2")
 * - text           (string, optional)  // short copy
 * - children       (node, optional)    // if you want custom JSX instead of 'text'
 * - imagePosition  ("left" | "right", default "right")
 * - colorClass     (string, optional)  // reuse your palette classes
 * - className      (string, optional)
 * - ariaLabel      (string, optional)  // if provided, section gets role="region"
 * - dataTestId     (string, optional)
 */
export default function HeroSimple({
  imageSrc,
  imageAlt,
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
        <a href={imageHref} className="sf-media-link" aria-label={imageAlt}>
          <img src={fullImageSrc} alt={imageAlt} className="sf-img" loading="lazy" />
        </a>
      ) : (
        <img src={fullImageSrc} alt={imageAlt} className="sf-img" loading="lazy" />
      )}
    </div>
  );

  const Copy = (
    <div className="sf-copy">
      {heading && (
        <HeadingTag id={headingId} className="sf-title">
          {heading}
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
