import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SSDevTools() {
  return (
    <>
      {/* Intro + Why it matters */}
      <hr />
      <CourseContent
        heading="Side-by-Side Browser DevTools"
        headingLevel="h1"
        id="ss-devtools"
        imageSrc={`images/lms/issue/screenshot/SS-DevTools.png`}
        imageAlt="UI and Chrome DevTools side by side showing console errors and failed network requests"
      >
        <section aria-labelledby="ss-devtools">
          <p>
            Capturing the UI <strong>together with</strong> the browser’s
            Developer Tools (DevTools) turns invisible front-end problems into
            actionable evidence. When Console, Network, and CSS panels appear in
            the same frame as the user interface, you expose missing resources,
            JavaScript exceptions, failed API calls, caching anomalies, and
            style specificity conflicts without forcing engineers to guess.
          </p>

          <h3>Why it matters</h3>
          <ul>
            <li>
              <strong>Faster triage:</strong> A single image shows both the
              symptom (UI) and the mechanism (error/response/override),
              narrowing the search space immediately.
            </li>
            <li>
              <strong>Root-cause isolation:</strong> Distinguish{" "}
              <strong>client logic</strong> issues (TypeError, null access),{" "}
              <strong>network/integration</strong> failures (4xx/5xx, CORS), and{" "}
              <strong>presentation</strong> bugs (CSS cascade, computed styles).
            </li>
            <li>
              <strong>Repro fidelity:</strong> Status codes, request IDs, and
              headers provide a precise trail for back-end teams to replay or
              trace in logs.
            </li>
            <li>
              <strong>Risk visibility:</strong> DevTools reveals leaked PII or
              tokens, blocked third-party scripts, and security
              misconfigurations before they hit production users.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices */}
      <CourseContent
        colorClass="best-practices"
        heading="How to Do It: Best Practices for Side-by-Side DevTools Screenshots"
        headingLevel="h2"
        id="ss-devtools-best-practices"
        imageSrc={`images/lms/issue/screenshot/SS-DevTools-Best.png`}
        imageAlt="Best practices overlay showing Console, Network, and Styles panels captured with the UI"
      >
        <section aria-labelledby="ss-devtools-best-practices">
          <ul>
            <li>
              <strong>Pick the right panel for the hypothesis:</strong> Console
              for exceptions and warnings; Network for request/response details
              (method, URL, status, timing, payload, headers);
              Elements/Styles/Computed for layout and specificity; Coverage for
              unused code; Performance or Lighthouse for page-level regressions.
            </li>
            <li>
              <strong>Preserve provenance:</strong> Keep the{" "}
              <strong>URL bar</strong>, environment label, and a visible{" "}
              <strong>timestamp</strong>. If available, surface a{" "}
              <strong>request ID</strong>
              or correlation ID to link with server logs.
            </li>
            <li>
              <strong>Show full request context:</strong> In Network, select the
              failing call and capture the
              <strong> Headers</strong> (method, status, content-type, CORS),{" "}
              <strong>Request</strong> (body),
              <strong> Response</strong> (JSON/message), and{" "}
              <strong>Timing</strong> (DNS, TTFB, content download).
            </li>
            <li>
              <strong>Stabilize the environment:</strong> For cache suspects,
              check <strong>Disable cache</strong>
              (with DevTools open) and <strong>Hard Reload</strong>. For slow
              resources, apply <strong>throttling</strong>
              to demonstrate impact (e.g., Fast 3G).
            </li>
            <li>
              <strong>Make CSS intent explicit:</strong> In Elements, expand{" "}
              <strong>Rules</strong> and
              <strong> Computed</strong>, and show the selector chain and
              specificity. Toggle
              <strong> :hover / :focus / :active</strong> states when relevant.
            </li>
            <li>
              <strong>Keep UI + DevTools in one frame:</strong> Avoid separate
              crops; the relationship between the visible defect and the
              technical signal should be obvious at a glance.
            </li>
            <li>
              <strong>Annotate minimally, precisely:</strong> Arrows to the
              failing request, error line, or overridden style; short labels
              like “500 on POST /pay”, “CORS preflight 403”, “Specificity win:
              .btn.primary”.
            </li>
            <li>
              <strong>Protect secrets while retaining structure:</strong> Blur
              tokens/PII but keep field names, endpoints, table/column names,
              and request shapes intact so engineers can reproduce exactly.
            </li>
            <li>
              <strong>Exportability:</strong> Consider attaching{" "}
              <strong>Copy as cURL</strong>, HAR files, or raw JSON in the issue
              body for copy/paste reproduction.
            </li>
          </ul>

          <Callout type="danger" title="Don’t crop out the DevTools">
            Cropping to just the UI keeps the symptom and hides the cause.
            Always show the relevant DevTools panel and the specific
            request/error/selector in the same frame.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples — Mini Case Studies */}
      <CourseContent
        colorClass="examples"
        heading="Examples — Mini Case Studies"
        headingLevel="h3"
        id="ss-devtools-examples"
        imageSrc={`images/lms/issue/screenshot/SS-DevTools-Examples.png`}
        imageAlt="Annotated examples of console errors, network failures, and CSS overrides"
      >
        <section aria-labelledby="ss-devtools-examples">
          <article>
            <h4>1) Missing Product Image — 404 in Network</h4>
            <p>
              <strong>What happened:</strong> A product tile shows a broken
              image icon on the catalog page.
            </p>
            <p>
              <strong>What was captured:</strong> UI plus Network tab with the
              image request selected:
              <strong> GET /assets/p123.png → 404</strong>; Response shows “not
              found,” and the request URL points to an old CDN path.
            </p>
            <p>
              <strong>Outcome:</strong> Static asset path changed during
              deployment; CDN invalidation missed. Ops purged the CDN and
              updated the asset map; QA added a check for image path mismatches.
            </p>
          </article>

          <article>
            <h4>2) Checkout Failure — 500 on Payment API</h4>
            <p>
              <strong>What happened:</strong> Users receive a generic error
              after clicking Pay.
            </p>
            <p>
              <strong>What was captured:</strong> UI error banner with
              timestamp; Network shows
              <strong> POST /api/pay → 500</strong> with correlation ID in the
              response header; payload includes order_id and amount.
            </p>
            <p>
              <strong>Outcome:</strong> Back-end regression on currency
              rounding; server logs filtered by correlation ID confirmed the
              exception path. Patch deployed; E2E test added with boundary
              values.
            </p>
          </article>

          <article>
            <h4>3) Misaligned Button — CSS Specificity Override</h4>
            <p>
              <strong>What happened:</strong> Primary CTA is shifted on a
              marketing page but not elsewhere.
            </p>
            <p>
              <strong>What was captured:</strong> Elements panel with the CTA
              selected; <strong>Computed</strong>
              shows margin from <code>.btn.primary</code> overridden by a vendor
              stylesheet rule
              <code>.promo .btn</code> with higher specificity.
            </p>
            <p>
              <strong>Outcome:</strong> Introduced a scoped utility class and
              reduced selector depth in the promo stylesheet. Visual diff test
              added for the CTA region.
            </p>
          </article>

          <article>
            <h4>4) Blank Screen — TypeError in Console</h4>
            <p>
              <strong>What happened:</strong> A dashboard route renders blank
              for some users.
            </p>
            <p>
              <strong>What was captured:</strong> Console shows
              <code>
                {" "}
                TypeError: Cannot read properties of undefined (reading 'map')
              </code>{" "}
              with a stack trace pointing at a component that assumes non-empty
              data.
            </p>
            <p>
              <strong>Outcome:</strong> Guard added for empty arrays; API now
              returns an empty array instead of null. A unit test asserts
              map-safe rendering.
            </p>
          </article>

          <article>
            <h4>5) CORS Preflight — 403 on OPTIONS</h4>
            <p>
              <strong>What happened:</strong> A feature works locally but fails
              in staging.
            </p>
            <p>
              <strong>What was captured:</strong> Network shows{" "}
              <strong>OPTIONS</strong> preflight with
              <strong> 403</strong>; response lacks{" "}
              <code>Access-Control-Allow-Origin</code> and
              <code>Access-Control-Allow-Headers</code> for the required header.
            </p>
            <p>
              <strong>Outcome:</strong> API gateway policy updated to include
              the staging origin and header list; deployment checklist now
              verifies CORS for each environment.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks — full section (unique, >5 points) */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks and Risks"
        headingLevel="h4"
        id="ss-devtools-drawbacks"
      >
        <section aria-labelledby="ss-devtools-drawbacks">
          <ul>
            <li>
              <strong>Privacy exposure:</strong> Tokens, cookies, emails, and
              internal endpoints can leak; always review/redact before sharing.
            </li>
            <li>
              <strong>Misleading filters:</strong> Network or Console filters
              can hide relevant requests or errors, producing an incomplete
              story.
            </li>
            <li>
              <strong>Environment drift:</strong> DevTools settings (Disable
              cache, throttling) may not reflect real user conditions; document
              what was enabled.
            </li>
            <li>
              <strong>Console noise:</strong> Third-party warnings can bury the
              signal; highlight the exact error tied to the visible symptom.
            </li>
            <li>
              <strong>Source-map traps:</strong> Minified stack traces without
              source maps slow diagnosis; note when source maps are missing.
            </li>
            <li>
              <strong>Over-cropping:</strong> Cutting away the UI, tab title, or
              URL removes the context engineers need to reproduce.
            </li>
            <li>
              <strong>File bloat:</strong> Ultra-high-res captures hinder upload
              and viewing in issue trackers; balance clarity with size.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Checklist — full section (>5 points) */}
      <CourseContent
        colorClass="check-list"
        heading="Checklist — Before You Attach"
        headingLevel="h4"
        id="ss-devtools-checklist"
      >
        <section aria-labelledby="ss-devtools-checklist">
          <ul>
            <li>
              UI and the relevant DevTools panel are visible in the same frame.
            </li>
            <li>
              URL, environment label, and timestamp appear (or are mentioned in
              the issue body).
            </li>
            <li>
              For Network: request selected with Headers, Response, and Timing
              tabs captured.
            </li>
            <li>
              For Console: error expanded with stack trace visible; unrelated
              noise minimized.
            </li>
            <li>
              For CSS: Rules and Computed panes open; selector specificity and
              overrides visible.
            </li>
            <li>
              Cache/throttling settings stated if used; note Hard Reload or
              Disable cache usage.
            </li>
            <li>
              Sensitive values redacted; structure (field names, endpoints) left
              intact.
            </li>
            <li>
              Optional artifacts attached: HAR or Copy-as-cURL; link to server
              logs via request ID.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* QA Content — component will prefix “Prasn Uttar — ” */}
      <PrsnUttar
        heading="Side-by-Side Browser DevTools"
        id="qa-devtools"
        qaPairs={[
          {
            question: "Which DevTools tab should I capture?",
            answer:
              "Use Console for errors and exceptions; Network for request/response status, headers, payload, and timing; Elements/Styles/Computed for layout and specificity; Performance or Lighthouse when you need trace-level performance evidence.",
          },
          {
            question: "How much of DevTools should be visible?",
            answer:
              "Keep the relevant panel fully visible and leave enough UI to establish context. The viewer should immediately connect the visible symptom to the technical signal you’re highlighting.",
          },
          {
            question: "How do I keep evidence reproducible?",
            answer:
              "Include URL, environment, timestamps, and—if available—request IDs. In Network, select the failing request and capture headers/response/timing. Provide HAR or Copy-as-cURL in the issue body for copy/paste replay.",
          },
          {
            question: "What about privacy and security?",
            answer:
              "Redact tokens, cookies, emails, and secrets. Preserve structure and field names so developers can still map evidence to code and logs.",
          },
          {
            question: "Can I use throttling or Disable cache?",
            answer:
              "Yes—when diagnosing performance, caching, or race conditions. State which toggles you used so others can reproduce under the same conditions.",
          },
          {
            question:
              "When is a separate sequence better than a single screenshot?",
            answer:
              "If you need multiple panels (e.g., Console and Network) or many steps, use a numbered sequence to keep each frame readable. Lead with a succinct annotated collage if a summary helps stakeholders.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSDevTools);
