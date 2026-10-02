import "@styles/Course/Hero.css";
import React, { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

export default function CourseContent({
  id = "",
  dataTestId,
  ariaLabel,
  tag,
  icon,
  className = "",
  imageSrc = "",
  imageAlt = "",
  imagePosition = "right",
  colorClass = "course-color",
  heading = "",
  headingLevel = "h3",
  children,
  ...rest
}) {
  const generatedId = useId();
  const [isOpen, setIsOpen] = useState(false);

  const isLeft = imagePosition === "left";
  const fullImageSrc = imageSrc
    ? (imageSrc.startsWith("http://") || imageSrc.startsWith("https://")
      ? imageSrc
      : `${import.meta.env.BASE_URL}${imageSrc.replace(/^\/+/, "")}`)
    : "";

  const handleClose = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, handleClose]);

  const headingLevelNum = String(headingLevel).replace(/[^1-6]/g, "") || "2";
  const HeadingTag = `h${headingLevelNum}`;

  const sectionId = id || undefined;
  const headingId = heading ? `${sectionId || generatedId}-heading` : undefined;

  const containerClasses = [
    "hero-container",
    colorClass,
    className,
  ].filter(Boolean).join(" ");

  const titleClasses = [
    "hero-heading-title",
    `hero-heading-title--${HeadingTag}`,
  ].join(" ");

  const imageFloatClasses = [
    "hero-image-float",
    isLeft ? "float-left" : "float-right",
  ].filter(Boolean).join(" ");

  return (
    <section
      id={sectionId}
      className={containerClasses}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && headingId ? headingId : undefined}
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

      <div className="hero-wrap-content-container">
        {fullImageSrc && (
          <div className={imageFloatClasses}>
            <figure>
              <img
                className="hero-floated-img"
                src={fullImageSrc}
                alt={imageAlt}
                onClick={() => setIsOpen(true)}
              />
              {imageAlt && <figcaption className="hero-caption">{imageAlt}</figcaption>}
            </figure>
          </div>
        )}

        <div className="hero-course-content">{children}</div>

        {isOpen && typeof document !== "undefined" && createPortal(
          <div
            className="img-zoom-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={imageAlt || "Enlarged preview"}
            onClick={handleClose}
          >
            <div className="img-zoom-inner">
              <img
                className="img-zoom-content"
                src={fullImageSrc}
                alt={imageAlt}
                onClick={(e) => e.stopPropagation()}
              />
              <div className="img-zoom-tooltip">Click outside or press Esc to close</div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
}