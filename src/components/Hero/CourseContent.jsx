import "@styles/Course/Hero_Cool.css";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function CourseContent({
  id = "",
  dataTestId, 
  ariaLabel,
  className = "",
  imageSrc = "",
  imageAlt = "",
  imagePosition = "right",
  colorClass = "course-color",
  heading = "",
  headingLevel = "h2",
  
  children,
}) {
    const fullImageSrc = `${import.meta.env.BASE_URL}${imageSrc}`;
  const isLeft = imagePosition === "left";
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const HeadingTag = (() => {
    const s = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "");
    return `h${s || 2}`;
  })();

  const sectionId = id || undefined;
  const headingId = heading ? `${sectionId || "course"}-heading` : undefined;

  return (
    <section
      id={sectionId}
      className={`hero-container ${colorClass} ${className}`.trim()}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={dataTestId} 
    >
      {heading && React.createElement(HeadingTag, { id: headingId, className: "title" }, heading)}

      <div className="hero-wrap-content-container">
        {fullImageSrc && (
          <div className={`hero-image-float ${isLeft ? "float-left" : "float-right"}`}>
            <figure>
                <img
                  className="hero-floated-img rounded-lg w-full"
                  src={fullImageSrc}
                  alt={imageAlt}
                  onClick={() => setIsOpen(true)}
                />
              
              {imageAlt && <figcaption className="hero-caption">{imageAlt}</figcaption>}
            </figure>
          </div>
        )}

        {isOpen && createPortal(
          <div className="img-zoom-overlay" onClick={() => setIsOpen(false)}>
            <div className="img-zoom-inner">
              <img className="img-zoom-content" src={fullImageSrc} alt={imageAlt} onClick={(e) => e.stopPropagation()} />
              <div className="img-zoom-tooltip">Click outside to close the image</div>
            </div>
          </div>,
          document.body
        )}

        <div className="hero-course-content">{children}</div>
      </div>
    </section>
  );
}
