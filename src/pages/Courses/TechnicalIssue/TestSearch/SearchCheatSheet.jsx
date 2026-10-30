import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Callout from "@components/Course/Callout";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function SearchCheatSheet() {
  const gatherEvidenceRows = [
    {
      col1: "📸 Capture Screenshots",
      col2: "Visual proof prevents reliance on memory and supports clear communication.",
    },
    {
      col1: "🎥 Record Sessions",
      col2: "Dynamic issues (animations, transitions) require video evidence.",
    },
    {
      col1: "🗂 Store & Clean",
      col2: "Organize recordings/screenshots; remove outdated files to avoid clutter.",
    },
  ];

  const retraceStepsRows = [
    {
      col1: "⏱ Chronological Actions",
      col2: "Record navigation paths, clicks, API calls.",
    },
    {
      col1: "🔑 Input Data",
      col2: "Exact values, formats, case sensitivity, encoding.",
    },
    {
      col1: "🌐 Environment",
      col2: "OS, browser, device, network, resolution.",
    },
    {
      col1: "📊 System State",
      col2: "DB values, cache/session state before & after issue.",
    },
    {
      col1: "📎 Artifacts",
      col2: "Attach logs, traces, and related screenshots.",
    },
    {
      col1: "⏰ Timestamps",
      col2: "Match test execution with logs & monitoring.",
    },
    {
      col1: "✅ Double Reproduction",
      col2: "Repeat steps twice to confirm accuracy.",
    },
  ];

  const reproduceRows = [
    {
      col1: "🔄 Consistently Reproducible",
      col2: "Log as reproducible with clear steps + data.",
    },
    {
      col1: "⚠️ Not Reproducible",
      col2: "Log as intermittent, attach all evidence gathered.",
    },
    {
      col1: "🌍 Variations",
      col2: "Test browsers, OS, builds, accounts, environments, edge cases.",
    },
    {
      col1: "🔑 Exploration",
      col2: "The more variables tested, the clearer the boundaries.",
    },
  ];

  const humanErrorRows = [
    {
      col1: "🗄 Database State",
      col2: "Validate entries before testing; don’t assume.",
    },
    {
      col1: "📂 Test Data",
      col2: "Re-verify fixtures; use version control.",
    },
    {
      col1: "⚙️ Config Settings",
      col2: "Confirm flags/env vars each cycle.",
    },
    {
      col1: "🏗 Build Stability",
      col2: "Check with devs before testing against new builds.",
    },
    {
      col1: "📋 Requirements & Designs",
      col2: "Ensure tests align with latest specs and mock-ups.",
    },
  ];

  const searchRows = [
    {
      col1: "🔎 Use targeted keywords",
      col2: "❌ Searching only 'bug' or 'error'.",
    },
    {
      col1: "📁 Check active & closed tickets",
      col2: "❌ Ignoring closed tickets and missing context.",
    },
    {
      col1: "🏷 Apply filters (status/date/module)",
      col2: "❌ Skipping filters → too many irrelevant results.",
    },
    {
      col1: "🔄 Handle closed tickets properly",
      col2: "❌ Reopening old tickets with no new evidence.",
    },
  ];

  const audienceRows = [
    {
      col1: "🧑‍💻 Developers",
      col2: "Steps + data to locate and fix.",
    },
    {
      col1: "🧪 Testers",
      col2: "Reproducibility and validation data.",
    },
    {
      col1: "📊 Managers / POs",
      col2: "Impact, prioritization, business value.",
    },
    {
      col1: "🎨 Designers / Analysts",
      col2: "Usability gaps and requirement alignment.",
    },
    {
      col1: "🛠 Ops / Security / Compliance",
      col2: "Logs, risks, regulatory traceability.",
    },
    {
      col1: "🏢 Executives / Clients",
      col2: "Clear impact summary without technical overload.",
    },
  ];

  const qaPairs = [
    {
      question: "What do I do first when an issue is found?",
      answer:
        "Capture screenshots and, for dynamic behavior, record the screen. Then retrace and document exact steps with data, timestamps, environment, and artifacts.",
    },
    {
      question: "How should I document steps?",
      answer:
        "List actions in order, include precise input data and environment, note system state before/after, attach artifacts, and avoid vague language like ‘clicked around’.",
    },
    {
      question: "What if the issue cannot be reproduced?",
      answer:
        "Repeat the same steps and data once more. If it doesn’t reappear, log it as an intermittent issue and include all evidence plus any conditions that may influence it.",
    },
    {
      question:
        "Why test with variations after confirming reproduction?",
      answer:
        "To learn the issue’s scope. Vary data, configs, and environments to expose triggers, rule out false positives, and give devs context for debugging and prioritization.",
    },
    {
      question: "Which areas should I vary during retesting?",
      answer:
        "Browsers/OS, accounts/roles, builds/branches, markets/portals, environments (Dev/QA/UAT/Prod), and security considerations like data leakage.",
    },
    {
      question: "How do I reduce human error during testing?",
      answer:
        "Verify database state and test data; confirm configs/flags; check build stability; align with current requirements and design files. Don’t assume — verify.",
    },
    {
      question: "Why search the backlog before logging a new issue?",
      answer:
        "To avoid duplicates, find regressions, and add context. Search both active and closed tickets using precise terms, synonyms, filters, and exact error signals.",
    },
    {
      question: "How do I handle matching inactive (closed) tickets?",
      answer:
        "Past release: open a new ticket and link the old one. Not reproducible: open a new ticket (don’t reopen). ‘Won’t Fix’: if you disagree, open a new ticket without linking.",
    },
    {
      question: "How should I contribute to active tickets?",
      answer:
        "If details are solid, confirm with concise context; don’t duplicate evidence. If details are missing, add steps, artifacts, environment, and tag the owner.",
    },
    {
      question: "What are common drawbacks to avoid on active tickets?",
      answer:
        "‘Me too’ without context, leaving tickets incomplete, and arguing with reporters instead of creating a new, linked ticket when collaboration stalls.",
    },
    {
      question: "Who is the audience for an issue ticket?",
      answer:
        "Everyone who may rely on it: devs, QA, POs, managers, ops/security/compliance, executives, and external stakeholders. Write so anyone can grasp symptom, impact, and steps.",
    },
    {
      question: "What’s the golden rule of reporting?",
      answer:
        "Ensure Name, Steps, and Expected vs Actual are clear enough that anyone can reproduce the issue and verify the fix without guessing.",
    },
    {
      question:
        "What should be done when an issue ticket template lacks dedicated fields for network payloads or SQL locators?",
      answer:
        "Append a formatted code block titled 'Technical Forensics' directly below the Expected vs Actual section. Include the cURL command, the HTTP status with JSON response snippet, and the database query proving state failure.",
    },
    {
      question:
        "Why must database foreign key constraints be audited when reproducing deletion defects?",
      answer:
        "When an entity fails to delete through the UI, the root cause is frequently a foreign key constraint violation on a dependent child table rather than a broken button. Verifying database error logs uncovers backend constraints that UI alerts swallow.",
    },
    {
      question:
        "How can you verify that an intermittent network failure is not caused by local machine instability?",
      answer:
        "Execute the same API request via cURL from a remote container or staging terminal. If the remote request succeeds consistently while your browser fails, check local proxies, VPN routing, DNS cache, or browser extensions before logging the issue.",
    },
    {
      question:
        "Once a production hotfix is verified, what ensures the issue will never recur silently in future releases?",
      answer:
        "Convert the verified reproduction steps into a permanent, living Check Case committed to the regression suite. Closing the bug ticket fixes the immediate issue; codifying the Check Case guards the product architecture forever.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-final-checklist"
        label="🖨 Print 'Test → Search → Report' Checklist"
        data-testid="print-button--cheat-final-checklist"
      />

      <article
        className="pcs-content"
        id="cheat-final-checklist"
        aria-labelledby="issue-ticket-cheat-sheet"
        data-testid="article--cheat-final-checklist"
      >
        <Heading
          heading="📝 Issue Ticket Documentation Cheat Sheet"
          headingLevel="h2"
          id="issue-ticket-cheat-sheet"
          data-testid="course-content--issue-ticket-cheat-sheet"
        />

        <section
          aria-labelledby="cheat-gather-evidence"
          data-testid="section--cheat-gather-evidence"
        >
          <Table
            heading="1️⃣ Gather Evidence Early"
            headingLevel="h3"
            id="cheat-gather-evidence"
            colorClass="lite-blue-r"
            headers={["Action", "Why It Matters"]}
            accessors={["col1", "col2"]}
            data-testid="table--cheat-gather-evidence"
            rows={gatherEvidenceRows}
          />
        </section>

        <section
          aria-labelledby="cheat-retrace-steps"
          data-testid="section--cheat-retrace-steps"
        >
          <Table
            heading="2️⃣ Retrace & Document Steps"
            headingLevel="h3"
            id="cheat-retrace-steps"
            colorClass="lite-blue"
            headers={["What to Capture", "Details"]}
            accessors={["col1", "col2"]}
            data-testid="table--cheat-retrace-steps"
            rows={retraceStepsRows}
          />
        </section>

        <section
          aria-labelledby="cheat-reproduce"
          data-testid="section--cheat-reproduce"
        >
          <Table
            heading="3️⃣ Reproduce the Issue"
            headingLevel="h3"
            id="cheat-reproduce"
            colorClass="lite-blue-r"
            headers={["Outcome", "Action"]}
            accessors={["col1", "col2"]}
            data-testid="table--cheat-reproduce"
            rows={reproduceRows}
          />
        </section>

        <section
          aria-labelledby="cheat-human-error"
          data-testid="section--cheat-human-error"
        >
          <Table
            heading="4️⃣ Reduce Human Error"
            headingLevel="h3"
            id="cheat-human-error"
            colorClass="lite-blue"
            headers={["Risk", "Prevention"]}
            accessors={["col1", "col2"]}
            data-testid="table--cheat-human-error"
            rows={humanErrorRows}
          />
        </section>

        <section
          aria-labelledby="cheat-search"
          data-testid="section--cheat-search"
        >
          <Table
            heading="5️⃣ Search Before Logging"
            headingLevel="h3"
            id="cheat-search"
            colorClass="lite-blue-r"
            headers={["Correct", "Incorrect"]}
            accessors={["col1", "col2"]}
            data-testid="table--cheat-search"
            rows={searchRows}
          />
        </section>

        <section
          aria-labelledby="cheat-audience"
          data-testid="section--cheat-audience"
        >
          <Table
            heading="6️⃣ Audience Awareness"
            headingLevel="h3"
            id="cheat-audience"
            colorClass="lite-blue"
            headers={["Audience", "What They Need"]}
            accessors={["col1", "col2"]}
            data-testid="table--cheat-audience"
            rows={audienceRows}
          />
        </section>

        <Callout
          type="tip"
          title="⚡ Golden Rule"
          compact
          data-testid="callout--cheat-golden-rule"
        >
          An issue ticket is more than a note for developers — it is a{" "}
          <strong>record, communication tool, and history log</strong> for
          everyone involved. Write it so anyone can understand, reproduce, and
          act on it.
        </Callout>

        <PrsnUttar
          heading="Test Search Report"
          headingLevel="h3"
          id="qa-test-search-report"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(SearchCheatSheet);