import "@styles/Course/Hero_Cool.css";

export default function HeroHeading({
  id = "",
  heading = "",
  headingLevel = "h1",
  description,
  align = "center", // "left" | "center" | "right"
  colorClass = "",
  className = "",
}) {
  // normalize to h1..h6 (same as CourseContent)
  const tagNum =
    String(headingLevel).toLowerCase().replace(/[^1-6]/g, "") || "1";
  const HeadingTag = `h${tagNum}`;

  const textAlign = ["left", "center", "right"].includes(align)
    ? align
    : "center";

  // Flex-centering ensures blocks like <ul> look centered too.
  const descStyle =
    textAlign === "center"
      ? {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          width: "100%",
        }
      : { textAlign: textAlign, width: "100%" };

  return (
    <section id={id} className={`hero-container ${colorClass} ${className}`}>
      {heading && (
        <HeadingTag className="title" style={{ textAlign: textAlign }}>
          {heading}
        </HeadingTag>
      )}

      {description && (
        <div className="hero-heading-desc" style={descStyle}>
          {description}
        </div>
      )}
    </section>
  );
}
