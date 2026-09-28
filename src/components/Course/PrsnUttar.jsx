// src/components/Course/PrsnUttar.jsx
import "@styles/Course/PrsnUttar.css";

export default function PrsnUttar({
  id = "",
  dataTestId,
  ariaLabel,
  className = "",
  colorClass = "prsn",
  qaPairs = [],
  heading = "",
  headingLevel = "h3",
}) {
  const sectionId = id || undefined;
  const HeadingTag = (() => {
    const s = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "");
    return `h${s || 3}`;
  })();

  if (!Array.isArray(qaPairs) || qaPairs.length === 0) {
    return null;
  }

  // Prepend "Prsn Uttar: " if not already present in the string
  const formattedHeading = heading
    ? heading.startsWith("Prsn Uttar:")
      ? heading
      : `Prsn Uttar: ${heading}`
    : "";

  return (
    <section
      id={sectionId}
      className={`prsn-uttar-section ${className}`.trim()}
      aria-label={ariaLabel}
      data-testid={dataTestId}
    >
      {formattedHeading && (
        <HeadingTag className="prsn-uttar-main-title">
          {formattedHeading}
        </HeadingTag>
      )}

      <div className="prsn-uttar-grid">
        {qaPairs.map((qa, i) => (
          <article key={qa.id || i} className={`prsn-card ${colorClass}`}>
            <h4 className="prsn-card-question">
              <span className="qa-prefix">Q:</span> {qa.question}
            </h4>
            <div className="prsn-card-answer">
              <span className="qa-prefix">A:</span>{" "}
              {typeof qa.answer === "string" ? (
                <span className="qa-answer-text">{qa.answer}</span>
              ) : (
                <div className="qa-answer-text">{qa.answer}</div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}