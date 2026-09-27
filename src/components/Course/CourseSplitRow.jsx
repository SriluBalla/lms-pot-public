import { useId } from "react";
import "@styles/Course/Course.css";

function toValidHeading(level) {
  const n = parseInt(String(level).replace(/[^\d]/g, ""), 10);
  return `h${n >= 1 && n <= 6 ? n : 2}`;
}

export default function CourseSplitRow({
  imageSrc = "",
  imageAlt = "",
  imageHref,
  heading,
  headingLevel = "h2",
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
  const base = id || (heading ? heading.toLowerCase().replace(/\s+/g, "-") : "course-split-row");
  const sectionId = id || `${base}-${uid}`;
  const headingId = heading ? `${sectionId}-heading` : undefined;

  const Media = (
    <div className="course-split-media">
      {imageHref ? (
        <a href={imageHref} className="course-split-media-link" aria-label={imageAlt}>
          <img src={fullImageSrc} alt={imageAlt} className="course-split-img" loading="lazy" />
        </a>
      ) : (
        <img src={fullImageSrc} alt={imageAlt} className="course-split-img" loading="lazy" />
      )}
    </div>
  );

  const Copy = (
    <div className="course-split-copy">
      {heading && (
        <HeadingTag id={headingId} className="course-split-title">
          {imageHref ? (
            <a href={imageHref} className="course-split-heading-link">
              {heading}
            </a>
          ) : (
            heading
          )}
        </HeadingTag>
      )}
      <div className="course-split-text-body">{children}</div>
    </div>
  );

  return (
    <section
      id={sectionId}
      className={`course-split-card ${colorClass} ${className}`.trim()}
      data-media-pos={imagePosition}
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={dataTestId}
    >
      <div className={`course-split-grid course-split-${imagePosition === "left" ? "left" : "right"}`}>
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