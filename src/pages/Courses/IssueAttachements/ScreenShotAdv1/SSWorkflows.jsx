import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSWorkflows() {
  const contrastColumns = [
    {
      title: "Disconnected Screenshot Tray",
      colorClass: "rose",
      content: (
        <ul>
          <li>Scattered captures dumped into the attachment tray with arbitrary default names.</li>
          <li>Lacks shared entity identifiers, route breadcrumbs, or explicit timestamps across frames.</li>
          <li>Forces engineering to guess the sequence of interactions and cross-service dependencies.</li>
          <li>Hides intermediate persistence failures, caching lags, and asynchronous sync points.</li>
        </ul>
      ),
    },
    {
      title: "POT Workflow Collages & Sequences",
      colorClass: "teal",
      content: (
        <ul>
          <li>Presents an unbroken visual journey tracing state mutations across the full architectural stack.</li>
          <li>Preserves entity continuity (order IDs, customer UUIDs, tenant keys) from start to finish.</li>
          <li>Exposes integration seams: Admin Configuration → ETL / Worker → Database → Client Viewport.</li>
          <li>Provides deterministic, reproducible proof that eliminates back-and-forth clarification triage.</li>
        </ul>
      ),
    },
  ];

  const caseStudyHeaders = [
    "Investigation Scenario",
    "Multi-Tier Failure Chain",
    "Evidence Captured Across Seams",
    "Root-Cause Finding & Fix",
  ];

  const caseStudyAccessors = ["scenario", "chain", "evidence", "outcome"];

  const caseStudyRows = [
    {
      scenario: <strong>Tax Calculation Discrepancy</strong>,
      chain: "Admin Config → Nightly ETL → SQL Database → Checkout UI",
      evidence:
        "Admin panel showing tax configured to 7%, ETL log verifying successful execution, database query returning 7% on tax_rules, and checkout cart UI displaying 10% with identical store_id and region keys in frame.",
      outcome:
        "Regional cache segment failed to invalidate during deployment; checkout fell back to default tier. Resolution added automated cache eviction hooks and segment health monitoring.",
    },
    {
      scenario: <strong>SSO Authentication Loop</strong>,
      chain: "IdP Configuration → OIDC Handshake Logs → Web Client Error",
      evidence:
        "Identity Provider portal showing incorrect redirect URI format, network trace capturing nonce mismatch, and client application landing on a generic authentication failure modal with matching timestamp and client_id.",
      outcome:
        "Remediated redirect URI mismatch and nonce handling. Added explicit correlation ID tracking on frontend error boundaries to speed future triage.",
    },
    {
      scenario: <strong>Role & Permission Drift</strong>,
      chain: "Admin Role Assignment → Audit Stream → User Portal Controls",
      evidence:
        "Admin user management view granting Editor permissions, audit log confirming event emission, user_roles database table showing updated role_id, and user portal still rendering read-only controls.",
      outcome:
        "Portal relied on stale client-side JWT claims. Engineering introduced automated token revocation on permission updates and added an on-demand token refresh trigger.",
    },
    {
      scenario: <strong>Localization Bundle Regression</strong>,
      chain: "Locale Switcher → Bundle Fetch → Component Rerender",
      evidence:
        "Dropdown selecting French locale, network waterfall showing HTTP 404 on modular translation bundle, and resulting view displaying mixed French navigation with fallback English card copy.",
      outcome:
        "Build pipeline omitted new feature namespace from translation asset build. Added CI lint check to fail builds on missing locale namespaces and added E2E locale verification.",
    },
    {
      scenario: <strong>Offline Data Sync Conflict</strong>,
      chain: "Offline Client Mutation → Network Reconnect → Remote Conflict Resolution",
      evidence:
        "Mobile client showing offline field mutation with local timestamp, reconnect sync event, server application log showing silent merge rejection on record_id, and client UI reverting to stale server state.",
      outcome:
        "Conflict resolution algorithm revised to preserve client edits when remote fields remain unmodified. Added client-side conflict resolution banner for user-prompted merges.",
    },
  ];

  const qaPairs = [
    {
      question: "When should a single composite collage be chosen over a multi-file numbered sequence?",
      answer:
        "A single annotated composite collage is optimal for short, linear journeys spanning up to four screens, offering an instant visual overview that can be shared in triage meetings. For complex workflows involving more than four steps, branching decision logic, or high-density DevTools logs, a chronological sequence of individually numbered files preserves readability and prevents visual crowding.",
    },
    {
      question: "How is provenance and environment context preserved across disparate application frames?",
      answer:
        "Ensure every individual capture in the collage retains the browser address bar, route URL, application title, environment badge (DEV, QA, STAGING), and system clock with timezone. Preserving these context anchors guarantees reviewers can verify the exact test tier, tenant, and time window under investigation.",
    },
    {
      question: "Why is stabilizing entity identifiers across frames non-negotiable?",
      answer:
        "Switching test accounts, order numbers, or user IDs between frames breaks the causal chain. Reviewers cannot determine whether a mismatch is an architectural failure or a testing discrepancy. Maintaining identical primary keys (such as user_id, order_id, or transaction_uuid) throughout all captures provides undeniable end-to-end evidence.",
    },
    {
      question: "What is the recommended visual annotation strategy inside a workflow collage?",
      answer:
        "Annotate for intent using concise labels (2 to 5 words) and direct directional vectors. State the causal mechanism plainly (e.g., 'Admin sets tax = 7%', 'DB query returns 7%', 'UI renders 10%'). Exhaustive narrative explanations belong within the ticket reproduction steps; the collage itself must remain visually clear and uncluttered.",
    },
    {
      question: "How should time-dependent workflows (such as cron jobs or queue delays) be documented?",
      answer:
        "Capture distinct before-and-after states with explicit timestamps anchoring the manual or scheduled trigger. If a background worker is scheduled to run every 15 minutes, capture the initial state at the trigger time and the subsequent state after the execution window has elapsed, pairing both with server worker logs to verify whether the job succeeded, stalled, or failed.",
    },
    {
      question: "How can sensitive customer data and credentials be sanitized without degrading technical diagnostic value?",
      answer:
        "Mask or redact Personally Identifiable Information (PII), credit card numbers, passwords, and bearer tokens with solid overlays. Preserve underlying structural artifacts—such as table names, schema column headers, HTTP status codes, and non-sensitive entity IDs—so developers can query and reproduce the state directly.",
    },
    {
      question: "What canonical naming convention reinforces execution sequence across attachments?",
      answer:
        "Prefix filenames with chronological two-digit sequence numbers and the architectural layer: 01-Admin-Config.png, 02-ETL-RunLog.png, 03-DB-RecordQuery.png, 04-Checkout-CartUI.png. This eliminates sorting confusion across file explorers, ticket viewers, and automated notification webhooks.",
    },
    {
      question: "How does a workflow collage integrate with the broader POT Check Case architecture?",
      answer:
        "The workflow collage serves as empirical proof of an integration seam failure across the 360-degree stack. When the underlying defect is resolved, the multi-tier verification sequence is codified into a living Check Case, ensuring that the cross-system contract between UI, background workers, and persistent databases remains permanently defended against regression.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="ss-workflow-collage-heading"
        heading="Workflow Collage: Multi-Screen Forensic Narratives"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="ss-workflow-collage"
        dataTestId="ss-workflow-collage"
        ariaLabel="Workflow collage introduction"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Ap-Ap.png"
        imageAlt="Workflow collage showing multiple application screens arranged with arrows"
      >
        <p>
          A <strong>Workflow Collage</strong> captures an end-to-end user journey or multi-system architectural transaction in a single coherent visual artifact. Rather than attaching isolated, out-of-context screenshots, practitioners assemble either a <strong>single annotated composite collage</strong> or a <strong>strictly numbered visual sequence</strong> that preserves state transitions, operational context, and cross-service dependencies.
        </p>

        <p>
          Modern architectures rarely fail in a single isolated component. Failures occur across integration seams: configuration in an administrative console, asynchronous data transit across message queues, batch ETL jobs, relational database commits, and ultimate frontend rendering. The workflow collage makes this system-of-systems visible, exposing where intended state diverged from observed runtime behavior.
        </p>

        <p>
          This methodology is essential for defects that resist simple verbal summaries: cache invalidation lags, partial database syncs, permission drift, SSO handshake loops, localization regressions, and time-dependent cron failures. Showing the chronological order of operations, consistent entity identifiers, and visible environment markers converts subjective debate into an indisputable diagnostic narrative.
        </p>

        <Callout type="note">
          A workflow collage does not merely document that a screen looks incorrect. It maps the operational causality across systems, proving where configuration, background workers, and persistence failed to align with the client interface.
        </Callout>
      </CourseContent>

      {/* 3. High-Density Mental Model / Contrast Panels */}
      <Columns
        id="workflow-collage-comparison"
        heading="Visual Evidence Paradigms: Disconnected Attachments vs. Forensic Collages"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      {/* 4. Strategic Operational Value */}
      <CourseContent
        id="ss-workflow-why-matters"
        dataTestId="ss-workflow-why-matters"
        ariaLabel="Strategic value of workflow collages"
        colorClass="lite-blue"
        heading="Operational Value of Multi-System Evidence"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Accelerated Triage and Root-Cause Isolation:</strong> Side-by-side state transitions expose the precise point of divergence, narrowing investigation from &ldquo;somewhere in the platform&rdquo; to an exact architectural layer (administrative configuration, worker queue, database persistence, or frontend rendering).
          </li>
          <li>
            <strong>Superior Diagnostic Fidelity:</strong> Explicitly mapping dependencies—such as Admin Setting → Nightly Worker → Database Mutation → Client UI Render—separates root causes from downstream visual symptoms.
          </li>
          <li>
            <strong>Cross-Functional Alignment:</strong> Product managers, software engineers, QA practitioners, data leads, and DevOps engineers evaluate shared empirical evidence rather than personal assumptions, eliminating circular discussions.
          </li>
          <li>
            <strong>Auditability and Regulatory Defense:</strong> When defects involve financial calculations, tax rates, data access permissions, or sensitive customer records, a complete visual and technical audit trail serves as defensible compliance documentation.
          </li>
        </ul>
      </CourseContent>

      {/* 5. Best Practices & Tactical Guidelines */}
      <CourseContent
        id="ss-workflow-best-practices"
        dataTestId="ss-workflow-best-practices"
        ariaLabel="Best practices for workflow collages"
        colorClass="lite-blue-r"
        heading="Best Practices for Constructing Workflow Collages"
        headingLevel="h3"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/Wfl-Best.png"
        imageAlt="Workflow collage best practices with annotations and sequence examples"
      >
        <ul>
          <li>
            <strong>Select the Appropriate Presentation Format:</strong> Utilize a <strong>single composite collage</strong> for compact, linear workflows of up to four screens. Transition to a <strong>chronologically numbered sequence of separate files</strong> for longer or branching journeys to preserve image resolution and avoid visual overcrowding.
          </li>
          <li>
            <strong>Preserve Environmental Provenance:</strong> Keep the browser address bar, tab header, environment badge (DEV, QA, STAGING, PROD), and system clock with timezone offset visible. Grounding each frame in real time anchors evidence to system reality.
          </li>
          <li>
            <strong>Maintain Entity Continuity Across Frames:</strong> Use identical entity identifiers (such as <code>order_id</code>, <code>user_id</code>, or <code>product_sku</code>), consistent test accounts, and identical search filters across all captures. Explicitly highlight these shared keys in callout annotations so engineers can query logs with the exact runtime tokens.
          </li>
          <li>
            <strong>Follow the Canonical Architectural Chain:</strong> Present evidence in natural system execution order: <strong>Admin Configuration → Integration / Middleware Logs → Database Query → End-User Interface</strong>. Incorporate relevant network payloads, ETL execution status, message queue details, or OAuth/OIDC traces where applicable.
          </li>
          <li>
            <strong>Maintain Strict Visual Consistency:</strong> Apply uniform browser zoom (100%), native display resolution, and consistent theme modes (light or dark) across all screens. Avoid random scaling variations that distract reviewers from the functional contradiction.
          </li>
          <li>
            <strong>Capture State Transitions and Triggers:</strong> Frame clear before-and-after states and explicitly reference background sync intervals or manual trigger actions (such as &ldquo;Trigger Sync Worker&rdquo;, &ldquo;Evict Cache Segment&rdquo;, or &ldquo;Re-authenticate Session&rdquo;).
          </li>
          <li>
            <strong>Integrate Concrete Data Telemetry:</strong> For persistence validation, include the exact SQL statement and output rows. For network and console diagnostics, highlight the unique correlation ID, HTTP status code, and payload response attributes.
          </li>
          <li>
            <strong>Annotate for Causal Intent:</strong> Apply short, focused callouts such as <code>Config sets tax = 7%</code>, <code>ETL ran 02:00 UTC</code>, <code>DB table stores 7%</code>, and <code>UI renders 10%</code>. Keep detailed narrative explanations in the ticket description, ensuring the collage remains visually scannable.
          </li>
          <li>
            <strong>Sanitize Sensitive Data:</strong> Redact customer credentials, credit card details, and personal tokens using solid masking. Preserve structural database tables, column names, and primary keys so technical reproduction remains unblocked.
          </li>
          <li>
            <strong>Enforce Canonical Chronological Naming:</strong> Apply structured filenames matching execution order: <code>01-Admin-TaxConfig.png</code>, <code>02-ETL-JobHistory.png</code>, <code>03-DB-TaxRulesQuery.png</code>, and <code>04-Checkout-CartUI.png</code>.
          </li>
        </ul>

        <Callout type="tip">
          <strong>Choosing Collage vs. Sequence:</strong> For short linear flows (≤ 4 steps), a single unified collage communicates the breakdown at a glance. For complex multi-branch flows or large data grids, switch to a numbered sequence so every asset remains legible at native resolution.
        </Callout>
      </CourseContent>

      {/* 6. Empirical Case Studies */}
      <Table
        id="ss-workflow-examples-table"
        heading="Empirical Case Studies: Multi-System Root-Cause Isolations"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={caseStudyHeaders}
        accessors={caseStudyAccessors}
        rows={caseStudyRows}
      />

      {/* 7. Failure Modes & Operational Pitfalls */}
      <CourseContent
        id="ss-workflow-drawbacks"
        dataTestId="ss-workflow-drawbacks"
        ariaLabel="Drawbacks and risks for workflow collages"
        colorClass="lite-blue-r"
        heading="Common Pitfalls and Anti-Patterns"
        headingLevel="h3"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/Wfl-Bad.png"
        imageAlt="Annotated collage drawbacks and clutter anti-patterns"
      >
        <ul>
          <li>
            <strong>Visual Overcrowding:</strong> Squeezing too many screens, large data grids, or excessive commentary into a single composite image destroys resolution and impairs legibility.
          </li>
          <li>
            <strong>Temporal and State Drift:</strong> Capturing intermediate steps hours apart allows background data mutations or subsequent deployments to alter the system state, creating unrepeatable evidence.
          </li>
          <li>
            <strong>Contextual Discontinuity:</strong> Fluctuating zoom levels, switching browser themes between frames, or changing test accounts mid-sequence obscures causality.
          </li>
          <li>
            <strong>Unredacted Confidentiality Breaches:</strong> Leaving production customer credentials, authentication tokens, or personal identifiers unmasked creates security liabilities.
          </li>
          <li>
            <strong>Ambiguous or Inverted Sequencing:</strong> Omitting step index numbers or crossing directional arrows misrepresents the execution order and misleads triage.
          </li>
          <li>
            <strong>Omission of Intermediate Seams:</strong> Showing only the admin setup and final UI failure while omitting database records or worker logs leaves the actual point of failure ambiguous.
          </li>
          <li>
            <strong>Uncompressed Asset Bloat:</strong> Attaching massive raw image files or multi-megabyte PDFs slows down ticket loading and team triage workflows.
          </li>
        </ul>

        <Callout type="warning">
          <strong>The Continuity Axiom:</strong> If an entity identifier changes between Step 1 and Step 3, the evidence does not demonstrate a software failure—it demonstrates broken test execution. Maintain identical test entities throughout the entire capture chain.
        </Callout>
      </CourseContent>

      {/* 8. Systematic Pre-Flight Checklist */}
      <CourseContent
        id="ss-workflow-checklist"
        dataTestId="ss-workflow-checklist"
        ariaLabel="Checklist before attaching workflow collages"
        colorClass="lite-blue"
        heading="Pre-Flight Verification Checklist"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Entity Consistency:</strong> Identical primary keys (order ID, customer UUID, tenant tag) are clearly visible across every capture frame.
          </li>
          <li>
            <strong>Clear Sequential Ordering:</strong> Chronological order is unambiguous, with filenames and on-canvas numbers strictly aligned (01, 02, 03).
          </li>
          <li>
            <strong>Contextual Anchors Preserved:</strong> URLs, environment badges (DEV, QA, STAGING), and system clocks with timezone offsets are visible where relevant.
          </li>
          <li>
            <strong>Visual Uniformity:</strong> Identical test account, standard 100% zoom, native resolution, and consistent theme mode are maintained across all shots.
          </li>
          <li>
            <strong>Integration Layer Evidence:</strong> Intermediate technical proof (network response, console stack trace, ETL worker log, or queue status) is included where appropriate.
          </li>
          <li>
            <strong>Data Integrity Verification:</strong> Database captures include the exact SQL query string, evaluated parameters, and returned result rows.
          </li>
          <li>
            <strong>Surgical Annotations:</strong> Visual callouts are concise (2 to 5 words), utilizing non-overlapping arrows and boundary perimeters positioned outside active data values.
          </li>
          <li>
            <strong>Data Sanitization:</strong> All PII, customer secrets, and authentication bearer tokens are masked with solid fills while preserving column boundaries.
          </li>
          <li>
            <strong>Raw Telemetry in Description:</strong> Raw SQL statements, cURL requests, and server log URLs are provided in the ticket body for instant copy-paste reproduction.
          </li>
        </ul>
      </CourseContent>

      {/* 9. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-workflow"
        heading="Workflow Collage: Architectural Inquiries"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSWorkflows);