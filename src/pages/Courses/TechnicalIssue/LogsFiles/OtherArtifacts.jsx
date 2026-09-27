import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function OtherArtifacts() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/fileslogs/Other_Artifacts.png`}
        imagePosition="right"
        colorClass="lite-blue-r"
        imageAlt="Other artifacts supporting issue reports"
        heading="Other Artifacts: Edge / Auxiliary Proof"
        headingLevel="h2"
        id="other-artifacts"
      >
        <p>
          Some issues need <strong>auxiliary artifacts</strong>—emails, audit
          trails, third-party screenshots, or hardware stats— to provide
          cross-system context and credibility.
        </p>

        <h4>Attach Other Artifacts When…</h4>
        <ul>
          <li>
            Failures involve integrations (payment processor, CRM, LMS, external
            API).
          </li>
          <li>
            End-users report issues with screenshots, error emails, or SMS
            alerts.
          </li>
          <li>Infra constraints (CPU, memory, network) need proof.</li>
          <li>Audit/compliance relies on external records.</li>
        </ul>

        <IssueExample
          heading="Example Scenario 1 — Payment Failure Email"
          headingLevel="h4"
          labels={{ evidence: "Artifact:", why: "Why It Matters:" }}
          symptom={<>UI shows “Payment processed successfully.”</>}
          evidence={<>Customer receives an email stating “Payment declined.”</>}
          why={<>Confirms backend/processor out-of-sync (not cosmetic).</>}
          attach={<>Success screen + decline email (redacted).</>}
          issueTitle={
            <>“Payment marked successful in UI but declined by processor.”</>
          }
        />

        <IssueExample
          heading="Example Scenario 2 — Hardware Resource Constraint"
          headingLevel="h4"
          labels={{ evidence: "Artifact:", why: "Why It Matters:" }}
          symptom={<>App freezes during report generation.</>}
          evidence={<>Monitoring shows CPU = 99% during freeze.</>}
          impact={<>Performance tied to infra, not app code alone.</>}
          why={<>Guides scaling or resource allocation fixes.</>}
          attach={<>Monitoring graph or resource log.</>}
          issueTitle={
            <>“Report generation failure linked to CPU saturation.”</>
          }
        />

        <Callout
          type="tip"
          title="Best Practices for Supporting Artifacts"
          listItems={[
            "Attach only relevant portions (redact private data).",
            "Use timestamps to align with logs/DB queries.",
            "Provide cross-verification (UI + email, log + alert).",
            "Highlight mismatches clearly (annotations).",
          ]}
        />

        <p>
          Auxiliary artifacts act as <strong>witnesses</strong> for complex
          issues.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Attaching Files and Logs to Issues"
        id="qa-other-artifacts"
        qaPairs={[
          {
            question: "Why are auxiliary artifacts sometimes necessary?",
            answer:
              "Because not all issues can be explained with UI screenshots or logs. Emails, monitoring data, audit trails, and third-party messages provide critical context that connects multiple systems.",
          },
          {
            question: "What’s the risk of attaching entire external artifacts?",
            answer:
              "They may contain private data, secrets, or noise that confuses triage. Instead, redact irrelevant content and highlight only the portions that prove the issue.",
          },
          {
            question: "How do timestamps strengthen supporting artifacts?",
            answer:
              "They let you align emails, alerts, and monitoring data with logs and UI evidence, ensuring all parts of the story line up to the same moment in time.",
          },
          {
            question: "When do supporting artifacts carry the most weight?",
            answer:
              "When they directly contradict the UI (e.g., success in app but failure in processor), or when they show infra constraints like CPU saturation that explain functional issues.",
          },
          {
            question:
              "How can I ensure artifacts aren’t dismissed as anecdotal?",
            answer:
              "Pair them with primary evidence (screenshots, HAR, DB queries) and highlight the exact mismatch. Cross-verification builds credibility and avoids the perception of hearsay.",
          },
        ]}
      />
    </>
  );
}

export default memo(OtherArtifacts);
