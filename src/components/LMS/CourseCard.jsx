import "@styles/Hero/Hero_Simple.css";
import { useId } from "react";
import { useNavigate } from "react-router-dom";

function toValidHeading(level) {
  const n = parseInt(String(level).replace(/[^\d]/g, ""), 10);
  return `h${n >= 1 && n <= 6 ? n : 2}`;
}

export default function CourseCard({
  imageSrc,
  imageAlt,
  path, // The destination URL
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
  const navigate = useNavigate();
  const uid = useId();

  // Handle Base URL logic (External vs Local)
  const fullImageSrc = imageSrc?.startsWith("http")
    ? imageSrc
    : `${import.meta.env.BASE_URL}${imageSrc}`;

  const HeadingTag = toValidHeading(headingLevel);
  const base = id || (heading ? heading.toLowerCase().replace(/\s+/g, "-") : "course-card");
  const sectionId = id || `${base}-${uid}`;
  const headingId = heading ? `${sectionId}-heading` : undefined;

  // Unified Click Handler
  const handleNavigation = () => {
    if (path) {
      navigate(path);
    }
  };

  const Media = (
    <div
      className="sf-media clickable-area"
      onClick={handleNavigation}
      role="button"
      tabIndex={0}
      aria-label={`Go to ${heading}`}
    >
      <img src={fullImageSrc} alt={imageAlt} className="sf-img" loading="lazy" />
    </div>
  );

  const Copy = (
    <div className="sf-copy">
      {heading && (
        <HeadingTag
          id={headingId}
          className="sf-title clickable-text"
          onClick={handleNavigation}
        >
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