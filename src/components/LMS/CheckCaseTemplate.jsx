// src/components/LMS/CheckCaseTemplate.jsx
import "@styles/Course/CheckCase.css";
import React, { memo, useId } from "react";

const CHECK_CASE_HEADERS = [
  { label: "Action Step", accessor: "action", colClass: "cc-grid__col-action", cellClass: "cc-cell--action" },
  { label: "Expected Result", accessor: "expected", colClass: "cc-grid__col-expected", cellClass: "cc-cell--expected" },
  { label: "Data / Image", accessor: "data", colClass: "cc-grid__col-data", cellClass: "cc-cell--data" },
];

function removeStrongTags(node) {
  if (node == null) return null;

  if (
    typeof node === "string" ||
    typeof node === "number" ||
    typeof node === "boolean"
  ) {
    return node;
  }

  if (Array.isArray(node)) {
    return node.map((child, index) => {
      const cleaned = removeStrongTags(child);
      if (React.isValidElement(cleaned) && cleaned.key == null) {
        return React.cloneElement(cleaned, { key: index });
      }
      return cleaned;
    });
  }

  if (React.isValidElement(node)) {
    if (node.type === "strong" || node.type === "b") {
      return (
        <React.Fragment>
          {removeStrongTags(node.props?.children)}
        </React.Fragment>
      );
    }

    if (node.props?.children) {
      return React.cloneElement(node, {
        ...node.props,
        children: removeStrongTags(node.props.children),
      });
    }

    return node;
  }

  return node;
}

function renderCellContent(content) {
  if (!content) return null;

  if (Array.isArray(content)) {
    return (
      <ul className="cc-cell-list">
        {content.map((item, idx) => (
          <li key={idx}>{renderCellContent(item)}</li>
        ))}
      </ul>
    );
  }

  if (typeof content === "object" && content.src) {
    return (
      <figure className="cc-figure">
        <img
          src={content.src}
          alt={content.alt || "Check Case Visual Reference"}
          className="cc-figure__img"
        />
        {content.caption && (
          <figcaption className="cc-figure__caption">
            {content.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return content;
}

function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function CheckCaseTemplate({
  id = "",
  heading = "",
  headingLevel = "h3",
  rows = [],
  className = "",
  ariaLabel,
  dataTestId,
  children,
  ...rest
}) {
  const generatedId = useId();

  // Strip redundant "Check Case: " prefix if passed since the badge renders it
  const cleanTitle = heading.replace(/^Check Case:\s*/i, "");

  const headingLevelNum = String(headingLevel).replace(/[^1-6]/g, "") || "3";
  const HeadingTag = `h${headingLevelNum}`;

  const baseId =
    id || (cleanTitle ? `cc-${slugify(cleanTitle)}` : `cc-${generatedId}`);
  const headingId = cleanTitle ? `${baseId}-heading` : undefined;

  const containerClasses = ["course-container", "cc-card", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={baseId}
      className={containerClasses}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && headingId ? headingId : undefined}
      data-testid={dataTestId}
      {...rest}
    >
      {/* Header Bar with Blueprint Badge + Monospace Check Case Name */}
      <header className="cc-card__header">
        <span className="cc-card__badge" aria-hidden="true">
          📐 Check Case
        </span>
        <HeadingTag id={headingId} className="cc-card__title">
          {cleanTitle}
        </HeadingTag>
      </header>

      {/* Dedicated White 3-Column Grid */}
      <div className="cc-card__table-wrap">
        <table
          className="cc-grid"
          aria-colcount={CHECK_CASE_HEADERS.length}
          aria-rowcount={rows.length}
        >
          <thead>
            <tr>
              {CHECK_CASE_HEADERS.map((h) => (
                <th key={h.accessor} scope="col" className={h.colClass}>
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rIdx) => {
              const cells = Array.isArray(row)
                ? row
                : CHECK_CASE_HEADERS.map((h) => row?.[h.accessor]);

              return (
                <tr key={`r-${rIdx}`}>
                  {cells.map((rawCell, cIdx) => {
                    const header = CHECK_CASE_HEADERS[cIdx];
                    const normalized = renderCellContent(rawCell ?? null);
                    const finalContent =
                      cIdx === 0 ? removeStrongTags(normalized) : normalized;

                    return (
                      <td
                        key={`c-${rIdx}-${cIdx}`}
                        data-label={header.label}
                        className={header.cellClass}
                      >
                        {finalContent}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {children && <footer className="cc-card__footer">{children}</footer>}
    </section>
  );
}

export default memo(CheckCaseTemplate);