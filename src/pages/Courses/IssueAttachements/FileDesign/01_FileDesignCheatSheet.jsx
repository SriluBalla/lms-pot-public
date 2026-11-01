import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";
import Heading from "@/components/Course/Heading";

function FileDesignCheatSheet() {
  const exportedDataHeaders = [
    "Investigation Seam",
    "On-Screen UI Presentation",
    "Exported Data Record",
    "Underlying Failure Boundary",
  ];
  const exportedDataAccessors = ["seam", "ui", "export", "boundary"];
  const exportedDataRows = [
    {
      seam: "Aggregation Drift",
      ui: "Summary card renders Total Sales as $10,000.00",
      export: "Raw line item sum in CSV totals $9,850.00",
      boundary: "Database aggregation view diverges from real-time row calculations.",
    },
    {
      seam: "Record Truncation",
      ui: "Paginated table states 'Showing 1-25 of 25 Active Users'",
      export: "Exported XLSX contains exactly 20 data rows",
      boundary: "Export query limits default to 20 or silently omits soft-deleted records.",
    },
    {
      seam: "Precision & Rounding",
      ui: "Tax column displays formatted value $4.15",
      export: "Exported raw decimal outputs unrounded 4.14892",
      boundary: "Premature client-side rounding versus backend double-precision storage.",
    },
    {
      seam: "Encoding & Charset",
      ui: "Customer name renders correctly as 'Renée Dupont'",
      export: "Exported CSV outputs corrupted string 'RenÃ©e Dupont'",
      boundary: "Missing UTF-8 BOM or incorrect HTTP download header encoding.",
    },
    {
      seam: "Filter Parity Failure",
      ui: "Filtered view displays records matching status 'Pending'",
      export: "Exported payload ignores UI active filter and delivers all statuses",
      boundary: "Export endpoint fails to parse active front-end query parameters.",
    },
  ];

  const configEnvHeaders = [
    "Configuration Layer",
    "Cross-Tier Anomaly",
    "Underlying Drift Mechanism",
    "Diagnostic Action",
  ];
  const configEnvAccessors = ["layer", "anomaly", "drift", "action"];
  const configEnvRows = [
    {
      layer: "Gateway / Service Endpoints",
      anomaly: "Assets upload cleanly in Staging but return HTTP 404 in Production",
      drift: "Outdated API_BASE_URL pointing to deprecated service host in prod configuration",
      action: "Attach sanitized .env diff showing mismatched base host URLs.",
    },
    {
      layer: "Feature Flags & Toggles",
      anomaly: "New administration tab visible in Staging but missing completely in QA",
      drift: "FEATURE_ADMIN_PORTAL=true omitted from QA deployment config map",
      action: "Export runtime feature flag evaluation payload and config map snippet.",
    },
    {
      layer: "CORS & Security Whitelists",
      anomaly: "Cross-origin fetch blocked by browser only on sandbox instances",
      drift: "ALLOWED_ORIGINS missing dynamic ingress subdomain in sandbox deployment profile",
      action: "Extract origin header whitelist from API gateway ingress manifest.",
    },
    {
      layer: "Authentication & OAuth Scopes",
      anomaly: "SSO loop fails with invalid client error in local preview builds",
      drift: "OIDC_CLIENT_ID configured with production tenant instead of dev realm",
      action: "Verify client ID and redirect URIs in auth provider settings vs .env.",
    },
    {
      layer: "Worker & Queue Intervals",
      anomaly: "Batch invoices process in 10s on QA but stall for 30m in Staging",
      drift: "CRON_INTERVAL_MS configured with mismatched polling thresholds across tiers",
      action: "Diff worker environment variables and cron schedule definitions.",
    },
  ];

  const designRefHeaders = [
    "Design Token Seam",
    "Rendered Production Observation",
    "Design Specification Standard",
    "Forensic Resolution",
  ];
  const designRefAccessors = ["seam", "rendered", "spec", "resolution"];
  const designRefRows = [
    {
      seam: "Button Geometry & Surface",
      rendered: "Action button renders with sharp 0px corners and static gray fill",
      spec: "Figma token specifies border-radius: 6px, primary brand blue, and active hover elevation",
      resolution: "Isolate unmapped CSS utility class or missing design system theme wrapper.",
    },
    {
      seam: "Post-Auth Landing Route",
      rendered: "Authenticated session immediately redirects to account settings page",
      spec: "User journey wireframe explicitly defines dashboard overview (/dashboard) as landing state",
      resolution: "Re-align router redirect target with approved onboarding workflow spec.",
    },
    {
      seam: "Responsive Viewport Overflow",
      rendered: "Modal dialog expands to 720px width, forcing primary CTA below the fold on mobile",
      spec: "Responsive specification enforces max-width: 640px and fluid 16px lateral padding",
      resolution: "Replace fixed pixel widths with max-width clamps and fluid viewport rules.",
    },
    {
      seam: "Typography & Baseline",
      rendered: "Body copy renders at computed font-size: 14px with +4px baseline drift",
      spec: "Design token sheet enforces font-size: 16px with line-height: 1.5 across product cards",
      resolution: "Inspect computed CSS styles in DevTools to resolve specificity overrides.",
    },
    {
      seam: "Keyboard Focus & A11y",
      rendered: "Interactive fields exhibit no visible border ring during tab-key navigation",
      spec: "Design system specifies 2px high-contrast blue focus ring meeting WCAG AA standards",
      resolution: "Remove outline: none resets and restore global focus-visible token bindings.",
    },
  ];

  const otherArtifactsHeaders = [
    "Auxiliary Artifact Category",
    "Target Evidence Stream",
    "Collection Mechanism",
    "Operational Objective",
  ];
  const otherArtifactsAccessors = ["category", "evidence", "mechanism", "objective"];
  const otherArtifactsRows = [
    {
      category: "External Integration Proof",
      evidence: "Third-party payment decline notification vs. UI success toast",
      mechanism: "Export webhook transaction payload or provider dashboard event",
      objective: "Proves front-end/gateway synchronization failure rather than a cosmetic bug.",
    },
    {
      category: "Host Resource Telemetry",
      evidence: "Host CPU saturation (99%) and memory exhaustion during file batch export",
      mechanism: "Export monitoring graph metric or container telemetry log snippet",
      objective: "Disambiguates infrastructure resource exhaustion from application deadlocks.",
    },
    {
      category: "Communication Context",
      evidence: "Slack/Teams architectural decision or PM behavior clarification",
      mechanism: "Transcribe core decision in ticket description; attach thread screenshot as backup",
      objective: "Preserves decision history and accountability without cluttering the primary bug narrative.",
    },
    {
      category: "Compliance & Audit Trails",
      evidence: "Immutable security ledger records or missing user consent audit timestamps",
      mechanism: "Extract signed audit log snippet with synchronized UTC timestamp",
      objective: "Provides statutory traceability for regulatory and security investigations.",
    },
  ];

  const dosAndDontsHeaders = ["Operational Do", "Ineffective Don’t"];
  const dosAndDontsAccessors = ["col1", "col2"];
  const dosAndDontsRows = [
    {
      col1: "Preserve executable formulas (=SUM, =COUNT) in data export attachments.",
      col2: "Don’t take screenshots of tabular data when CSV/XLSX raw files can be attached.",
    },
    {
      col1: "Share surgical configuration diffs with all API keys and secrets redacted.",
      col2: "Don’t paste raw configuration files containing production tokens or database credentials.",
    },
    {
      col1: "Pin design references to immutable Figma node IDs, version tags, or token sheets.",
      col2: "Don’t log vague visual complaints ('looks misaligned') without numeric deltas.",
    },
    {
      col1: "Summarize communication context in the ticket body and cite the contributor.",
      col2: "Don’t rely on chat screenshots as the sole explanation of defect behavior.",
    },
    {
      col1: "Align auxiliary artifacts (emails, alerts, resource graphs) to UTC log timestamps.",
      col2: "Don’t attach auxiliary evidence without proving cross-system correlation.",
    },
  ];

  const qaPairs = [
    {
      question: "Why does exported data provide stronger proof than an on-screen screenshot?",
      answer: "Screenshots capture only rendered front-end DOM presentation, leaving room for assumptions about CSS clipping, client-side pagination, or cached views. An exported CSV or XLSX file delivers the raw system payload, confirming whether discrepancies stem from aggregation views, pipeline truncation, or database persistence errors.",
    },
    {
      question: "What is the Minimum Viable Evidence for an environment-specific defect?",
      answer: "Minimum Viable Evidence includes a side-by-side text diff of the divergent configuration keys across tiers (with secrets masked), the git commit SHA of each deployed build, and a timestamped network trace or log confirming the failure in the broken tier.",
    },
    {
      question: "Why must design discrepancies cite exact numerical deltas rather than descriptive phrases?",
      answer: "Descriptive phrases like 'spacing feels off' or 'looks misaligned' trigger subjective debate. Stating exact numerical differences (for example, computed 14px versus specified 16px, or #0A84FF versus brand token #007AFF) provides developers with the precise CSS property and value needing adjustment.",
    },
    {
      question: "Why should communication screenshots never serve as the primary defect description?",
      answer: "Chat threads and email chains reflect unstructured, conversational discussion rather than reproducible engineering artifacts. Attaching a screenshot forces developers to hunt for context, and chat history may auto-archive. The core technical insight and contributor must be transcribed directly into the ticket body, with screenshots kept strictly for reference.",
    },
    {
      question: "How do auxiliary artifacts resolve cross-system discrepancies?",
      answer: "When two connected systems disagree—such as a front-end interface displaying a success confirmation while the payment gateway declines the charge—attaching auxiliary records (webhook payloads, email notifications, or resource graphs) proves the boundary mismatch without relying on guesswork.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-file-design"
        label="🖨 Print State & Auxiliary Artifacts Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-file-design">
        <Heading
          id="file-design-cheatsheet-head"
          heading="📑 State & Auxiliary Artifacts Cheat Sheet"
        />
        <CourseContent

          id="file-design-cheatsheet"
        >
          <p>
            While core telemetry validates runtime execution, state discrepancies and auxiliary
            artifacts expose failures across system boundaries. Use this capstone reference to verify
            data export integrity, diagnose cross-tier configuration drift, enforce design system
            contracts, and incorporate external integration evidence.
          </p>
        </CourseContent>

        {/* 1. ExportedData: Presentation vs Underlying Data */}
        <HeroTable
          heading="📊 Data Export Discrepancy Dimensions (ExportedData)"
          id="table-cheat-export-data"
          colorClass="lite-blue-r"
          headers={exportedDataHeaders}
          accessors={exportedDataAccessors}
          rows={exportedDataRows}
        />
        <Callout
          type="tip"
          title="Data Export Ground Rules"
          compact
          listItems={[
            "Preserve audit formulas: Retain functional formulas (=SUM, =COUNT) inside attached spreadsheets to highlight mathematical discrepancies.",
            "Timestamp alignment: Record the export execution time down to the second with UTC offset to correlate with backend batch job runs.",
            "Query parity: Apply identical filters, date ranges, and sorting rules across both the UI view and the exported file.",
            "PII hygiene: Scrub personal identities and sensitive tokens while leaving numeric values, IDs, and column headers intact.",
          ]}
        />

        {/* 2. ConfigEnvFiles: Environment Parity & Variable Drift */}
        <HeroTable
          heading="⚙️ Environment Parity & Variable Drift (ConfigEnvFiles)"
          id="table-cheat-config-env"
          colorClass="lite-blue-r"
          headers={configEnvHeaders}
          accessors={configEnvAccessors}
          rows={configEnvRows}
        />
        <Callout
          type="tip"
          title="Configuration Evidence Standards"
          compact
          listItems={[
            "Targeted key diffs: Isolate and share only the divergent configuration keys between working and failing tiers.",
            "Credential masking: Mask private keys, tokens, and database passwords with [REDACTED] tokens before attaching.",
            "Build provenance: Record the deployment tier, active git commit SHA, and pipeline execution timestamp.",
            "Pair with logs: Attach failing HTTP transaction logs or console traces alongside config snippets to demonstrate runtime failure.",
          ]}
        />

        {/* 3. DesignReferences: Actual vs Intended Contract */}
        <HeroTable
          heading="🧑‍🎨 Design Token & Visual Contract Verification (DesignReferences)"
          id="table-cheat-design-ref"
          colorClass="lite-blue-r"
          headers={designRefHeaders}
          accessors={designRefAccessors}
          rows={designRefRows}
        />
        <Callout
          type="tip"
          title="Visual Specification Rules"
          compact
          listItems={[
            "Version pinning: Reference specific Figma node URLs, release tags, or token documentation rather than mutable draft links.",
            "Objective metrics: Replace descriptive adjectives with concrete numeric deltas (computed pixels, hex codes, line-height units).",
            "Computed style telemetry: Attach DevTools Computed pane excerpts to expose CSS cascade overrides and specificity collisions.",
            "Viewport boundaries: Document the exact responsive breakpoint (e.g., 768px) where layout collision or content overflow occurs.",
          ]}
        />

        {/* 4. OtherArtifacts: Integration Seams & External Boundaries */}
        <HeroTable
          heading="📎 Auxiliary Artifacts & External Boundaries (OtherArtifacts)"
          id="table-cheat-other-artifacts"
          colorClass="lite-blue-r"
          headers={otherArtifactsHeaders}
          accessors={otherArtifactsAccessors}
          rows={otherArtifactsRows}
        />
        <Callout
          type="tip"
          title="Auxiliary Evidence Protocols"
          compact
          listItems={[
            "Communication synthesis: Transcribe architectural decisions into the ticket description; use screenshots solely as secondary backups.",
            "Cross-system verification: Pair third-party provider notifications (e.g., payment decline emails) with corresponding internal application logs.",
            "Infra resource metrics: Capture host saturation charts (CPU, memory, disk I/O) to disambiguate resource starvation from application deadlocks.",
            "Audit record alignment: Synchronize timestamps on third-party evidence down to the second to match internal transaction logs.",
          ]}
        />

        {/* 5. Do's & Don'ts */}
        <HeroTable
          heading="✅ State Discrepancy & Auxiliary Evidence: Do’s & Don’ts"
          id="cheat-filedesign-dodonts"
          colorClass="lite-blue-r"
          headers={dosAndDontsHeaders}
          accessors={dosAndDontsAccessors}
          rows={dosAndDontsRows}
        />

        {/* 6. Capstone Inquiry Dialogue */}
        <PrsnUttar
          heading="State & Auxiliary Artifacts"
          id="cheatsheet-filedesign-qa"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(FileDesignCheatSheet);