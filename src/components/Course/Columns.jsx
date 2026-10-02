// components/Course/Columns.jsx
import "@styles/Base/Colors.css";
import "@styles/Course/Column.css";
import React, { useId } from "react";

export default function HeroColumn({
  id = "",
  heading,
  headingLevel = "h3",
  columns = [],
  colorClass = "course-color",
  className = "",
  dataTestId,
  ariaLabel,
  notes,
  ...rest
}) {
  const generatedId = useId();
  const headingLevelNum = String(headingLevel).replace(/[^1-6]/g, "") || "3";
  const HeadingTag = `h${headingLevelNum}`;

  const sectionId = id || undefined;
  const headingId = heading ? `${sectionId || generatedId}-heading` : undefined;

  // Title classes sharing typography hierarchy with Heading & HeroTable
  const titleClasses = [
    "hero-heading-title",
    `hero-heading-title--${HeadingTag}`,
  ].join(" ");

  // Helper to render items
  const renderItems = (col) => {
    const { items = [], itemsAs = "ul", marker = "none" } = col;
    if (!items || items.length === 0) return null;

    const ListTag = itemsAs === "ol" ? "ol" : "ul";
    const markerClass = marker !== "none" ? `hc-marker hc-marker-${marker}` : "";

    return (
      <ListTag className={`hc-list ${markerClass}`.trim()}>
        {items.map((it, idx) => (
          <li key={idx}>{it}</li>
        ))}
      </ListTag>
    );
  };

  const containerClasses = [
    "hero-container",
    colorClass,
    className,
  ].filter(Boolean).join(" ");

  return (
    <section
      id={sectionId}
      className={containerClasses}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={dataTestId}
      {...rest}
    >
      <div className="comparison-item" style={{ width: "100%" }}>
        {heading && (
          <HeadingTag id={headingId} className={titleClasses}>
            {heading}
          </HeadingTag>
        )}

        <div
          className={`comparison-columns cols-${columns.length}`}
          style={{ display: "flex", gap: "2.5rem", marginTop: "2rem" }}
        >
          {columns.map((col, idx) => {
            const isStandard = col.colorClass?.includes("green-c");
            const isRequired = col.title?.includes("Required");

            const displayContent = col.content ? col.content : renderItems(col);

            const cardStyle = {
              flex: 1,
              display: "flex",
              flexDirection: "column",
              padding: "2rem",
              borderRadius: "16px",
              position: "relative",
              backgroundColor: isStandard || isRequired ? "#fafff5" : "#fffcfc",
              border: isStandard || isRequired ? "1px solid #d3f9d8" : "1px solid #eef2f6",
              boxShadow: isStandard || isRequired ? "0 10px 30px -10px rgba(56, 158, 13, 0.15)" : "none",
              transition: "transform 0.2s ease",
            };

            const accentColor = isStandard || isRequired ? "#389e0d" : "#4a90e2";

            return (
              <div key={idx} className={`column ${col.colorClass || ""}`} style={cardStyle}>
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "6px",
                    borderRadius: "16px 16px 0 0",
                    backgroundColor: accentColor,
                  }}
                />

                {col.title && (
                  <h4
                    style={{
                      color: accentColor,
                      fontSize: "1.25rem",
                      marginBottom: "1.5rem",
                      fontWeight: "700",
                    }}
                  >
                    {col.title}
                  </h4>
                )}

                <div className="column-content" style={{ flex: 1, color: "#444" }}>
                  {displayContent}
                </div>

                <div
                  style={{
                    marginTop: "1.5rem",
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05rem",
                    fontWeight: "800",
                    opacity: 0.5,
                    color: accentColor,
                  }}
                >
                  {isRequired || isStandard ? "Standard Truth" : "Supporting Element"}
                </div>
              </div>
            );
          })}
        </div>

        {notes && (
          <div
            className="scope-summary"
            style={{
              marginTop: "2rem",
              padding: "1rem",
              background: "#f8f9fa",
              borderRadius: "8px",
              fontSize: "0.9rem",
              textAlign: "center",
              border: "1px solid #eee",
            }}
          >
            <strong>Note:</strong> {notes}
          </div>
        )}
      </div>
    </section>
  );
}