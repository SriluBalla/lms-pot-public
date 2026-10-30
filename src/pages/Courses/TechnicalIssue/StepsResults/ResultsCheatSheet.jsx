import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function ResultsCheatSheet() {
  const coreResultsOverviewRows = [
    {
      col1: "Actual Result",
      col2: "Verbatim system reality: exact error strings, HTTP status codes, DB states, and timestamps.",
      col3: "Eliminates speculation; provides developers concrete symptoms to isolate root causes fast.",
    },
    {
      col1: "Expected Result",
      col2: "Observable, measurable success criteria using Type-First nomenclature (UI, API, DB).",
      col3: "Establishes the definitive standard of truth against which runtime behavior is evaluated.",
    },
    {
      col1: "Suggested Result & Questions",
      col2: "Reasoned proposal based on existing patterns, or a targeted decision request for the PO.",
      col3: "Prevents issues from stalling when product specifications are missing or contradictory.",
    },
  ];

  const actualVsExpectedRows = [
    {
      col1: (
        <>
          Click <em>button</em> <strong>Save</strong>{" "}
          <span style={{ fontWeight: 600 }}>=&gt;</span> banner{" "}
          <code>Saved successfully</code>; database record commits.
        </>
      ),
      col2: (
        <>
          Click <em>button</em> <strong>Save</strong> shows spinner{" "}
          <code>&gt; 15s</code>; UI locks; no confirmation; DB table{" "}
          <code>records</code> unchanged (Chrome 118 / Windows 11).
        </>
      ),
    },
    {
      col1: (
        <>
          <em>page</em> <strong>Reports</strong> loads within 2s; filters mount
          at left; table displays last 30 days of data.
        </>
      ),
      col2: (
        <>
          <em>page</em> <strong>Reports</strong> renders empty table after 12–15s
          on 200 Mbps network; console reports unhandled promise rejection.
        </>
      ),
    },
    {
      col1: (
        <>
          Click <em>link</em> <strong>Download Report</strong>{" "}
          <span style={{ fontWeight: 600 }}>=&gt;</span> file{" "}
          <code>sales_Q4.csv</code> saves to local storage (~2.3 MB).
        </>
      ),
      col2: (
        <>
          Click <em>link</em> <strong>Download Report</strong> does nothing;
          Network tab reports <code>POST /api/export</code> 500 Internal Server
          Error: <code>Missing export parameters</code>.
        </>
      ),
    },
  ];

  const pitfallsRows = [
    {
      col1: "“Not functioning as expected” / “Doesn't work”",
      col2: "States neither the mechanism nor the observable failure symptom.",
      col3: "“On Cart page, clicking Checkout triggers no network call; button remains unresponsive.”",
    },
    {
      col1: "“Error is happening”",
      col2: "Omits the error code, stack trace snippet, payload, and UI container.",
      col3: "“Submitting profile updates returns HTTP 500; modal displays ‘Unable to save changes’.”",
    },
    {
      col1: "“Page loads”",
      col2: "Lacks measurable performance, data grid rendering, or layout criteria.",
      col3: "“Dashboard mounts in < 2s displaying user metrics and recent transaction cards.”",
    },
    {
      col1: "“Hypothesizing root cause inside Actual Result”",
      col2: "Biases debugging triage by conflating speculative hunches with empirical truth.",
      col3: "Record observed telemetry verbatim; place hypotheses in a separate Technical Analysis note.",
    },
  ];

  const microTemplateColumns = [
    {
      title: "Result Patterns & Protocols",
      colorClass: "blue-c",
      content: (
        <section aria-label="Result Micro-Templates">
          <b>Actual Result Protocol (Empirical Ground Truth)</b>
          <ul>
            <li>State verbatim UI text, modals, and field highlights.</li>
            <li>Capture HTTP network response codes and payloads.</li>
            <li>Confirm relational database mutation or rollback status.</li>
            <li>Note exact environment, OS, browser, and latency.</li>
          </ul>
          <b>Expected Result Syntax (Type-First)</b>
          <ul>
            <li>
              Lands on <em>URL Path</em> = <code>/checkout</code>.
            </li>
            <li>
              The <em>button</em> <strong>Submit</strong> transitions to active.
            </li>
            <li>
              Banner <code>Order #1042 Placed</code> displays for 3 seconds.
            </li>
          </ul>
        </section>
      ),
    },
    {
      title: "Handling Ambiguity (Suggested vs. Question)",
      colorClass: "green-c",
      content: (
        <section aria-label="Ambiguity Decision Protocol">
          <b>Propose a Suggested Result when:</b>
          <ul>
            <li>Comparable features have an established interaction pattern.</li>
            <li>Non-functional industry baselines apply (accessibility, timeouts).</li>
            <li>Core user journey demands a consistent validation workflow.</li>
          </ul>
          <b>Raise a Question when:</b>
          <ul>
            <li>Business rules or licensing conditions are genuinely unknown.</li>
            <li>Cross-platform logic diverges without architectural consensus.</li>
            <li>Always pair a Question with a reasoned proposed outcome.</li>
          </ul>
        </section>
      ),
    },
  ];

  const qaPairs = [
    {
      question: "Why must Actual and Expected Results always be documented as a pair?",
      answer:
        "Documenting only the Actual forces reviewers to guess intended behavior. Documenting only the Expected forces reviewers to infer the failure. Pairing them provides an instant delta between specification and system reality.",
    },
    {
      question: "Why should hypotheses be strictly excluded from the Actual Result section?",
      answer:
        "Actual Result must remain pure, reproducible empirical telemetry. Speculative guesses about code bugs bias engineering investigations. Technical analysis belongs in a dedicated notes section or comment thread.",
    },
    {
      question: "What differentiates a Suggested Result from a guess?",
      answer:
        "A guess is arbitrary. A Suggested Result is a reasoned proposal rooted in existing application conventions, comparable features, standard HTTP patterns, or non-functional baselines (e.g., WCAG accessibility, 2-second timeout).",
    },
    {
      question: "When should an inquiry be logged as a Question rather than a defect?",
      answer:
        "When behavior is genuinely ambiguous, product specifications are absent, and no team consensus exists. Raising a Question with an attached Suggested Result prompts the Product Owner to provide a binding decision.",
    },
    {
      question: "How do 360° Expected Results prevent 'Blind Passes'?",
      answer:
        "A frontend application can render a green confirmation toast while backend network requests fail or database transactions drop. True Expected Results verify all three tiers: UI confirmation, HTTP status, and committed database rows.",
    },
    {
      question: "What is the procedure once a Product Owner answers a ticket Question?",
      answer:
        "The provisional Question and Suggested Result are removed, the ticket is updated with the confirmed Expected Result, and engineering completes remediation against that authoritative baseline.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-issue-results"
        label="🖨 Print 'Issue Results Cheat Sheet'"
      />

      <article
        className="pcs-content"
        id="cheat-issue-results"
        aria-labelledby="issue-results-cheat-sheet"
      >
        <Heading
          heading="⚖️ Issue Results: Expected, Actual & Suggested Cheat Sheet"
          headingLevel="h2"
          id="issue-results-cheat-sheet"
        />

        <section aria-labelledby="results-overview">
          <Table
            heading="1️⃣ Results at a Glance"
            headingLevel="h3"
            id="results-overview"
            colorClass="lite-blue-r"
            headers={["Result Type", "What to Include", "Operational Value"]}
            accessors={["col1", "col2", "col3"]}
            rows={coreResultsOverviewRows}
          />
        </section>

        <section aria-labelledby="results-side-by-side">
          <Table
            heading="2️⃣ Side-by-Side: Expected vs. Actual Realities"
            headingLevel="h3"
            id="results-side-by-side"
            colorClass="lite-blue"
            headers={["Expected (Define Success)", "Actual (Record Reality)"]}
            accessors={["col1", "col2"]}
            rows={actualVsExpectedRows}
          />
        </section>

        <section aria-labelledby="results-drawbacks">
          <Table
            heading="3️⃣ Common Pitfalls & High-Signal Replacements"
            headingLevel="h3"
            id="results-drawbacks"
            colorClass="lite-blue-r"
            headers={["Weak Anti-Pattern", "Why It Fails", "Professional Replacement"]}
            accessors={["col1", "col2", "col3"]}
            rows={pitfallsRows}
          />
        </section>

        <section aria-label="Result Micro-Templates">
          <Columns
            heading="4️⃣ Micro-Templates & Ambiguity Guidelines"
            headingLevel="h3"
            id="results-micro-templates"
            colorClass="lite-blue"
            columns={microTemplateColumns}
          />
        </section>

        <CourseContent
          colorClass="lite-blue-r"
          heading="📋 Final Verification Checklist"
          headingLevel="h3"
          id="results-final-checklist"
        >
          <section aria-labelledby="results-final-checklist">
            <ul>
              <li>
                ✅ <strong>Actual Result</strong> quotes UI banners, HTTP responses, and console errors verbatim.
              </li>
              <li>
                ✅ <strong>Actual Result</strong> states timestamps, environment toggles, and multi-tier evidence (UI, API, DB).
              </li>
              <li>
                ✅ <strong>Expected Result</strong> uses Type-First nomenclature (<em>button</em>, <em>field</em>, <em>page</em>) with measurable criteria.
              </li>
              <li>
                ✅ Unconfirmed requirements are tagged with <code>Suggested:</code> or <code>Question:</code> to avoid false defects.
              </li>
              <li>
                ✅ Verified results provide the exact assertion logic needed to graduate reproduction steps into a permanent Check Case.
              </li>
            </ul>
          </section>
        </CourseContent>

        <Callout type="tip" title="⚡ Golden Rule of Results" compact>
          The <strong>Actual Result</strong> records undeniable system truth; the{" "}
          <strong>Expected Result</strong> establishes the functional contract[cite: 1, 6].
          Never allow a defect to stall in ambiguity—propose a <strong>Suggested Result</strong>{" "}
          to drive rapid product alignment and unblock engineering[cite: 1, 7].
        </Callout>

        <PrsnUttar
          heading="Issue Results Inquiry"
          headingLevel="h3"
          id="qa-issue-results"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(ResultsCheatSheet);