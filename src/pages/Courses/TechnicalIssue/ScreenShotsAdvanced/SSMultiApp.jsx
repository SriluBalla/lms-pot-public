import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SSMultiApp() {
  return (
    <>
      <hr />

      {/* Intro (h1, default color, image REQUIRED) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/SS-Ap-Ap.png`}
        imageAlt="Collage of multiple applications showing end-to-end issue flow"
        heading="Multiple Application Screenshots"
        headingLevel="h1"
        id="multi-app-issues"
        data-testid="course-content--multi-app-issues"
      >
        <section
          aria-labelledby="multi-app-issues"
          data-testid="section--multi-app-issues"
        >
          <p>
            When a defect spans <strong>multiple applications</strong>—for
            example an Admin Console, a background{" "}
            <strong>sync service / job</strong>, a <strong>database</strong>,
            and the <strong>end-user portal</strong>—the only way to avoid
            guesswork is to capture the entire flow. Your goal is to render the
            system-of-systems visible: show the
            <strong> configuration</strong> that drives behavior, the{" "}
            <strong>data state</strong> at rest, any{" "}
            <strong>integration/sync events</strong> in-between, and the{" "}
            <strong>UI outcome</strong>. Done well, these screenshots accelerate
            triage, reduce debate, and point engineers toward the most probable
            root cause.
          </p>

          {/* Why it matters (nested, h3) */}
          <section
            aria-labelledby="multi-app-why"
            data-testid="section--multi-app-why"
          >
            <h3 id="multi-app-why">Why it matters</h3>
            <ul>
              <li>
                <strong>Faster triage:</strong> Side-by-side evidence collapses
                the search space by showing where the data or behavior diverges
                first.
              </li>
              <li>
                <strong>Root-cause isolation:</strong> Distinguishes config
                defects (admin layer), integration defects (sync job, API,
                queue), data defects (DB constraints) and UI defects
                (rendering/logic) without speculation.
              </li>
              <li>
                <strong>Cross-team alignment:</strong> Product, QA, Dev, and Ops
                collaborate around the same artifact, cutting down
                back-and-forth and finger-pointing.
              </li>
              <li>
                <strong>Compliance & audit:</strong> An end-to-end capture is
                traceable documentation when issues impact price, tax,
                permissions, or regulated content.
              </li>
            </ul>
          </section>
        </section>
      </CourseContent>

      {/* Best Practices (h2, Green) */}
      <CourseContent
        colorClass="best-practices"
        heading="Recomended Practices for Multi-Application Screenshots"
        headingLevel="h2"
        id="multi-app-best-practices"
        data-testid="course-content--multi-app-best-practices"
      >
        <section
          aria-labelledby="multi-app-best-practices"
          data-testid="section--multi-app-best-practices"
        >
          <ul>
            <li>
              <strong>Capture the canonical chain:</strong> Present in the
              natural order: Admin → Integration/Logs → Database → End-User UI.
              If an ETL or message bus is involved, include the job detail / run
              history or queue inspector.
            </li>
            <li>
              <strong>Preserve provenance:</strong> Keep the URL bar, tab title,
              app identity, and environment (e.g., <code>staging</code> vs{" "}
              <code>prod</code>) visible. Include timestamps/timezones when
              relevant.
            </li>
            <li>
              <strong>Make relationships legible:</strong> Add arrows, step
              numbers, and short labels that indicate dependency direction
              (e.g., “Config feeds nightly sync → updates price in DB → UI
              renders price”).
            </li>
            <li>
              <strong>Interrogate state transitions:</strong> If the problem
              requires time to propagate, capture before/after and note the sync
              schedule or manual trigger used.
            </li>
            <li>
              <strong>Query precisely:</strong> In DB screenshots, show the
              exact SQL (redact secrets) and the record IDs used by the UI. This
              lets developers reproduce with the same primary keys.
            </li>
            <li>
              <strong>Prefer a single annotated collage</strong> for short flows
              (&le; 4 screens). For longer or branching flows, switch to
              sequential images with consistent numbering.
            </li>
            <li>
              <strong>Control visual noise:</strong> Crop only irrelevant
              whitespace, not context. Use consistent zoom and resolution across
              all images to keep comparisons faithful.
            </li>
          </ul>
        </section>

        <Callout
          type="tip"
          title="Workflow Collage vs Sequence"
          compact
          dataTestId="callout--multi-app-collage"
          listItems={[
            "If a collage starts to feel cramped, move to a numbered sequence (1, 2, 3, 4) and keep arrows minimal.",
            "When sensitive, blur tokens/IDs but leave structural cues (table name, column, PK) intact.",
          ]}
        />
      </CourseContent>

      {/* Examples (h3, Violet) */}
      <CourseContent
        colorClass="examples"
        heading="Examples — Mini Case Studies"
        headingLevel="h3"
        id="multi-app-examples"
        data-testid="course-content--multi-app-examples"
        imageSrc={`images/lms/issue/screenshot/MultiApp-Examples.png`}
        imageAlt="Case studies illustrating multi-application evidence patterns"
      >
        <section
          aria-labelledby="multi-app-examples"
          data-testid="section--multi-app-examples"
        >
          <article>
            <h4>1) Tax Mismatch: Admin Config → DB → Checkout UI</h4>
            <p>
              <strong>What happened:</strong> Merchants report incorrect tax at
              checkout.
            </p>
            <p>
              <strong>What was captured:</strong> Admin shows tax ={" "}
              <code>7%</code>. SQL query on
              <code>tax_rules</code> returns <code>7%</code> for the same
              region. Checkout UI renders <code>10%</code>. Screens include
              URLs, timestamps, and the same store_id/region_code.
            </p>
            <p>
              <strong>Outcome:</strong> Evidence suggests UI logic is using a
              fallback region (10%) when cache misses occur. Engineering fixed
              cache invalidation on tax rule updates; issue resolved.
            </p>
          </article>

          <article>
            <h4>
              2) Missing Items: List Setup → Sync Job → Front-End Rendering
            </h4>
            <p>
              <strong>What happened:</strong> Admin list has 5 SKUs; customer
              page shows only 3.
            </p>
            <p>
              <strong>What was captured:</strong> Admin list (5 items) → Sync
              job run history shows partial failure on two SKUs → DB table{" "}
              <code>catalog_items</code> has 5 rows → UI renders 3. Screens
              highlight the failing sync run and the two missing item_ids.
            </p>
            <p>
              <strong>Outcome:</strong> Root cause in the ETL mapping (null
              category blocked rendering). Mapping fixed; added data validation
              to prevent silent drops; added alerting for partial sync failures.
            </p>
          </article>

          <article>
            <h4>3) Permissions Drift: Admin Role → Audit Log → User Portal</h4>
            <p>
              <strong>What happened:</strong> User should have Edit but sees
              Read-only.
            </p>
            <p>
              <strong>What was captured:</strong> Admin grants{" "}
              <code>role=Editor</code> → Audit log shows the grant → DB{" "}
              <code>user_roles</code> reflects Editor → Portal still disables
              edit controls.
            </p>
            <p>
              <strong>Outcome:</strong> Portal relied on a stale JWT claim. Fix:
              force token refresh on role change and add a “Refresh permissions”
              action. Added E2E test to assert capability toggling.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks (few points → Warning callout per spec) */}
      <Callout
        type="warning"
        title="Common Pitfalls to Avoid"
        dataTestId="callout--multi-app-pitfalls"
        listItems={[
          "Unordered screenshots that obscure the flow.",
          "Missing labels/IDs so teams can’t correlate the same entity across apps.",
          "Over-annotation or mixed zoom levels that hinder comparison.",
          "Capturing only the failing app and skipping upstream/downstream evidence.",
        ]}
      />

      {/* Checklist (concise → Info callout per spec) */}
      <Callout
        type="info"
        title="Quick Checklist"
        dataTestId="callout--multi-app-checklist"
        listItems={[
          "Admin, Integration/Logs, DB, and UI all represented?",
          "Same entity identifiers across shots (e.g., order_id, user_id)?",
          "URLs/env/timestamps visible where relevant?",
          "Consistent zoom and readable annotations?",
          "Sequence clear (numbers) or collage legible?",
        ]}
      />

      {/* Prasn Uttar (always last, deeper and didactic) */}
      <PrsnUttar
        id="qa-multi-app"
        heading="Multi-Application Screenshots"
        qaPairs={[
          {
            question: "What defines a multi-application issue?",
            answer:
              "Any defect where behavior spans two or more systems (admin/back office, integration/sync, database, UI). The signal is a mismatch between layers—for example, correct config and DB values but incorrect UI output.",
          },
          {
            question:
              "Why is the canonical order Admin → Integration/Logs → DB → UI recommended?",
            answer:
              "It mirrors how state flows: intent/config is set in Admin, jobs/APIs move or transform data, the DB persists ground truth, and the UI consumes it. Capturing in this order reveals the first divergence and narrows root cause quickly.",
          },
          {
            question:
              "When should I prefer a collage versus sequential images?",
            answer:
              "Use a single annotated collage for short, linear stories (≤4 screens). For longer or branching flows, switch to a numbered sequence to keep each step readable and reduce annotation clutter.",
          },
          {
            question: "How do I keep evidence reproducible for engineering?",
            answer:
              "Preserve provenance (URLs, env, timestamps), show exact queries and IDs, and keep zoom consistent. If sensitive, redact secrets but preserve structure (table/column names, primary keys).",
          },
          {
            question:
              "What’s the most common root-cause pattern in multi-app defects?",
            answer:
              "Stale or partial propagation—e.g., cache not invalidated after admin changes, partial sync failures, or UI relying on outdated tokens/claims. Your evidence should either confirm propagation or pinpoint where it stalled.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSMultiApp);
