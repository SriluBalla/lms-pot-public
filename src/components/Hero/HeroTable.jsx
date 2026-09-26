import "@styles/Course/Tables.css";

/**
 * HeroTable
 * - id?: string
 * - heading?: string
 * - caption?: string
 * - captionHidden?: boolean
 * - ariaLabel?: string
 * - headers: Array<
 *     string |
 *     {
 *       label: React.ReactNode;
 *       accessor?: string;
 *       align?: "left" | "center" | "right";
 *       className?: string;
 *       width?: string | number;     // NEW: CSS width per column
 *       nowrap?: boolean;            // NEW: prevent wrap for short labels
 *     }
 *   >
 * - rows: Array<React.ReactNode[] | Record<string, React.ReactNode>>
 * - accessors?: string[]
 * - colorClass?: string
 * - className?: string
 * - responsive?: "stack" | "scroll"     // default: "stack"
 * - rowHeaderIndex?: number | null
 * - getRowKey?: (row: any, index: number) => string | number
 * - variant?: "default" | "cheatsheet"  // NEW
 * - dense?: boolean                      // NEW
 * - zebra?: boolean                      // NEW
 * - stickyHeader?: boolean               // NEW (effective in scroll mode)
 * - getRowClass?: (row: any, index: number) => string // NEW
 */
export default function HeroTable({
  id,
  heading = "",
  headers = [],
  rows = [],
  accessors,
  colorClass = "lite-blue-r",
  caption,
  captionHidden = false,
  ariaLabel,
  className = "",
  responsive = "stack",
  rowHeaderIndex = null,
  getRowKey,
  variant = "default",
  dense = false,
  zebra = false,
  stickyHeader = false,
  getRowClass,
}) {
  if (!headers.length) return null;

  const headerObjs = headers.map((h) =>
    typeof h === "string" ? { label: h } : h
  );

  const keys =
    accessors && accessors.length === headerObjs.length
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

  const getAlignStyle = (align) => (align ? { textAlign: align } : undefined);

  const sectionId = id || (heading ? `${slugify(heading)}-table` : undefined);
  const tableCaptionId = caption ? `${sectionId || "table"}-caption` : undefined;

  const sectionClasses = [
    "table",
    colorClass,
    className,
    `table--${responsive}`,
    `table--variant-${variant}`, // NEW
    dense ? "table--dense" : "",
    zebra ? "table--zebra" : "",
    stickyHeader ? "table--sticky" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={sectionClasses} id={sectionId}>
      {heading && <h3 id={`${sectionId}-heading`} className="center">{heading} </h3>}

      <div className="table-responsive">
        <table
          className="table__el"
          aria-label={ariaLabel}
          aria-labelledby={!ariaLabel && heading ? `${sectionId}-heading` : undefined}
          aria-describedby={caption ? tableCaptionId : undefined}
          aria-colcount={headerObjs.length}
          aria-rowcount={normalizedRows.length}
        >
          {caption && (
            <caption id={tableCaptionId} className={captionHidden ? "sr-only" : undefined}>
              {caption}
            </caption>
          )}

          <thead>
            <tr>
              {headerObjs.map((h, i) => {
                const thClass = [h.className, h.nowrap ? "is-nowrap" : ""]
                  .filter(Boolean)
                  .join(" ");
                const style = {
                  ...getAlignStyle(h.align),
                  ...(h.width != null ? { width: toCssWidth(h.width) } : {}),
                };
                return (
                  <th key={`h-${i}`} scope="col" style={style} className={thClass}>
                    {h.label}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {normalizedRows.map((cells, rIdx) => {
              const rowKey = getRowKey ? getRowKey(rows[rIdx], rIdx) : `r-${rIdx}`;
              const trClass = getRowClass ? getRowClass(rows[rIdx], rIdx) : undefined;

              return (
                <tr key={rowKey} className={trClass}>
                  {cells.map((cell, cIdx) => {
                    const header = headerObjs[cIdx];
                    const content = cell ?? null;

                    const cellClass = [
                      header?.className,
                      header?.nowrap ? "is-nowrap" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");

                    const commonProps = {
                      key: `c-${rIdx}-${cIdx}`,
                      "data-label": stripToText(header.label),
                      style: getAlignStyle(header.align),
                      className: cellClass,
                    };

                    if (rowHeaderIndex === cIdx) {
                      return (
                        <th scope="row" {...commonProps}>
                          {content}
                        </th>
                      );
                    }
                    return <td {...commonProps}>{content}</td>;
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Utilities */
function slugify(s = "") {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
}
function stripToText(node) {
  if (node == null) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  return "Column";
}
function toCssWidth(w) {
  if (typeof w === "number") return `${w}px`;
  return String(w);
}
