import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SSWorkflowCollage() {
  return (
    <>
      {/* Intro + Why it matters */}
      <hr />
      <CourseContent
        heading="Workflow Collage"
        headingLevel="h1"
        id="ss-workflow-collage"
        imageSrc={`images/lms/issue/screenshot/SS-Ap-Ap.png`}
        imageAlt="Workflow collage showing multiple application screens arranged with arrows"
      >
        <section aria-labelledby="ss-workflow-collage">
          <p>
            A <strong>Workflow Collage</strong> captures an end-to-end journey
            or multi-screen process in one coherent artifact. Instead of
            isolated screenshots, you assemble either a{" "}
            <strong>single annotated collage</strong> or a
            <strong> well-numbered sequence</strong> to preserve context, state
            transitions, and dependencies across systems. The goal is to make
            the system-of-systems visible: how configuration in one place, data
            in transit, and UI rendering combine to produce the outcome under
            investigation.
          </p>
          <p>
            This format is crucial for defects that are hard to verbalize: cache
            invalidation, partial syncs, permissions drift, SSO handshakes,
            localization regressions, or time-dependent failures. By showing the{" "}
            <strong>order of operations</strong>,
            <strong> the same entity identifiers</strong>, and{" "}
            <strong>consistent environment cues</strong>
            across screens, you turn ambiguity into a verifiable narrative that
            engineers can reproduce quickly.
          </p>

          <h3>Why it matters</h3>
          <ul>
            <li>
              <strong>Speeds triage and reproduction:</strong> Side-by-side
              state changes expose the first point of divergence, narrowing the
              search from “everywhere” to a specific layer (config, integration,
              DB, or UI).
            </li>
            <li>
              <strong>Improves diagnosis quality:</strong> Collages make hidden
              dependencies explicit (e.g., Admin setting → nightly job → DB
              update → UI render) and help distinguish cause from symptom.
            </li>
            <li>
              <strong>Aligns cross-functional teams:</strong> Product, QA, Dev,
              Data, and Ops discuss evidence, not opinions. This cuts
              back-and-forth and accelerates fixes.
            </li>
            <li>
              <strong>Supports audit/compliance:</strong> When the defect
              affects pricing, taxes, permissions, or user data, a complete
              visual trail is defensible documentation.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices */}
      <CourseContent
        colorClass="best-practices"
        heading="How to Do It: Best Practices for Workflow Collages"
        headingLevel="h2"
        id="ss-workflow-best-practices"
        imageSrc={`images/lms/issue/screenshot/Wfl-Best.png`}
        imageAlt="Workflow collage best practices with annotations and sequence examples"
      >
        <section aria-labelledby="ss-workflow-best-practices">
          <ul>
            <li>
              <strong>Select the right format:</strong> Use a{" "}
              <strong>single annotated collage</strong>
              for short, linear flows (up to four screens). Switch to{" "}
              <strong>sequential screenshots</strong>
              for longer or branching journeys to avoid clutter while preserving
              order.
            </li>
            <li>
              <strong>Preserve provenance:</strong> Keep the{" "}
              <strong>URL bar</strong>, <strong>tab title</strong>,
              <strong> environment label</strong> (e.g., staging vs prod), and{" "}
              <strong>timestamps/timezone</strong>
              visible. This anchors each screen to a verifiable context.
            </li>
            <li>
              <strong>Stabilize identity across shots:</strong> Use the{" "}
              <strong>same entity IDs</strong>
              (order_id, user_id, product_id), same test account, and consistent
              filters. Reflect these in annotations so engineers can replay with
              identical keys.
            </li>
            <li>
              <strong>Show the canonical chain:</strong> If multiple systems are
              involved, present in natural order:{" "}
              <strong>Admin → Integration/Logs → Database → End-User UI</strong>
              . Where relevant, include API/console logs, ETL run history,
              queue/message details, or SSO logs.
            </li>
            <li>
              <strong>Control visual noise:</strong> Use concise arrows, step
              numbers, and short labels. Maintain{" "}
              <strong>consistent zoom, resolution, and theme</strong>{" "}
              (light/dark) to prevent accidental differences from distracting
              the reader.
            </li>
            <li>
              <strong>Expose state transitions:</strong> Capture{" "}
              <strong>before/after</strong> moments and reference{" "}
              <strong>sync schedules</strong> or{" "}
              <strong>manual triggers</strong>
              (e.g., “Run sync now,” “Invalidate cache,” “Log out/in to refresh
              token”).
            </li>
            <li>
              <strong>Be precise with data evidence:</strong> For DB shots, show
              the <strong>exact query</strong>
              and result rows; for console/network, highlight the{" "}
              <strong>request ID</strong>, status, and payload fields that
              correlate to the entity on screen.
            </li>
            <li>
              <strong>Annotate for intent, not essays:</strong> Use labels like
              “Config sets tax=7%,” “Sync ran at 02:00 UTC,” “DB shows 7%,” “UI
              renders 10%.” Keep narration in the issue body; keep the collage
              visual.
            </li>
            <li>
              <strong>Protect sensitive data:</strong> Redact tokens, emails, or
              card numbers. Preserve structure (table/column names, primary
              keys) so reproduction remains possible without leaking secrets.
            </li>
            <li>
              <strong>Name and order consistently:</strong> File names like
              <strong> 01-Admin-Tax.png</strong>,{" "}
              <strong>02-ETL-Run.png</strong>,<strong> 03-DB-Tax.png</strong>,{" "}
              <strong>04-Checkout-UI.png</strong> reinforce sequence and help
              reviewers navigate quickly.
            </li>
          </ul>

          <Callout type="tip" title="Choosing Collage vs Sequence" compact>
            For short flows, a single collage is faster to grasp and easier to
            share. If you need more than four screens or have branches, switch
            to a sequence and keep each frame readable, numbered, and
            consistently styled.
          </Callout>

          <Callout type="info" title="Helpful Extras" compact>
            Include a brief legend for arrow colors or step numbers; link the
            collage to logs or dashboards; attach raw SQL or cURL commands in
            the issue body for copy/paste reproduction.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples — Mini Case Studies */}
      <CourseContent
        colorClass="examples"
        heading="Examples — Mini Case Studies for Workflow Collages"
        headingLevel="h3"
        id="ss-workflow-examples"
        imageSrc={`images/lms/issue/screenshot/SS-Annotated.png`}
        imageAlt="Annotated collage example with arrows, highlights, and labels"
      >
        <section aria-labelledby="ss-workflow-examples">
          <article>
            <h4>1) Tax Mismatch — Admin Config → ETL → DB → Checkout UI</h4>
            <p>
              <strong>What happened:</strong> Customers are charged 10% tax in
              checkout, while the business expects 7% for the region.
            </p>
            <p>
              <strong>What was captured:</strong> Admin shows tax rate set to
              7%. ETL job history indicates a successful nightly run. DB query
              on <strong>tax_rules</strong> returns 7% for the region and
              merchant. The checkout UI renders 10% for the same cart and
              region. Collage labels identify the region code and store_id
              across all shots.
            </p>
            <p>
              <strong>Outcome:</strong> Root cause traced to a cache layer: UI
              fell back to a default rate when a regional cache segment failed
              to refresh. Fix introduced post-update cache invalidation and a
              health check on region segments.
            </p>
          </article>

          <article>
            <h4>2) SSO Loop — IdP Config → OIDC Logs → App Error</h4>
            <p>
              <strong>What happened:</strong> Users bounce between the IdP and
              the app with a generic sign-in error.
            </p>
            <p>
              <strong>What was captured:</strong> IdP shows the application
              registered with incorrect redirect URI. OIDC logs reveal nonce
              mismatch. The app UI shows a generic error with timestamp. The
              collage aligns the client_id, tenant, and timestamp across all
              screens.
            </p>
            <p>
              <strong>Outcome:</strong> Correct redirect URI and nonce handling.
              Added a targeted UI error with correlation ID to speed future
              diagnosis.
            </p>
          </article>

          <article>
            <h4>
              3) Permission Drift — Admin Role Grant → Audit Log → Portal
              Controls
            </h4>
            <p>
              <strong>What happened:</strong> A user granted Editor role still
              sees read-only controls.
            </p>
            <p>
              <strong>What was captured:</strong> Admin role assignment shows
              Editor granted. Audit log confirms the event. DB{" "}
              <strong>user_roles</strong> table reflects the role. Portal UI
              still disables edit actions. Sequence shows a manual{" "}
              <strong>token refresh</strong> resolves the issue temporarily.
            </p>
            <p>
              <strong>Outcome:</strong> Portal relied on stale JWT claims.
              Engineering added an automatic token refresh on role change and a
              “Refresh permissions” action in the UI.
            </p>
          </article>

          <article>
            <h4>
              4) Localization Regression — Language Switch → Reload → Mixed
              Locale
            </h4>
            <p>
              <strong>What happened:</strong> After switching to French, several
              components remain English.
            </p>
            <p>
              <strong>What was captured:</strong> Step-by-step sequence:
              Language dropdown selection, page reload, components rendered with
              English strings next to French content. Network panel shows a
              missing translation bundle for a module.
            </p>
            <p>
              <strong>Outcome:</strong> Build pipeline failed to include a new
              namespace. Fix added a lint to block merges if locales are missing
              and an E2E test asserting language switch completeness.
            </p>
          </article>

          <article>
            <h4>
              5) Mobile Sync Conflict — Offline Edit → Reconnect → Merge Failure
            </h4>
            <p>
              <strong>What happened:</strong> A field edited offline is lost
              after reconnecting.
            </p>
            <p>
              <strong>What was captured:</strong> Device screen shows the
              offline edit timestamp. Reconnect triggers sync. Server log
              screenshot shows a conflict on the record_id. Final UI shows the
              older value. The collage lines up record_id and timestamps across
              device and server.
            </p>
            <p>
              <strong>Outcome:</strong> Conflict resolution strategy revised to
              preserve client-side edits when server version is unchanged for
              other fields. Added a conflict banner prompting user choice.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks — full section since we have >5 distinct points */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/Wfl-Bad.png`}
        imageAlt="Annotated collage Drawbacks"
        colorClass="drawback"
        heading="Drawbacks and Risks for Workflow Collages"
        headingLevel="h4"
        id="ss-workflow-drawbacks"
      >
        <section aria-labelledby="ss-workflow-drawbacks">
          <ul>
            <li>
              <strong>Clutter risk:</strong> Over-annotating or packing too many
              screens into one frame reduces legibility.
            </li>
            <li>
              <strong>State drift:</strong> Capturing steps minutes apart can
              introduce unintended differences; timebox captures.
            </li>
            <li>
              <strong>Inconsistent context:</strong> Different zooms, themes, or
              accounts make cross-frame comparison harder.
            </li>
            <li>
              <strong>Privacy exposure:</strong> Tokens, emails, and IDs may
              leak if not redacted; always sanitize.
            </li>
            <li>
              <strong>Misleading order:</strong> If sequence labels are missing
              or wrong, reviewers misinterpret causality.
            </li>
            <li>
              <strong>Partial coverage:</strong> Omitting integration logs or DB
              evidence shifts discussion back to guesswork.
            </li>
            <li>
              <strong>File bloat:</strong> Massive images or PDFs slow issue
              tools; balance resolution with readability.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Checklist — full section with >5 points (Yellow) */}
      <CourseContent
        colorClass="check-list"
        heading="Checklist — Before You Attach"
        headingLevel="h4"
        id="ss-workflow-checklist"
      >
        <section aria-labelledby="ss-workflow-checklist">
          <ul>
            <li>
              Intro image present and clear; entity IDs visible across all
              frames.
            </li>
            <li>
              Sequence is obvious: filenames and on-image numbering match.
            </li>
            <li>
              URLs, environment labels, and timestamps captured where relevant.
            </li>
            <li>
              Same account, same viewport, consistent zoom/theme across shots.
            </li>
            <li>
              Integration evidence included (logs, ETL/queue run, network trace)
              if applicable.
            </li>
            <li>
              DB query shows exact keys and result rows; sensitive data
              redacted.
            </li>
            <li>
              Annotations minimal and functional (arrows, short labels, step
              numbers).
            </li>
            <li>
              Saved raw queries/commands and links to logs in the issue body.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* QA Content — Prasn Uttar (always last, didactic) */}
      <PrsnUttar
        heading="Workflow Collage"
        id="qa-workflow"
        qaPairs={[
          {
            question: "When should I choose a single collage vs a sequence?",
            answer:
              "Use a single annotated collage when the story is linear and ≤4 screens; it’s fast to understand and easy to share. If you have more steps or branches, switch to a numbered sequence so each frame stays readable without dense annotation.",
          },
          {
            question:
              "How do I keep the evidence reproducible for engineering?",
            answer:
              "Preserve provenance: include URLs, environment labels, timestamps, and the same entity identifiers. Show exact SQL or request payloads, and keep zoom/theme consistent. Redact sensitive values but preserve structure like table/column names and primary keys.",
          },
          {
            question: "What should my annotation strategy be?",
            answer:
              "Annotate for intent. Use short labels that capture causal links (e.g., Config sets tax=7%, ETL ran at 02:00 UTC, DB shows 7%, UI renders 10%). Avoid long text inside images—keep detailed reasoning in the issue body.",
          },
          {
            question: "What if my flow is time-dependent (e.g., nightly sync)?",
            answer:
              "Capture before/after states and reference the schedule or manual trigger. If a delay is expected, note the exact trigger time and capture again after propagation. This proves whether the issue is timing-related or a true logic defect.",
          },
          {
            question:
              "How do I handle multi-application captures without overwhelming the viewer?",
            answer:
              "Follow the canonical chain: Admin → Integration/Logs → Database → UI. Limit to the smallest set that proves the hypothesis. If the collage gets cramped, move to a sequence, and keep each step simple and legible.",
          },
          {
            question: "What are the most common pitfalls to avoid?",
            answer:
              "Unordered images, mixed zoom levels, missing IDs, absent integration evidence, and over-annotation. These force reviewers to guess about causality and slow triage.",
          },
          {
            question: "Can I mix a collage summary with a detailed sequence?",
            answer:
              "Yes. Lead with a compact collage that tells the story at a glance, then attach a numbered sequence for full fidelity. This is ideal when leadership needs the big picture and engineers need the granular steps.",
          },
          {
            question:
              "How do I protect privacy while keeping the capture useful?",
            answer:
              "Redact tokens, emails, and PII. Keep structural markers—table names, columns, IDs—so developers can reproduce. If you blur values, add a label indicating the field type to preserve meaning.",
          },
          {
            question: "What file naming scheme helps reviewers?",
            answer:
              "Prefix with step numbers and system names: 01-Admin-Config.png, 02-ETL-Run.png, 03-DB-Query.png, 04-UI-Checkout.png. This mirrors on-image numbering and prevents ordering errors in attachments.",
          },
          {
            question:
              "How does this integrate with my Check Case and Issue template?",
            answer:
              "Reference the same entity IDs in your Check Case steps and in the collage annotations. Link the collage in the Issue’s Evidence section and list each frame with a one-line purpose summary. This keeps your test procedure, evidence, and defect narrative aligned.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSWorkflowCollage);
