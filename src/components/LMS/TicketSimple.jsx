// components/Tickets/TicketTemplate_Simple.jsx
import { memo, useState } from "react";

/** ---------------------------------------------
 *  Enumerations (updated)
 *  -------------------------------------------*/

/** @typedef {"Open"|"Ready For Dev"|"In Dev"|"Ready for Testing"|"In Testing"|"Ready for Next Env"|"In QA"|"In Stage"|"In Prod"|"Closed"} Status */
/** @typedef {"Blocked"|"High"|"Medium"|"Low"|"Trivial"} Priority */ // kept for future, not rendered
/** @typedef {"low"|"medium"|"high"|"critical"} Severity */
/** @typedef {"expected"|"suggested"|"question"} ExpectationMode */

/** @typedef {{ alt: string, src: string }} EvidenceImage */

/** ---------------------------------------------
 *  Small UI bits
 *  -------------------------------------------*/
const Row = ({ label, children }) => (
  <div
    className="ev-row"
    style={{
      display: "grid",
      gridTemplateColumns: "180px 1fr",
      gap: "0.5rem",
      marginBottom: "0.5rem",
    }}
  >
    <div className="ev-label" style={{ fontWeight: 600 }}>
      {label}
    </div>
    <div className="ev-value">{children}</div>
  </div>
);

const Section = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section
      className="ev-section"
      style={{
        border: "1px solid var(--border, #e5e7eb)",
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="ev-toggle"
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: 700,
          marginBottom: 8,
          background: "transparent",
          border: 0,
          cursor: "pointer",
        }}
      >
        <span>{title}</span>
        <span aria-hidden="true" style={{ fontSize: 18 }}>
          {open ? "▾" : "▸"}
        </span>
      </button>
      {open && <div>{children}</div>}
    </section>
  );
};

function formatDateISO(s) {
  if (!s) return "";
  try {
    return new Date(s).toISOString();
  } catch {
    return s;
  }
}

function expectedLabel(mode /** @type {ExpectationMode} */ = "expected") {
  if (mode === "suggested") return "Suggested Result";
  if (mode === "question") return "Question (for Expected)";
  return "Expected Result";
}

/** ---------------------------------------------
 *  Simplified Ticket Template (only the fields you want)
 *  -------------------------------------------
 * @param {{
 *   // Required core (Name/Steps/Actual/Expected or Suggested/Question)
 *   title: string,                       // Name
 *   steps?: string[],                    // Steps to reproduce
 *   actual?: string,                     // Actual Result
 *   expected?: string,                   // Expected / Suggested / Question (text)
 *   expectedMode?: ExpectationMode,      // "expected" | "suggested" | "question"
 *
 *   // Notes & Images (2 max shown)
 *   notes?: string,
 *   images?: EvidenceImage[],
 *
 *   // People & timestamps
 *   reporter?: string,                   // Reported By
 *   createdAtUtc?: string,               // Created At
 *   assignee?: string,                   // Assigned To
 *
 *   // Meta
 *   severity?: Severity,
 *   status?: Status,
 *
 *   // Environment
 *   environment?: string,
 *   device?: string,
 *   browser?: string,
 *   system?: string,                     // OS / System
 *
 *   // Presentation
 *   className?: string,
 * }} props
 */
function TicketSimple(props) {
  const {
    title,
    steps = [],
    actual = "",
    expected = "",
    expectedMode = "expected",

    notes,
    images = [],

    reporter,
    createdAtUtc,
    assignee,

    severity, //"Blocked" | "High" | "Medium" | "Low" | "Trivial".
    status, //"Open" | "Ready For Dev" | "In Dev" |"Ready for Testing" | "In Testing" | "Ready for Next Env" | "In QA" |"In Stage" |"In Prod" |"Closed" |

    environment,
    device,
    browser,
    system,

    className,
  } = props;

  // Minimal guardrails (your “minimum required elements”)
  const missing = [
    !title?.trim() && "Name",
    !(steps && steps.length) && "Steps to Reproduce",
    !actual?.trim() && "Actual Result",
    !expected?.trim() &&
      (expectedMode === "question"
        ? "Question (for Expected)"
        : "Expected/Suggested Result"),
  ].filter(Boolean);

  const twoImages = images.slice(0, 2); // enforce Images (2)

  return (
    <div
      className={`ticket-template ${className || ""}`}
      style={{ borderRadius: 12, padding: 16, background: "var(--bg, #fff)" }}
    >
      {/* Name */}
      <h3 style={{ marginTop: 0 }}>{title || "Untitled Issue"}</h3>

      {/* Missing core warning */}
      {missing.length > 0 && (
        <div
          role="alert"
          style={{
            margin: "8px 0 12px",
            padding: "8px 12px",
            border: "1px solid #f59e0b",
            background: "#fffbeb",
            borderRadius: 8,
            fontSize: 14,
          }}
        >
          <strong>Missing required elements:</strong> {missing.join(", ")}
        </div>
      )}

      {/* Meta / People */}
      {(reporter || assignee || severity || status || createdAtUtc) && (
        <Section title="Details" defaultOpen>
          {reporter && <Row label="Reported By">{reporter}</Row>}
          {assignee && <Row label="Assigned To">{assignee}</Row>}
          {severity && <Row label="Severity">{severity}</Row>}
          {status && <Row label="Status">{status}</Row>}
          {createdAtUtc && (
            <Row label="Created At">
              <code>{formatDateISO(createdAtUtc)}</code>
            </Row>
          )}
        </Section>
      )}

      {/* Steps */}
      {steps && steps.length > 0 && (
        <Section title="Steps to Reproduce" defaultOpen>
          <ol style={{ margin: 0, paddingLeft: 18 }}>
            {steps.map((s, i) => (
              <li key={i} style={{ marginBottom: 4 }}>
                {s}
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* Expected vs Actual */}
      {(expected || actual) && (
        <Section title="Expected vs. Actual" defaultOpen>
          {expected && (
            <Row label={expectedLabel(expectedMode)}>
              <div>
                {expectedMode !== "expected" ? (
                  <strong style={{ textTransform: "capitalize" }}>
                    {expectedMode}:
                  </strong>
                ) : null}{" "}
                {expected}
              </div>
            </Row>
          )}
          {actual && (
            <Row label="Actual Result">
              <div>{actual}</div>
            </Row>
          )}
        </Section>
      )}

      {/* Environment */}
      {(environment || device || browser || system) && (
        <Section title="Environment" defaultOpen>
          {environment && <Row label="Environment">{environment}</Row>}
          {(device || browser || system) && (
            <Row label="Device / Browser / System">
              <div>{[device, browser, system].filter(Boolean).join(" • ")}</div>
            </Row>
          )}
        </Section>
      )}

      {/* Images (2 max) */}
      {twoImages.length > 0 && (
        <Section title={`Images (${twoImages.length}/2)`} defaultOpen>
          <div
            className="ev-images"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 12,
            }}
          >
            {twoImages.map((img, i) => (
              <figure key={i} style={{ margin: 0 }}>
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{
                    width: "100%",
                    borderRadius: 8,
                    border: "1px solid #e5e7eb",
                  }}
                />
                {img.alt && (
                  <figcaption
                    style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}
                  >
                    {img.alt}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* Notes */}
      {notes && (
        <Section title="Notes" defaultOpen>
          <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{notes}</pre>
        </Section>
      )}
    </div>
  );
}

export default memo(TicketSimple);
