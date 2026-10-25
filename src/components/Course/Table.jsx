// components/Course/HeroTable.jsx
import "@styles/Course/Tables.css";
import React, { useId } from "react";

export default function HeroTable({
  id = "",
  heading = "",
  headingLevel = "h3",
  headers = [],
  rows = [],
  accessors,
  colorClass = "lite-blue-r",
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

  if ((!Array.isArray(headers) || headers.length === 0) && !children) {
    return null;
  }

  const headerObjs = headers.map((h) =>
    typeof h === "string" ? { label: h } : h
  );

  const keys =
    Array.isArray(accessors) && accessors.length === headerObjs.length
      ? accessors
      : headerObjs.map((h, i) => {
          if (h.accessor) return h.accessor;
          if (typeof headers[i] === "string") return headers[i];
          return `col-${i}`;
        });

  const normalizedRows = rows.map((row) => {
    if (Array.isArray(row)) return row;
    return keys.map((k) => row?.[k]);
  });

  const headingLevelNum = String(headingLevel).replace(/[^1-6]/g, "") || "2";
  const HeadingTag = `h${headingLevelNum}`;

  const baseId = id || (heading ? `${slugify(heading)}-table` : `table-${generatedId}`);
  const headingId = heading ? `${baseId}-heading` : undefined;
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
        {heading && (
          <HeadingTag id={headingId} className={titleClasses}>
            {heading}
          </HeadingTag>
        )}

        <div className="table-responsive">
          <table
            className="table__el"
            aria-describedby={captionId}
            aria-colcount={headerObjs.length}
            aria-rowcount={normalizedRows.length}
          >
            {caption && (
              <caption id={captionId} className={captionHidden ? "sr-only" : undefined}>
                {caption}
              </caption>
            )}

            {headerObjs.length > 0 && (
              <thead>
                <tr>
                  {headerObjs.map((h, i) => {
                    const thClasses = [h.className, h.nowrap && "is-nowrap"]
                      .filter(Boolean)
                      .join(" ");

                    const style = {
                      ...(h.align ? { textAlign: h.align } : {}),
                      ...(h.width != null ? { width: toCssWidth(h.width) } : {}),
                    };

                    return (
                      <th
                        key={h.accessor || `h-${i}`}
                        scope="col"
                        style={Object.keys(style).length > 0 ? style : undefined}
                        className={thClasses || undefined}
                      >
                        {h.label}
                      </th>
                    );
                  })}
                </tr>
              </thead>
            )}

            <tbody>
              {normalizedRows.map((cells, rIdx) => {
                const rowKey = getRowKey ? getRowKey(rows[rIdx], rIdx) : `r-${rIdx}`;
                const trClasses = getRowClass ? getRowClass(rows[rIdx], rIdx) : undefined;

                return (
                  <tr key={rowKey} className={trClasses}>
                    {cells.map((cell, cIdx) => {
                      const header = headerObjs[cIdx];
                      const content = cell ?? null;

                      const cellClasses = [header?.className, header?.nowrap && "is-nowrap"]
                        .filter(Boolean)
                        .join(" ");

                      const inlineStyle = header?.align ? { textAlign: header.align } : undefined;

                      const cellProps = {
                        key: `c-${rowKey}-${cIdx}`,
                        "data-label": stripToText(header?.label),
                        style: inlineStyle,
                        className: cellClasses || undefined,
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

function stripToText(node) {
  if (node == null) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (React.isValidElement(node) && typeof node.props?.children === "string") {
    return node.props.children;
  }
  return "Column";
}

function toCssWidth(w) {
  return typeof w === "number" ? `${w}px` : String(w);
}