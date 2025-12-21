// components/Hero/HeroColumn.jsx
import "@styles/Body/Colors.css";
import "@styles/Hero/Column.css";
import React from "react";

/**
 * HeroColumn (modern API only)
 * Props:
 *  - id?: string
 *  - dataTestId?: string
 *  - ariaLabel?: string
 *  - className?: string
 *  - heading?: string
 *  - headingLevel?: "h1"|"h2"|"h3"|"h4"|"h5"|"h6" (default "h3")
 *  - colorClass?: string            // section-level accent
 *  - maxColumns?: number            // default 4
 *  - notes?: React.ReactNode        // optional note below columns
 *  - columns: Array<
 *      | React.ReactNode
 *      | {
 *          /** Optional title shown above the column *\/
 *          title?: React.ReactNode,
 *          /** Main content. If omitted and `items` is provided, a list is rendered *\/
 *          content?: React.ReactNode,
 *          /** Render a list from an array of items (strings or ReactNodes) *\/
 *          items?: Array<React.ReactNode | string>,
 *          /** List tag to use for `items` ("ul" | "ol" | "p"). Default: "ul" *\/
 *          itemsAs?: "ul" | "ol" | "p",
 *          /** Props passed to the list element (e.g., { className: "tight" }) *\/
 *          listProps?: React.HTMLAttributes<HTMLUListElement | HTMLOListElement | HTMLParagraphElement>,
 *          /** Optional list marker style for CSS: "check" | "cross" | "dash" | "none" *\/
 *          marker?: "check" | "cross" | "dash" | "none",
 *          /** Optional per-item className resolver: (item, index) => string *\/
 *          itemClassName?: (item: React.ReactNode | string, index: number) => string,
 *          /** Heading tag for the column title *\/
 *          titleTag?: "h2"|"h3"|"h4"|"h5"|"h6",
 *          /** Per-column classes *\/
 *          className?: string,
 *          /** Per-column accent/tint *\/
 *          colorClass?: string
 *        }
 *    >
 */
export default function HeroColumn({
  id = "",
  dataTestId,
  ariaLabel,
  className = "",
  heading,
  headingLevel = "h3",
  columns = [],
  colorClass = "course-color",
  maxColumns = 4,
  notes,
}) {
  const HeadingTag = (() => {
    const s = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "");
    return `h${s || 3}`;
  })();

  // Helper to render items as a semantic list or paragraph group
  const renderItems = ({
    items = [],
    itemsAs = "ul",
    listProps,
    marker = "none",
    itemClassName,
  }) => {
    if (!items || items.length === 0) return null;

    const markerClass =
      marker && marker !== "none" ? `hc-marker hc-marker-${marker}` : "";

    if (itemsAs === "p") {
      // Render as multiple paragraphs (useful for short blurbs)
      return (
        <div className={["hc-list hc-list-p", listProps?.className].filter(Boolean).join(" ")} {...listProps}>
          {items.map((it, idx) => (
            <p key={idx} className={itemClassName ? itemClassName(it, idx) : undefined}>
              {it}
            </p>
          ))}
        </div>
      );
    }

    const ListTag = itemsAs === "ol" ? "ol" : "ul";
    return (
      <ListTag
        role="list"
        className={[
          "hc-list",
          itemsAs === "ol" ? "hc-list-ol" : "hc-list-ul",
          markerClass,
          listProps?.className || "",
        ]
          .join(" ")
          .trim()}
        {...listProps}
      >
        {items.map((it, idx) => (
          <li key={idx} className={itemClassName ? itemClassName(it, idx) : undefined}>
            {it}
          </li>
        ))}
      </ListTag>
    );
  };

  // Normalize each column to object shape
  const normalized = (columns || []).map((col) => {
    // Allow passing plain ReactNode as shorthand: columns={[<p/>, <ul/>]}
    if (React.isValidElement(col) || typeof col !== "object" || col === null) {
      return { content: col };
    }
    const {
      title,
      content,
      className: colClassName,
      titleTag,
      colorClass: colColorClass,
      // New list-related inputs
      items,
      itemsAs,
      listProps,
      marker,
      itemClassName,
    } = col;

    const TitleTag =
      typeof titleTag === "string" && /^h[2-6]$/i.test(titleTag)
        ? titleTag.toLowerCase()
        : "h4";

    // If content is not provided but items are, create content via renderItems
    const computedContent =
      content !== undefined && content !== null
        ? content
        : renderItems({ items, itemsAs, listProps, marker, itemClassName });

    return {
      title,
      content: computedContent,
      className: colClassName,
      TitleTag,
      colorClass: colColorClass,
    };
  });

  // Enforce column cap for stability
  let columnsToRender = normalized;
  if (normalized.length > maxColumns) {
    console.warn(
      `[HeroColumn] Received ${normalized.length} columns; rendering only the first ${maxColumns}.`
    );
    columnsToRender = normalized.slice(0, maxColumns);
  }

  const sectionId = id || undefined;
  const headingId = heading ? `${sectionId || "columns"}-heading` : undefined;

  return (
    <section
      id={sectionId}
      className={`hero-container ${colorClass} ${className}`.trim()}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && heading ? headingId : undefined}
      data-testid={dataTestId}
    >
      <div className="comparison-item">
        {heading && (
          <HeadingTag id={headingId} className="title">
            {heading}
          </HeadingTag>
        )}

        <div className={`comparison-columns cols-${columnsToRender.length}`.trim()}>
          {columnsToRender.map((col, idx) => {
            const TitleTag = col.TitleTag || "h4";
            return (
              <div
                key={idx}
                className={[
                  "column",
                  col.className || "",
                  col.colorClass || "",
                ]
                  .join(" ")
                  .trim()}
              >
                {col.title ? (
                  <>
                    <TitleTag className="column-title">{col.title}</TitleTag>
                    <div className="column-content">{col.content}</div>
                  </>
                ) : (
                  <div className="column-content">{col.content}</div>
                )}
              </div>
            );
          })}
        </div>

        {notes && <div className="scope-summary">{notes}</div>}
      </div>
    </section>
  );
}
