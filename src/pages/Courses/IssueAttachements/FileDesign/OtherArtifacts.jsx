import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function OtherArtifacts() {
  const artifactMatrixHeaders = [
    "Auxiliary Artifact Category",
    "Observable System Contradiction",
    "Root-Cause Diagnostic Seam",
    "Engineering Remediation Impact",
  ];
  const artifactMatrixAccessors = ["category", "contradiction", "seam", "impact"];
  const artifactMatrixRows = [
    {
      category: <strong>Payment Gateway Settlement Records</strong>,
      contradiction: "Client interface paints green success confirmation while merchant ledger marks transaction declined",
      seam: "Asynchronous webhook delivery failure or unhandled gateway payment state mapping",
      impact: "Prevents false order fulfillment and financial audit reconciliation failures.",
    },
    {
      category: <strong>Infrastructure Telemetry & Metrics</strong>,
      contradiction: "Workstation application thread freezes during heavy data calculation without raising console errors",
      seam: "Pod or host memory saturation (OOM) and 100% CPU thread starvation during batch transforms",
      impact: "Separates underlying resource allocation limits from application code logic bugs.",
    },
    {
      category: <strong>Email & SMS Dispatch Receipts</strong>,
      contradiction: "Administrative audit table logs notification sent, but customer mailbox receives invalid token",
      seam: "Template variable interpolation error or third-party SMTP gateway truncation",
      impact: "Isolates communication provider serialization issues from core application workflows.",
    },
    {
      category: <strong>Third-Party CRM / ERP Sync Audits</strong>,
      contradiction: "Profile address updates successfully on web, but enterprise ERP records retain legacy records",
      seam: "Middleware queue retry exhaustion or schema validation failure on downstream ingress",
      impact: "Exposes silent data synchronization drops across distributed enterprise systems.",
    },
  ];

  const standardsHeaders = [
    "Artifact Scope",
    "Sanitization & Extraction Protocol",
    "Verification Objective",
  ];
  const standardsAccessors = ["scope", "protocol", "objective"];
  const standardsRows = [
    {
      scope: <strong>External Webhook Payloads</strong>,
      protocol: "Export raw request body and headers; redact authorization bearer tokens and customer credentials",
      objective: "Validates integration payload schema and signature validation without exposing secrets.",
    },
    {
      scope: <strong>Infrastructure Monitor Graphs</strong>,
      protocol: "Extract time-series metrics (CPU, memory, IOPS) showing the exact reproduction timeframe with UTC offset",
      objective: "Correlates client application stalls with host resource exhaustion events.",
    },
    {
      scope: <strong>Raw MIME / .eml Email Files</strong>,
      protocol: "Export unprocessed message headers and body; mask customer email addresses and phone numbers",
      objective: "Inspects underlying header parameters, delivery routing hops, and rendered HTML formatting.",
    },
    {
      scope: <strong>Third-Party Vendor Incident Notices</strong>,
      protocol: "Link official vendor status updates or service degradation advisories with relevant error codes",
      objective: "Identifies upstream provider outages before opening internal software regression tickets.",
    },
  ];

  const qaPairs = [
    {
      question: "Why are auxiliary artifacts essential when UI screenshots and local logs show no failure?",
      answer: "Enterprise software depends on external payment gateways, CRM integrations, messaging providers, and containerized infrastructure. A failure often occurs beyond the application boundary—such as a declined payment webhook or a throttled server worker—where frontend interfaces show optimistic success while external dependencies fail.",
    },
    {
      question: "What is the primary risk of attaching raw external communication files and notifications?",
      answer: "Third-party emails, SMS receipts, and vendor logs frequently expose live customer PII, phone numbers, recipient addresses, and private webhook tokens. Artifacts must undergo surgical sanitization: masking sensitive fields while preserving schema keys, timestamps, and error codes.",
    },
    {
      question: "How do timestamps establish credibility for auxiliary evidence?",
      answer: "External artifacts risk being dismissed as unrelated noise unless they are strictly synchronized with application events. Documenting the exact UTC timestamp across the user action, the external email receipt, and the gateway ledger proves direct causality.",
    },
    {
      question: "How should infrastructure constraints be documented to avoid misclassification as code defects?",
      answer: "Attach time-series metrics graphs (such as Datadog, CloudWatch, or Grafana) showing CPU saturation, memory spikes, or disk I/O bottlenecks during the reproduction window. This directs investigation to system scaling and resource allocations rather than front-end logic.",
    },
    {
      question: "What distinguishes actionable third-party evidence from anecdotal user feedback?",
      answer: "Anecdotal feedback consists of informal customer statements like 'the payment didn't work.' Actionable auxiliary evidence pairs that statement with the provider decline code, merchant transaction reference, server webhook log, and client-side network trace.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        heading="Other Artifacts"
        headingLevel="h2"
        id="other-artifacts-heading"
      />

      {/* 2. Educational Content — CC 1 (lite-blue-r, image on right) */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/Other_Artifacts.png"
        colorClass="lite-blue-r"
        imageAlt="Other artifacts supporting issue reports"
        heading="Cross-System Context: The Role of Auxiliary Proof"
        id="other-artifacts"
      >
        <section aria-labelledby="other-artifacts">
          <p>
            Defects frequently cross service and organizational boundaries. Modern software integrates
            with external payment gateways, notification relays, ERP synchronization engines, and
            dynamic cloud infrastructure. When these external systems diverge, internal logs and UI
            captures often tell an incomplete story.
          </p>

          <p>
            Attaching auxiliary artifacts—such as payment processor decline receipts, infrastructure
            resource graphs, third-party webhook payloads, and raw email dispatch logs—bridges the gap
            between client-side presentation and distributed system reality. These artifacts provide
            the cross-boundary evidence required to resolve complex integration discrepancies.
          </p>
        </section>
      </CourseContent>

      {/* 3. Standalone Verification Matrix Table */}
      <Table
        id="table-other-artifacts-matrix"
        heading="Auxiliary Evidence Matrix: System Seams & Diagnostic Proof"
        colorClass="lite-blue"
        headers={artifactMatrixHeaders}
        accessors={artifactMatrixAccessors}
        rows={artifactMatrixRows}
      />

      {/* 4. Production Scenarios */}
      <IssueExample
        heading="Production Scenario: Asynchronous Payment Processor Conflict"
        headingLevel="h3"
        labels={{ evidence: "Auxiliary Artifact:", why: "Investigation Insight:" }}
        symptom={<>Checkout interface renders green confirmation: <em>&ldquo;Payment processed successfully.&rdquo;</em></>}
        evidence={<>Merchant gateway email dispatch and transaction webhook confirm card decline (<code>ERR_CARD_DECLINED_INSUFFICIENT_FUNDS</code>).</>}
        why={<>The application optimistic state machine painted success before evaluating the asynchronous webhook callback, creating order fulfillment risk.</>}
        attach={<><code>checkout_success_screen.png</code> + <code>processor_decline_notice.eml</code> (redacted)</>}
        issueTitle={<>Billing: Checkout: Interface confirms success but payment gateway marks transaction declined</>}
        expectedActual={{
          expected: <>Checkout awaits authoritative payment gateway confirmation or surfaces explicit card decline notice.</>,
          actual: <>UI displays success confirmation and creates order entity while gateway marks payment failed.</>,
        }}
      />

      <IssueExample
        heading="Production Scenario: Application Thread Stall via Host Resource Saturation"
        headingLevel="h3"
        labels={{ evidence: "Auxiliary Artifact:", why: "Investigation Insight:" }}
        symptom={<>Batch ledger PDF report compilation freezes indefinitely at 95% completion.</>}
        evidence={<>Container monitoring dashboard captures worker pod CPU utilization pinned at 100% with memory allocation hitting container hard limits.</>}
        why={<>Proves the stall is an infrastructure resource exhaustion event under large datasets, rather than an unhandled software exception.</>}
        attach={<><code>report_screen_freeze.png</code> + <code>pod_resource_metrics.png</code></>}
        issueTitle={<>Reporting: Engine: PDF compilation hangs indefinitely due to container memory saturation</>}
        expectedActual={{
          expected: <>Report compilation completes within memory limits or gracefully returns an execution timeout warning.</>,
          actual: <>Application process freezes indefinitely without throwing an error as host resources starve the worker thread.</>,
        }}
      />

      {/* 5. Educational Content — CC 2 (Alternates to lite-blue, image on left) */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/E-Golden.png"
        colorClass="lite-blue-r"
        imageAlt="Evidence standards for auxiliary proof"
        heading="Operational Standards for Supporting Artifacts"
        id="auxiliary-evidence-standards"
      >
        <section aria-labelledby="auxiliary-evidence-standards">
          <p>
            Auxiliary artifacts are easily dismissed if submitted without structured provenance. Because
            external documents originate outside primary application logs, their connection to the
            reported defect must be demonstrated through rigorous correlation.
          </p>

          <ul>
            <li>
              <strong>Synchronized UTC Anchors:</strong> Align external alerts, emails, and monitoring
              spikes with client actions down to the second to prove causality.
            </li>
            <li>
              <strong>Dual-Layer Corroboration:</strong> Never attach an external artifact in isolation;
              always pair it with corresponding internal proof (such as a UI screenshot, HAR trace, or
              database query).
            </li>
            <li>
              <strong>Data Privacy Sanitization:</strong> Scrub all customer names, email addresses,
              phone numbers, and payment details from third-party documents before uploading.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 6. Standalone Extraction Protocols Table */}
      <Table
        id="table-other-artifacts-protocols"
        heading="Auxiliary Artifact Extraction Protocols"
        colorClass="lite-blue"
        headers={standardsHeaders}
        accessors={standardsAccessors}
        rows={standardsRows}
      />

      {/* 7. Best Practices Callout */}
      <Callout
        type="tip"
        title="Standards for Supporting Evidence"
        colorClass="green"
        listItems={[
          "Surgically redact sensitive data: Mask customer records, telephone numbers, and auth tokens while leaving status codes and transaction IDs intact.",
          "Synchronize temporal markers: Align the timestamp of external emails or monitoring graphs with internal server log windows.",
          "Provide paired verification: Couple external receipts with the internal UI capture to expose the contradiction clearly.",
          "Target specific metric windows: Crop monitoring graphs to the exact timeframe of the reproduction to highlight resource saturation.",
        ]}
      />

      {/* 8. Practitioner Inquiries */}
      <PrsnUttar
        heading="Other Artifacts: Edge / Auxiliary Proof"
        id="qa-other-artifacts"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(OtherArtifacts);