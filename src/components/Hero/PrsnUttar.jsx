// src/components/Hero/PrsnUttar.jsx
import "@styles/Course/Hero_Cool.css"; // reuse same base styles

export default function PrsnUttar({
  id = "",
  dataTestId,
  ariaLabel,
  className = "",
  colorClass = "prsn", // default for Q&A
  qaPairs = [], // [{ question: "?", answer: "..." }]
  heading = "", // new: topic heading
  headingLevel = "h3", // default heading level
}) {
  const sectionId = id || undefined;
  const HeadingTag = (() => {
    const s = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "");
    return `h${s || 2}`;
  })();

  return (
    <section
      id={sectionId}
      className={`hero-container ${colorClass} ${className}`.trim()}
      aria-label={ariaLabel}
      data-testid={dataTestId}
    >
      {heading && (
        <HeadingTag className="title">
          Prsn Uttar — {heading}
        </HeadingTag>
      )}

      <div className="qa-wrap">
        {qaPairs.map((qa, i) => (
          <div key={i} className="qa-block mb-4">
            <p className="qa-question">
              <strong>Question:</strong> {qa.question}
            </p>
            <div className="qa-answer">
              <strong>Answer:</strong>
              <span className="qa-answer-body">{qa.answer}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
