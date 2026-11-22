// src/components/Public/PublicPrsnUttar.jsx
export default function PublicPrsnUttar({
  id = "",
  dataTestId,
  ariaLabel,
  className = "",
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

  const formattedHeading = heading
    ? heading.startsWith("Prsn Uttar:")
      ? heading
      : `Prsn Uttar: ${heading}`
    : "";

  return (
    <section
      id={sectionId}
      className={`pub-prsn-section ${className}`.trim()}
      aria-label={ariaLabel}
      data-testid={dataTestId}
    >
      {formattedHeading && (
        <HeadingTag className="pub-prsn-title">
          {formattedHeading}
        </HeadingTag>
      )}

      <div className="pub-prsn-grid">
        {qaPairs.map((qa, i) => (
          <article key={qa.id || i} className="pub-prsn-card">
            <p className="pub-prsn-question">
              <span className="pub-prsn-prefix">Q:</span> {qa.question}
            </p>
            <div className="pub-prsn-answer">
              <span className="pub-prsn-prefix">A:</span>{" "}
              {typeof qa.answer === "string" ? (
                <span className="pub-prsn-answer-text">{qa.answer}</span>
              ) : (
                <div className="pub-prsn-answer-text">{qa.answer}</div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}