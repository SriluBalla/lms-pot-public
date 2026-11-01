// components/Course/Columns.jsx
import "@styles/Base/Colors.css";
import "@styles/Course/Column.css";
import React, { useId } from "react";

// Standard LMS Color Palette mapping
const PALETTE = {
  red: { accent: "#ef4444", bg: "#fffcfc", border: "#fecdd3" },
  green: { accent: "#10b981", bg: "#fafff5", border: "#d3f9d8" },
  blue: { accent: "#0a8bb7", bg: "#f0f9ff", border: "#bae6fd" },
  yellow: { accent: "#f59e0b", bg: "#fffbeb", border: "#fde68a" },
  purple: { accent: "#8b5cf6", bg: "#faf5ff", border: "#e9d5ff" },
  brown: { accent: "#78350f", bg: "#fefce8", border: "#fde047" },
};

function resolveColumnTheme(col) {
  const cls = (col.colorClass || "").toLowerCase();
  const title = (col.title || "").toLowerCase();

  if (cls.includes("red-c") || title.includes("legacy") || title.includes("avoid")) {
    return PALETTE.red;
  }
  if (cls.includes("green-c") || title.includes("standard") || title.includes("required")) {
    return PALETTE.green;
  }
  if (cls.includes("yellow-c") || cls.includes("amber-c")) {
    return PALETTE.yellow;
  }
  if (cls.includes("purple-c") || cls.includes("violet-c")) {
    return PALETTE.purple;
  }
  if (cls.includes("brown-c")) {
    return PALETTE.brown;
  }
  return PALETTE.blue;
}

export default function HeroColumn({
  id = "",
  heading,
  headingLevel = "h3",
  columns = [],
  colorClass = "lite-blue",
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

  const titleClasses = [
    "hero-heading-title",
    `hero-heading-title--${HeadingTag}`,
  ].join(" ");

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

  // When count > 3, flag grid as 2x2 layout
  const gridLayoutClass = columns.length > 3 ? "cols-grid-2" : `cols-${columns.length}`;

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

        <div className={`comparison-columns ${gridLayoutClass}`}>
          {columns.map((col, idx) => {
            const theme = resolveColumnTheme(col);
            const isStandard = col.colorClass?.includes("green-c") || col.title?.includes("Required");
            const displayContent = col.content ? col.content : renderItems(col);

            const cardStyle = {
              display: "flex",
              flexDirection: "column",
              padding: "2rem",
              borderRadius: "16px",
              position: "relative",
              backgroundColor: theme.bg,
              border: `1px solid ${theme.border}`,
              boxShadow: isStandard ? "0 10px 30px -10px rgba(16, 185, 129, 0.15)" : "none",
              transition: "transform 0.2s ease",
            };

            return (
              <div key={idx} className={`column ${col.colorClass || ""}`} style={cardStyle}>
                {/* Top colored accent indicator */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "6px",
                    borderRadius: "16px 16px 0 0",
                    backgroundColor: theme.accent,
                  }}
                />

                {col.title && (
                  <h4
                    style={{
                      color: theme.accent,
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
                    opacity: 0.6,
                    color: theme.accent,
                  }}
                >
                  {col.badgeText || (isStandard ? "Standard Truth" : "Supporting Element")}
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