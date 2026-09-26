// HeroPrinciple.jsx (UPDATED)
import "@styles/Course/Hero_Cool.css";

export default function HeroPrinciple({
  id = "",
  dataTestId,
  ariaLabel,
  className = "",
  colorClass = "",
  heading,
  headingLevel = "h2",
  principles = [], // [{ title, subtitle?, content, list? }]
  listAs = "ul", // "ul" | "p"
}) {
  const HeadingTag = (() => {
    const s = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "");
    return `h${s || 2}`;
  })();

  const sectionId = id || undefined;
  const headingId = heading ? `${sectionId || "principles"}-heading` : undefined;

  return (
    <section
      id={sectionId}
      className={`hero-container ${colorClass} ${className}`.trim()}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={dataTestId} 
    >
      {heading && <HeadingTag id={headingId} className="title">{heading}</HeadingTag>}

      {principles.map((item, index) => (
        <div className="principle" key={index}>
          <h3>{item.title}</h3>
          {item.subtitle && <h4>{item.subtitle}</h4>}
          {item.content}
          {item.list && (
            listAs === "p" ? (
              <div className="principle-points">
                {item.list.map((point, i) => (
                  <div key={i} className="principle-point">{point}</div>
                ))}
              </div>
            ) : (
              <ul>
                {item.list.map((point, i) => <li key={i}>{point}</li>)}
              </ul>
            )
          )}
        </div>
      ))}
    </section>
  );
}
