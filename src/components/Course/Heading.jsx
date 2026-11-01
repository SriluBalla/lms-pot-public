import "@styles/Course/Hero.css";
import React, { useId } from "react";

export default function Heading({
  id = "",
  heading = "",
  headingLevel = "h2",
  icon,
  tag,
  description,
  align = "center", // "left" | "center" | "right"
  colorClass = "",
  className = "",
  dataTestId,
  ariaLabel,
  ...rest
}) {
  const generatedId = useId();

  // Normalize to valid semantic tags h1..h6
  const tagNum = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "") || "1";
  const HeadingTag = `h${tagNum}`;

  const sectionId = id || undefined;
  const headingId = heading ? `${sectionId || generatedId}-heading` : undefined;

  const validAlignments = ["left", "center", "right"];
  const safeAlign = validAlignments.includes(align) ? align : "center";

  const containerClasses = [
    "hero-heading-block",
    `hero-heading--align-${safeAlign}`,
    colorClass,
    className,
  ].filter(Boolean).join(" ");

  const titleClasses = [
    "hero-heading-title",
    `hero-heading-title--${HeadingTag}`,
  ].join(" ");

  return (
    <section
      id={sectionId}
      className={containerClasses}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={dataTestId}
      {...rest}
    >
      {tag && <span className="hero-heading-tag">{tag}</span>}

      {heading && (
        <HeadingTag id={headingId} className={titleClasses}>
          {icon && <span className="hero-heading-icon" aria-hidden="true">{icon} </span>}
          {heading}
        </HeadingTag>
      )}

      {description && (
        <div className="hero-heading-desc">
          {typeof description === "string" ? <p>{description}</p> : description}
        </div>
      )}
    </section>
  );
}