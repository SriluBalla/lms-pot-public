import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function ConfigEnvFiles() {
  const envMismatchHeaders = [
    "Configuration Layer",
    "Runtime Symptom Across Tiers",
    "Underlying Config Discrepancy",
    "Diagnostic Value",
  ];
  const envMismatchAccessors = ["layer", "symptom", "discrepancy", "value"];
  const envMismatchRows = [
    {
      layer: <strong>Gateway / Service Endpoints</strong>,
      symptom: "Assets upload cleanly in Staging but return HTTP 404 in Production",
      discrepancy: "Outdated API_BASE_URL pointing to deprecated service host in prod configuration",
      value: "Proves environmental routing error without wasting hours debugging application code.",
    },
    {
      layer: <strong>Feature Flags & Toggles</strong>,
      symptom: "New administration tab visible in Staging but missing completely in QA",
      discrepancy: "FEATURE_ADMIN_PORTAL=true omitted from QA deployment config map",
      value: "Isolates unseeded configuration flags from front-end bundle compilation failures.",
    },
    {
      layer: <strong>CORS & Security Whitelists</strong>,
      symptom: "Cross-origin fetch blocked by browser only on newly deployed sandbox instances",
      discrepancy: "ALLOWED_ORIGINS missing dynamic ingress subdomain in sandbox deployment profile",
      value: "Pinpoints security perimeter definitions before opening infrastructure tickets.",
    },
    {
      layer: <strong>Authentication & OAuth Scopes</strong>,
      symptom: "Single Sign-On loop fails with invalid client error in local preview builds",
      discrepancy: "OIDC_CLIENT_ID configured with production tenant instead of development realm",
      value: "Prevents account lockouts and clarifies tenant isolation boundaries immediately.",
    },
    {
      layer: <strong>Worker & Queue Intervals</strong>,
      symptom: "Batch invoices process in 10 seconds on QA but stall for 30 minutes in Staging",
      discrepancy: "CRON_INTERVAL_MS configured with mismatched polling thresholds across tiers",
      value: "Explains background processing latency divergence between mirrored environments.",
    },
  ];

  const captureRulesHeaders = [
    "Artifact Scope",
    "Sanitization & Extraction Protocol",
    "Delivery Standard",
  ];
  const captureRulesAccessors = ["scope", "protocol", "delivery"];
  const captureRulesRows = [
    {
      scope: <strong>Targeted Key Diffs</strong>,
      protocol: "Run diff on non-sensitive keys between working and failing tiers",
      delivery: "Attach snippet as text file: config.tier-diff.txt (e.g., Staging vs Prod).",
    },
    {
      scope: <strong>Sanitized .env Files</strong>,
      protocol: "Mask private keys, API secrets, and passwords with [REDACTED] tokens",
      delivery: "Retain key names, structural format, and booleans verbatim for replication.",
    },
    {
      scope: <strong>Container / Pod Specs</strong>,
      protocol: "Export non-secret environment variables from Kubernetes or Docker runtime",
      delivery: "Include active build SHA, deployment branch, and pipeline execution timestamp.",
    },
    {
      scope: <strong>Runtime Feature Toggles</strong>,
      protocol: "Extract runtime evaluation response from feature flag service endpoint",
      delivery: "Capture targeting rules, user group allocation, and evaluation payload.",
    },
  ];

  const qaPairs = [
    {
      question: "Why do configuration and environment files explain bugs that code changes cannot?",
      answer: "Software binaries often execute identical logic across all environments, but runtime behavior is governed by external variables: database endpoints, feature flags, CORS origins, and API gateway routes. When behavior diverges between tiers, configuration files expose the operational divergence immediately.",
    },
    {
      question: "Why should an entire raw configuration file never be attached to an issue ticket?",
      answer: "Full configuration files frequently contain production secrets, database credentials, third-party webhook tokens, and private hostnames. Attaching raw files creates serious security vulnerabilities. Practitioners extract targeted, sanitized diffs showing only the mismatched keys relevant to the investigation.",
    },
    {
      question: "What is the Minimum Viable Evidence for a configuration-specific defect?",
      answer: "Minimum Viable Evidence includes a side-by-side text diff of the mismatched configuration keys, the active build git SHA from both environments, and a timestamped network trace or log confirming the failure in the broken tier.",
    },
    {
      question: "How should environment parity failures be classified to avoid invalid bug assignments?",
      answer: "When a feature passes in QA but fails in Staging or Production due to mismatched URLs or missing flags, classify the ticket under environment configuration rather than core software logic. This routes the issue directly to DevOps or platform engineering and avoids unnecessary code revisions.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        heading="Configuration & Environment Files"
        headingLevel="h2"
        id="config-env-files-heading"
      />

      {/* 2. Educational Overview */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/Config-Env.png"
        imageAlt="Configuration and environment files troubleshooting across deployment tiers"
        heading="The Operational Role of Configuration Evidence"
        colorClass="lite-blue-r"
        id="config-env-files"
      >
        <section aria-labelledby="config-env-files">
          <p>
            When software functions correctly in one deployment tier but breaks in another, the code
            is rarely the differentiator. Modern software relies on externalized runtime configuration:
            base service URLs, feature toggles, database connection pools, CORS headers, and security
            scopes.
          </p>
          <p>
            Attaching sanitized configuration diffs transforms vague <em>&ldquo;works in QA, breaks in
            Staging&rdquo;</em> complaints into concrete, actionable engineering investigations. Documenting
            the specific variable drift isolates environmental setup errors from application regressions.
          </p>
        </section>
      </CourseContent>

      {/* 3. Standalone Discrepancy Matrix Table */}
      <Table
        id="table-env-mismatch-dimensions"
        heading="Environment Configuration Mismatch Dimensions"
        colorClass="lite-blue"
        headers={envMismatchHeaders}
        accessors={envMismatchAccessors}
        rows={envMismatchRows}
      />

      {/* 4. Production Scenarios */}
      <IssueExample
        heading="Production Scenario: Outdated Gateway URL in Production"
        headingLevel="h3"
        labels={{ evidence: "Config Evidence:", why: "Investigation Insight:" }}
        symptom={<>Document upload functions as expected in Staging, but returns HTTP 404 in Production.</>}
        evidence={
          <>
            <code>.env.production</code> specifies <code>DOCUMENT_API_BASE=https://legacy-docs.internal.net</code>,
            while Staging points to <code>https://docs-v2.internal.net</code>.
          </>
        }
        why={<>The failure is driven entirely by environment configuration drift; application binaries are functioning as designed.</>}
        attach={<><code>env.prod-diff.txt</code> + <code>document_upload_404.har</code></>}
        issueTitle={<>Production: Document Management: Upload endpoint returns 404 due to deprecated DOCUMENT_API_BASE</>}
        expectedActual={{
          expected: <>Production environment routes document uploads to current v2 microservice endpoint.</>,
          actual: <>Upload requests target deprecated v1 endpoint, yielding unhandled 404 Not Found response.</>,
        }}
      />

      <IssueExample
        heading="Production Scenario: Missing Feature Flag in QA Tier"
        headingLevel="h3"
        labels={{ evidence: "Config Evidence:", why: "Investigation Insight:" }}
        symptom={<>Administrative Audit Log panel is accessible in Staging but completely missing from navigation in QA.</>}
        evidence={
          <>
            Comparing environment maps reveals <code>FEATURE_AUDIT_LOG=true</code> is present in Staging
            deployment variables, but omitted from the QA deployment manifest.
          </>
        }
        why={<>Documenting the missing key explains why verification cannot proceed in QA without raising false defect reports against the UI codebase.</>}
        attach={<><code>qa-vs-staging-flags.diff.txt</code> + <code>qa_nav_missing_audit.png</code></>}
        issueTitle={<>QA: Administration: Audit Log navigation element omitted due to missing FEATURE_AUDIT_LOG flag</>}
        expectedActual={{
          expected: <>Audit Log panel renders across both QA and Staging tiers for verification.</>,
          actual: <>Audit Log route and menu navigation are absent in QA tier due to unseeded toggle key.</>,
        }}
      />

      {/* 5. Standalone Extraction Protocols Table */}
      <Table
        id="table-capture-rules"
        heading="Configuration Extraction Protocols & Standards"
        colorClass="lite-blue-r"
        headers={captureRulesHeaders}
        accessors={captureRulesAccessors}
        rows={captureRulesRows}
      />

      {/* 6. Best Practices Callout */}
      <Callout
        type="tip"
        title="Standards for Configuration Attachments"
        colorClass="green"
        listItems={[
          "Surgically extract key diffs: Isolate only the divergent configuration keys between working and failing tiers.",
          "Mask authentication secrets: Replace API keys, bearer tokens, and private connection passwords with [REDACTED] tokens.",
          "Document build provenance: Always include the deployment tier, active git commit SHA, and pipeline execution timestamp.",
          "Pair configs with network traces: Attach the failing HTTP transaction or application log alongside the config snippet to prove runtime impact.",
        ]}
      />

      {/* 7. Pitfalls / Warnings */}
      <Callout
        type="warning"
        title="Common Pitfalls in Environment Evidence"
        colorClass="red"
        listItems={[
          "Never upload unredacted configuration files containing production credentials or customer database connection strings.",
          "Avoid verbal assertions like 'it worked yesterday' without attaching the deployment revision history or config diff.",
          "Do not crop out the host domain or environment banner from accompanying screenshots.",
        ]}
      />

      {/* 8. Practitioner Inquiries */}
      <PrsnUttar
        heading="Configuration & Environment Files"
        id="qa-config-env"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ConfigEnvFiles);