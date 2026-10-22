// components/lms/CheckCaseTemplate.jsx
import "@styles/Course/Tables.css";
import React, { useId } from "react";

const CHECK_CASE_HEADERS = [
  { label: "Action Step", accessor: "action" },
  { label: "Expected Result", accessor: "expected" },
  { label: "Data / Image", accessor: "data" },
];

function removeStrongTags(node) {
  if (node == null) return null;

  if (typeof node === "string" || typeof node === "number" || typeof node === "boolean") {
    return node;
  }

  if (Array.isArray(node)) {
    return node.map((child, index) => {
      const unnested = removeStrongTags(child);
      if (React.isValidElement(unnested) && unnested.key == null) {
        return React.cloneElement(unnested, { key: index });
      }
      return unnested;
    });
  }

  if (React.isValidElement(node)) {
    if (node.type === "strong" || node.type === "b") {
      const inner = removeStrongTags(node.props?.children);
      return <React.Fragment>{inner}</React.Fragment>;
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

export default function CheckCaseTemplate({
  id = "",
  heading = "",
  headingLevel = "h3",
  rows = [],
  colorClass = "check-case",
  caption,
  captionHidden = false,
  ariaLabel,
  className = "",
  rowHeaderIndex = null,
  getRowKey,
  getRowClass,
  dataTestId,
  children,
  ...rest
}) {
  const generatedId = useId();

  const formattedHeading = heading
    ? heading.startsWith("Check Case: ")
      ? heading
      : `Check Case: ${heading}`
    : "Check Case: ";

  const keys = CHECK_CASE_HEADERS.map((h) => h.accessor);

  const normalizedRows = rows.map((row) => {
    if (Array.isArray(row)) return row;
    return keys.map((k) => row?.[k]);
  });

  const headingLevelNum = String(headingLevel).replace(/[^1-6]/g, "") || "2";
  const HeadingTag = `h${headingLevelNum}`;

  const baseId = id || (formattedHeading ? `${slugify(formattedHeading)}-table` : `table-${generatedId}`);
  const headingId = formattedHeading ? `${baseId}-heading` : undefined;
  const captionId = caption ? `${baseId}-caption` : undefined;

  const containerClasses = [
    "course-container",
    "course-table-section",
    colorClass,
    className,
  ].filter(Boolean).join(" ");

  const titleClasses = [
    "hero-heading-title",
    `hero-heading-title--${HeadingTag}`,
  ].join(" ");

  return (
    <section
      id={baseId}
      className={containerClasses}
      aria-label={ariaLabel}
      aria-labelledby={!ariaLabel && headingId ? headingId : undefined}
      data-testid={dataTestId}
      {...rest}
    >
      <div className="hero-table-inner">
        {formattedHeading && (
          <HeadingTag id={headingId} className={titleClasses}>
            {formattedHeading}
          </HeadingTag>
        )}

        <div className="table-responsive">
          <table
            className="table__el"
            aria-describedby={captionId}
            aria-colcount={CHECK_CASE_HEADERS.length}
            aria-rowcount={normalizedRows.length}
          >
            {caption && (
              <caption id={captionId} className={captionHidden ? "sr-only" : undefined}>
                {caption}
              </caption>
            )}

            <thead>
              <tr>
                {CHECK_CASE_HEADERS.map((h) => (
                  <th key={h.accessor} scope="col">
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {normalizedRows.map((cells, rIdx) => {
                const rowKey = getRowKey ? getRowKey(rows[rIdx], rIdx) : `r-${rIdx}`;
                const trClasses = getRowClass ? getRowClass(rows[rIdx], rIdx) : undefined;

                return (
                  <tr key={rowKey} className={trClasses}>
                    {cells.map((cell, cIdx) => {
                      const header = CHECK_CASE_HEADERS[cIdx];
                      const rawContent = cell ?? null;
                      const content = cIdx === 0 ? removeStrongTags(rawContent) : rawContent;

                      const cellProps = {
                        key: `c-${rowKey}-${cIdx}`,
                        "data-label": header.label,
                      };

                      if (rowHeaderIndex === cIdx) {
                        return (
                          <th scope="row" {...cellProps}>
                            {content}
                          </th>
                        );
                      }
                      return <td {...cellProps}>{content}</td>;
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {children && <div className="hero-table-footer">{children}</div>}
      </div>
    </section>
  );
}

function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}