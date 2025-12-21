import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import IssueExample from "@hero/IssueExample";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function ExportedData() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/fileslogs/Exported-Data.png`}
        imageAlt="Exported data highlighting mismatches"
        heading="Exported Data: Shows Data Mismatch Clearly"
        headingLevel="h1"
        id="exported-data-mismatch"
      >
        <p>
          Screenshots may show what a user <em>sees</em>, but exported data
          often reveals what the system <em>actually stores or calculates</em>.
          Attaching exported files provides hard evidence of mismatches between
          the UI and backend, ensuring data issues aren’t dismissed as visual
          glitches.
        </p>

        <h4>Why Exported Data Matters</h4>
        <ul>
          <li>
            Reveals hidden discrepancies (rounding, truncation, stale cache
            values).
          </li>
          <li>Confirms if the database or service has incorrect data.</li>
          <li>
            Strengthens credibility of an issue by providing raw evidence.
          </li>
          <li>
            Helps developers trace data pipelines (ETL, sync, API
            transformations).
          </li>
        </ul>

        <h4>Attach Exported Data When…</h4>
        <ul>
          <li>Numbers or totals in UI don’t match what’s downloaded.</li>
          <li>
            Filters/sorting behave differently in export vs on-screen view.
          </li>
          <li>Duplicate or missing records appear only after export.</li>
          <li>
            Compliance or audit data must be verified against system of record.
          </li>
        </ul>

        <IssueExample
          heading="Example Scenario 1 — Report Totals Don’t Match"
          headingLevel="h4"
          labels={{ evidence: "Export (CSV):", why: "Why It Matters:" }}
          symptom={
            <>
              Dashboard shows <em>“Total Sales = $10,000”</em>.
            </>
          }
          evidence={
            <>
              Summing the rows gives <em>$9,850</em>.
            </>
          }
          why={
            <>
              Export proves the discrepancy is not visual rounding—it’s a
              calculation or sync issue.
            </>
          }
          attach={
            <>
              <code>sales_report_ui.png</code> +{" "}
              <code>sales_report_export.csv</code>
            </>
          }
          issueTitle={
            <>
              “Dashboard sales total $10,000 does not match export sum $9,850.”
            </>
          }
          expectedActual={{
            expected: <>Export total and dashboard should match.</>,
            actual: <>Actual differs by $150.</>,
          }}
        />

        <IssueExample
          heading="Example Scenario 2 — Missing Records in Export"
          headingLevel="h4"
          labels={{ evidence: "Export (XLSX):", why: "Why It Matters:" }}
          symptom={<>UI shows 25 active users in a group.</>}
          evidence={<>Only 20 rows are present, 5 users missing.</>}
          impact={
            <>Incomplete compliance report—auditors can’t verify membership.</>
          }
          attach={
            <>
              <code>user_list_ui.png</code> + <code>user_list_export.xlsx</code>
            </>
          }
          issueTitle={
            <>“Exported user list missing 5 records compared to UI.”</>
          }
        />

        <Callout
          type="tip"
          title="Best Practices for Exported Data"
          listItems={[
            "Always note export time (to align with backend logs).",
            "Use the same filters in UI and export to ensure fair comparison.",
            "If possible, share formulas (SUM, COUNT) showing mismatch in the export file.",
            "Redact PII before attaching if data contains sensitive details.",
          ]}
        />

        <p>
          Exported data is your <strong>proof of truth</strong>: it highlights
          mismatches that can’t be brushed off as “just a UI bug” and forces the
          team to verify integrity across the full data pipeline.
        </p>
      </CourseContent>

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/prereq/Email-Chat.png`}
        imageAlt="Email and Chat Histories"
        heading="Email & Chat Histories: Reference, Not Evidence"
        id="email-chat-reference"
      >
        <p>
          Email chains and chat logs may contain valuable context, but they
          should be attached only as <em>reference</em>, never as the sole form
          of evidence. Summarize the{" "}
          <strong>suggestion, fix, or explanation</strong> in the ticket body.
        </p>

        <h4>Why Summarizing Matters</h4>
        <ul>
          <li>Saves time — others don’t have to dig through long threads.</li>
          <li>
            Preserves the <strong>decision point</strong> for knowledge
            transfer.
          </li>
          <li>Avoids losing key context when chats/emails are archived.</li>
          <li>Makes accountability clear (who suggested what).</li>
        </ul>

        <h4>Attach Email/Chat When…</h4>
        <ul>
          <li>A developer or SME provided a workaround or fix explanation.</li>
          <li>A stakeholder clarified expected behavior via email/chat.</li>
          <li>Context is important, but needs summarization in the ticket.</li>
          <li>
            You want to show <strong>supporting reference</strong>, not just
            hearsay.
          </li>
        </ul>

        <IssueExample
          heading="Example Scenario — Fix Suggested in Chat"
          headingLevel="h4"
          labels={{ evidence: "Chat Reference:", why: "Why It Matters:" }}
          symptom={
            <>
              Checkout process fails when applying <em>Coupon SAVE20</em>.
            </>
          }
          evidence={
            <>
              Developer explained in Slack: “Coupon service doesn’t accept
              category-level overrides.”
            </>
          }
          why={
            <>
              Ticket captures the <strong>root cause insight</strong> and
              credits the developer. Chat is reference only.
            </>
          }
          attach={
            <>
              <code>chat_screenshot.png</code> (Slack thread reference)
            </>
          }
          issueTitle={
            <>
              “Coupon SAVE20 fails at checkout — chat notes suggest service
              doesn’t accept category overrides.”
            </>
          }
          expectedActual={{
            expected: <>Coupon should apply a 20% discount.</>,
            actual: <>Error: “Coupon not valid for this product.”</>,
          }}
        />

        <Callout
          type="tip"
          title="Best Practices for Email & Chat Attachments"
          listItems={[
            "Always summarize the point from the email/chat in the issue body.",
            "Mention who said it (e.g., “Dev John suggested…”).",
            "Attach chat/email only as backup reference, not as the evidence itself.",
            "Redact private/sensitive info before attaching.",
          ]}
        />

        <p>
          Email and chat attachments add <strong>supporting context</strong>,
          but the real evidence lives in the{" "}
          <strong>issue description and data</strong>.
        </p>
      </CourseContent>
      <PrsnUttar
        heading="Attaching Files and Logs to Issues"
        id="qa-exported-data"
        qaPairs={[
          {
            question:
              "Why is exported data stronger evidence than a screenshot?",
            answer:
              "Screenshots show what the user sees, but exports reveal what the system actually stores or calculates. Exports remove ambiguity and confirm whether data mismatches are real, not just visual glitches.",
          },
          {
            question: "When should I attach email or chat logs?",
            answer:
              "Only as supporting reference, never as primary evidence. Summarize the key point in the issue body (who said what, what was decided), and attach the chat/email only for traceability.",
          },
          {
            question: "How do I keep attachments safe?",
            answer:
              "Always redact PII, tokens, and secrets. Share minimal diffs or snippets instead of whole config files, and prefer CSV/JSON exports over screenshots of data tables.",
          },
          {
            question: "What if the exported data contradicts the UI?",
            answer:
              "That’s the signal of a deeper bug. Document both the UI symptom and the exported evidence in your ticket. This helps the team separate cosmetic issues from backend or persistence errors.",
          },
          {
            question: "Why include timestamps and environment info?",
            answer:
              "Timestamps align attachments with backend logs, while environment details (build, role, dataset) ensure reproducibility. Without these, your evidence may be dismissed as incomplete.",
          },
        ]}
      />
    </>
  );
}

export default memo(ExportedData);
