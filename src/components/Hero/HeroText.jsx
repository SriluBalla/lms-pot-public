// HeroText.jsx (UPDATED & FIXED)
import "@styles/Course/Hero_Cool.css";
import { useId } from "react";

function toSlug(s) {
  return String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-") || "section";
}

export default function HeroText({
  id = "",
  dataTestId,
  ariaLabel,
  className = "",
  colorClass = "",            // ✅ was missing but referenced in className
  heading,
  headingLevel = "h2",
  listItems = [],
  listAs = "ul",              // "ul" | "p"
  poemLines = [],
  textBody = [],
  children,
}) {
  // Validate heading level 1–6; fallback to h2
  const lvl = String(headingLevel).replace(/[^\d]/g, "");
  const HeadingTag = `h${lvl && +lvl >= 1 && +lvl <= 6 ? lvl : "2"}`;

  // Generate unique, stable ids
  const uid = useId();
  const base = id || (heading ? toSlug(heading) : "text-hero");
  const sectionId = id || `${base}-${uid}`;          // unique even for same heading text
  const headingId = heading ? `${sectionId}-heading` : undefined;

  // Validate listAs
  const renderAsParagraphs = String(listAs).toLowerCase() === "p";

  return (
    <section
      id={sectionId}
      className={`pad ${colorClass} ${className}`.trim()}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      role={ariaLabel ? "region" : undefined}
      data-testid={dataTestId}
    >
      <div className="hero-text">
        {heading && (
          <HeadingTag id={headingId} className="title">
            {heading}
          </HeadingTag>
        )}

        {listItems?.length > 0 &&
          (renderAsParagraphs ? (
            <div className="manifesto-points">
                  {listItems.map((item, index) => (
                    <div key={`${sectionId}-li-${index}`} className="manifesto-point">
                      {item}
                    </div>
                  ))}
            </div>
          ) : (
            <ul className="manifesto-points">
              {listItems.map((item, index) => (
                <li key={`${sectionId}-li-${index}`}>{item}</li>
              ))}
            </ul>
          ))}

        {poemLines?.length > 0 && (
          <div className="manifesto-poem bgPoem">
            {poemLines.map((line, index) => (
              <div key={`${sectionId}-poem-${index}`} className="poem-line">{line}</div>
            ))}
          </div>
        )}

        {textBody?.length > 0 && (
          <div className="hero-text-body">
            {textBody.map((para, idx) => (
              <div key={`${sectionId}-para-${idx}`} className="hero-para">{para}</div>
            ))}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
