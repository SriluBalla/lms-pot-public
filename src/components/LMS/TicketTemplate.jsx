// components/Tickets/TicketTemplate.jsx
import { memo, useState } from "react";

/** @typedef {{ [key: string]: string }} EmailHeader */
/** @typedef {{ ts?: string, event: string, meta?: Record<string, any> }} ProviderEvent */
/** @typedef {{ label: string, href: string }} EvidenceLink */
/** @typedef {{ alt: string, src: string }} EvidenceImage */
/** @typedef {"low"|"medium"|"high"|"critical"} Severity */
/** @typedef {"lowest"|"low"|"medium"|"high"|"highest"} Priority */
/** @typedef {"new"|"in_progress"|"blocked"|"resolved"|"closed"|"reopened"} Status */
/** @typedef {"expected"|"suggested"|"question"} ExpectationMode */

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
    <div className="ev-label" style={{ fontWeight: 600 }}>{label}</div>
    <div className="ev-value">{children}</div>
  </div>
);

const Section = ({ title, id, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section
      id={id}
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

function formatDate(s) {
  if (!s) return "";
  try {
    const d = new Date(s);
    return `${d.toISOString()} (UTC)`;
  } catch {
    return s;
  }
}

function renderHeaders(headers) {
  if (!headers) return null;
  const important = [
    "Message-ID",
    "Return-Path",
    "Reporter",
    "Assignee",
    "Title",
    "Date",
    "Delivered-To",
    "Received",
    "ARC-Authentication-Results",
    "Authentication-Results",
  ];
  const keys = Object.keys(headers);
  const preferred = keys.filter((k) => important.includes(k));
  const others = keys.filter((k) => !important.includes(k)).sort();

  return (
    <>
      {preferred.map((k) => (
        <Row key={k} label={k}>
          <code>{headers[k]}</code>
        </Row>
      ))}
      {others.length > 0 && (
        <details>
          <summary style={{ cursor: "pointer", margin: "6px 0" }}>
            Other headers
          </summary>
          <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {JSON.stringify(headers, null, 2)}
          </pre>
        </details>
      )}
    </>
  );
}

function sectionTitle(mode /** @type {ExpectationMode} */ = "expected") {
  if (mode === "suggested") return "Suggested Result";
  if (mode === "question") return "Question for Expected Result";
  return "Expected Result";
}

function slugify(s = "") {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Versatile Issue/Ticket template for issues, evidence, and logs.
 *
 * @param {{
 *  // Container
 *  id?: string,
 *
 *  // Core ticket meta
 *  issueId?: string,
 *  title?: string,
 *  status?: Status,
 *  priority?: Priority,
 *  severity?: Severity,
 *  labels?: string[],
 *  component?: string,
 *  version?: string,
 *  build?: string,
 *  createdAtUtc?: string,
 *  updatedAtUtc?: string,
 *  reporter?: string,
 *  assignee?: string,
 *
 *  // Context & environment
 *  environment?: string,
 *  device?: string,
 *  os?: string,
 *  browser?: string,
 *  appVersion?: string,
 *  network?: string,
 *  locale?: string,
 *
 *  // Reproduction info
 *  preconditions?: string,
 *  frequency?: "always"|"often"|"sometimes"|"rarely"|"once",
 *  steps?: string[],
 *  expected?: string,
 *  expectedMode?: ExpectationMode,
 *  actual?: string,
 *
 *  // Timeline (for notifications/emails)
 *  actor?: string,
 *  triggerDescription?: string,
 *  triggerTimeUtc?: string,
 *  receiveTimeUtc?: string,
 *
 *  // Message/notification specifics
 *  subtype?: "issue"|"email"|"push"|"notification",
 *  subject?: string,
 *  to?: string,
 *  from?: string,
 *  snippet?: string,
 *  bodyText?: string,
 *  headers?: EmailHeader,
 *
 *  // Evidence
 *  provider?: string,
 *  providerEvents?: ProviderEvent[],
 *  links?: EvidenceLink[],
 *  images?: EvidenceImage[],
 *
 *  // Notes
 *  notes?: string,
 *
 *  // Presentation
 *  mode?: "full"|"compact",
 *  className?: string,
 *  coreRequired?: boolean, // show missing-core warning (default true)
 * }} props
 */
function TicketTemplate(props) {
  const {
    // Container
    id,

    // Meta
    issueId,
    title = "Issue / Evidence",
    status,
    priority,
    severity,
    labels = [],
    component,
    version,
    build,
    createdAtUtc,
    updatedAtUtc,
    reporter,
    assignee,

    // Context
    environment,
    device,
    os,
    browser,
    appVersion,
    network,
    locale,

    // Repro
    preconditions,
    frequency,
    steps,
    expected,
    expectedMode = "expected",
    actual,

    // Timeline
    actor,
    triggerDescription,
    triggerTimeUtc,
    receiveTimeUtc,

    // Message specifics
    subtype = "issue",
    subject,
    to,
    from,
    snippet,
    bodyText,
    headers,

    // Evidence
    provider,
    providerEvents,
    links,
    images,

    // Notes
    notes,

    // Presentation
    mode = "full",
    className,
    coreRequired = true,
  } = props;

  const compact = mode === "compact";
  const containerId =
    id || (issueId ? `ticket-${issueId}` : title ? `ticket-${slugify(title)}` : undefined);

  const missingCore = coreRequired
    ? [
        !title?.trim() && "Name",
        !(steps && steps.length) && "Steps to Reproduce",
        !actual?.trim() && "Actual Result",
        !expected?.trim() && (expectedMode === "question" ? "Question (for Expected)" : "Expected/Suggested Result"),
      ].filter(Boolean)
    : [];

  return (
    <div
      id={containerId}
      className={`ticket-template ${className || ""}`}
      style={{ borderRadius: 12, padding: 16, background: "var(--bg, #fff)" }}
    >
      {/* Title & environment */}
      <h3 style={{ marginTop: 0 }}>
        {title}{" "}
        {environment ? (
          <span style={{ fontWeight: 400, fontSize: 14 }}>— {environment}</span>
        ) : null}
        {containerId && (
          <a
            href={`#${containerId}`}
            aria-label="Link to this ticket"
            style={{ marginLeft: 8, fontSize: 14, textDecoration: "none" }}
          >
            🔗
          </a>
        )}
      </h3>

      {/* Missing core warning */}
      {missingCore.length > 0 && (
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
          <strong>Missing required elements:</strong> {missingCore.join(", ")}
        </div>
      )}

      {/* Meta header */}
      {(issueId || status || priority || severity || labels.length || component || version || build || reporter || assignee || createdAtUtc || updatedAtUtc) && (
        <Section title="Issue Meta" id="issue-meta" defaultOpen={!compact}>
          {issueId && <Row label="Issue ID"><code>{issueId}</code></Row>}
          {status && <Row label="Status"><span>{status}</span></Row>}
          {priority && <Row label="Priority"><span>{priority}</span></Row>}
          {severity && <Row label="Severity"><span>{severity}</span></Row>}
          {labels.length > 0 && <Row label="Labels"><span>{labels.join(", ")}</span></Row>}
          {component && <Row label="Component / Module"><span>{component}</span></Row>}
          {(version || build) && (
            <Row label="Version / Build">
              <span>{[version, build].filter(Boolean).join("  •  ")}</span>
            </Row>
          )}
          {(reporter || assignee) && (
            <Row label="People">
              <span>
                {reporter ? `Reporter: ${reporter}` : ""} {reporter && assignee ? " • " : ""}
                {assignee ? `Assignee: ${assignee}` : ""}
              </span>
            </Row>
          )}
          {(createdAtUtc || updatedAtUtc) && (
            <Row label="Timestamps">
              <span>
                {createdAtUtc ? `Created: ${formatDate(createdAtUtc)}` : ""}
                {createdAtUtc && updatedAtUtc ? " • " : ""}
                {updatedAtUtc ? `Updated: ${formatDate(updatedAtUtc)}` : ""}
              </span>
            </Row>
          )}
        </Section>
      )}

      {/* Environment matrix */}
      {(device || os || browser || appVersion || network || locale) && (
        <Section title="Environment" id="environment" defaultOpen={!compact}>
          {device && <Row label="Device">{device}</Row>}
          {os && <Row label="OS">{os}</Row>}
          {browser && <Row label="Browser">{browser}</Row>}
          {appVersion && <Row label="App Version">{appVersion}</Row>}
          {network && <Row label="Network">{network}</Row>}
          {locale && <Row label="Locale">{locale}</Row>}
        </Section>
      )}

      {/* Reproduction details */}
      {(preconditions || frequency || (steps && steps.length)) && (
        <Section title="Reproduction" id="reproduction" defaultOpen={!compact}>
          {preconditions && <Row label="Preconditions"><div>{preconditions}</div></Row>}
          {frequency && <Row label="Frequency"><span>{frequency}</span></Row>}
          {steps && steps.length > 0 && (
            <Row label="Steps to Reproduce">
              <ol style={{ margin: 0, paddingLeft: 18 }}>
                {steps.map((s, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>{s}</li>
                ))}
              </ol>
            </Row>
          )}
        </Section>
      )}

      {/* Expected vs Actual */}
      {(expected || actual) && (
        <Section title="Expected vs. Actual" id="expected-actual" defaultOpen>
          {expected && (
            <Row label={sectionTitle(expectedMode)}>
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
            <Row label="Actual">
              <div>{actual}</div>
            </Row>
          )}
        </Section>
      )}

      {/* Context & Timeline (for messages/notifications) */}
      {(triggerDescription || triggerTimeUtc || receiveTimeUtc || actor) && (
        <Section title="Context & Timeline" id="context-timeline" defaultOpen={false}>
          {triggerDescription && <Row label="Trigger">{triggerDescription}</Row>}
          {actor && <Row label="Actor / Account">{actor}</Row>}
          {triggerTimeUtc && <Row label="Triggered">{formatDate(triggerTimeUtc)}</Row>}
          {receiveTimeUtc && <Row label="Received">{formatDate(receiveTimeUtc)}</Row>}
        </Section>
      )}

      {/* Message / Notification */}
      {(subject || to || from || snippet || bodyText) && (
        <Section
          title={subtype === "issue" ? "Details" : (subtype === "email" ? "Message" : "Notification")}
          id="details"
          defaultOpen={!compact}
        >
          {subject && (
            <Row label="Subject/Title">
              <code>{subject}</code>
            </Row>
          )}
          {from && (
            <Row label="From">
              <code>{from}</code>
            </Row>
          )}
          {to && (
            <Row label="To">
              <code>{to}</code>
            </Row>
          )}
          {snippet && <Row label="Snippet"><div>{snippet}</div></Row>}
          {bodyText && (
            <details>
              <summary style={{ cursor: "pointer", margin: "6px 0" }}>
                Show full body text
              </summary>
              <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{bodyText}</pre>
            </details>
          )}
        </Section>
      )}

      {/* Email headers */}
      {headers && (
        <Section title="Email Headers (Deliverability)" id="email-headers">
          {renderHeaders(headers)}
        </Section>
      )}

      {/* Provider logs */}
      {(provider || (providerEvents && providerEvents.length)) && (
        <Section title="Provider Events / Logs" id="provider-events" defaultOpen={false}>
          {provider && <Row label="Provider"><span>{provider}</span></Row>}
          {providerEvents && providerEvents.length > 0 && (
            <div className="ev-events" style={{ marginTop: 8 }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 14,
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: "left",
                        borderBottom: "1px solid #e5e7eb",
                        padding: "6px 4px",
                      }}
                    >
                      Time
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        borderBottom: "1px solid #e5e7eb",
                        padding: "6px 4px",
                      }}
                    >
                      Event
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        borderBottom: "1px solid #e5e7eb",
                        padding: "6px 4px",
                      }}
                    >
                      Meta
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {providerEvents.map((e, idx) => (
                    <tr key={idx}>
                      <td style={{ padding: "6px 4px", verticalAlign: "top" }}>
                        {e.ts || ""}
                      </td>
                      <td style={{ padding: "6px 4px", verticalAlign: "top" }}>
                        <code>{e.event}</code>
                      </td>
                      <td style={{ padding: "6px 4px", verticalAlign: "top" }}>
                        {e.meta ? (
                          <code style={{ whiteSpace: "pre-wrap" }}>
                            {JSON.stringify(e.meta, null, 2)}
                          </code>
                        ) : (
                          <em>—</em>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Section>
      )}

      {/* Screenshots */}
      {images && images.length > 0 && (
        <Section title="Screenshots" id="screenshots" defaultOpen>
          <div
            className="ev-images"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 12,
            }}
          >
            {images.map((img, i) => (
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

      {/* References */}
      {links && links.length > 0 && (
        <Section title="References" id="references" defaultOpen={false}>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {links.map((l, i) => (
              <li key={i}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Notes */}
      {notes && (
        <Section title="Notes / Discussion" id="notes" defaultOpen={!compact}>
          <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{notes}</pre>
        </Section>
      )}
    </div>
  );
}

export default memo(TicketTemplate);
