import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function VideoNaming() {
  return (
    <>
      <hr />

      {/* Intro (h1, course-color, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/video/V-Name.png`}
        imageAlt="Clear, structured file names for bug evidence videos"
        heading="File Naming for Videos"
        headingLevel="h1"
        id="video-naming"
      >
        <section aria-labelledby="video-naming">
          <p>
            Video filenames act like mini tickets. A good name <strong>tells a reviewer where to look, what happened, and under which environment</strong>—before they even press play. Treat names as structured metadata you can scan and search.
          </p>

          {/* Why it matters (h3) */}
          <h3 id="video-naming-why">Why it matters</h3>
          <ul>
            <li><strong>Searchability:</strong> Consistent tokens (App, Env, Module, Result) make evidence discoverable in drive tools.</li>
            <li><strong>Traceability:</strong> Filenames carry context across Slack/Jira/email without relying on link titles.</li>
            <li><strong>Speed-to-fix:</strong> Triage can route by platform/env directly from the filename.</li>
            <li><strong>De-duplication:</strong> Standard fields prevent “mystery clips” and reduce duplicate investigations.</li>
          </ul>

          <Callout type="tip" title="Base pattern">
            <code>App(Platform/Browser-OS/Env):Module-Feature:Result[:Extra]_Step01[_{'{'}Speed2x|Before|After{'}'}].mp4</code>
          </Callout>
        </section>
      </CourseContent>

      {/* Best Practices (h2) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Video Naming"
        headingLevel="h2"
        id="video-naming-best"
      >
        <section aria-labelledby="video-naming-best">
          <ul>
            <li>
              <strong>Lead with App + runtime context:</strong> <code>Retail(Web-Chrome128/QA)</code>, <code>Wallet(iOS17.5/PROD)</code>, <code>Console(Android14/DEV)</code>.
            </li>
            <li>
              <strong>Specify the surface:</strong> <code>Module-Feature</code> (e.g., <code>Cart-Quantity</code>, <code>Auth-OTP</code>, <code>Reports-Export</code>).
            </li>
            <li>
              <strong>Use a concise outcome verb:</strong> <code>NotUpdating</code>, <code>Spinner</code>, <code>Timeout</code>, <code>Misaligned</code>, <code>ToastMissing</code>.
            </li>
            <li>
              <strong>Number sequences:</strong> append <code>_Step01</code>, <code>_Step02</code> to map to ticket steps; add <code>_Before</code>/<code>_After</code> for fix validation and <code>_Speed2x</code> for sped segments.
            </li>
            <li>
              <strong>Include stable IDs when safe:</strong> masked user/data IDs (<code>User1234</code>, <code>OrderA1B2</code>) to correlate logs—never raw PII.
            </li>
            <li>
              <strong>Keep it filesystem-friendly:</strong> letters, numbers, dashes, underscores only; avoid spaces and special characters.
            </li>
            <li>
              <strong>Prefer MP4 (H.264):</strong> maximize shareability; keep extensions accurate (<code>.mp4</code> vs <code>.mov</code>).
            </li>
            <li>
              <strong>Mirror the ticket title:</strong> keep keywords aligned so ticket search surfaces the file.
            </li>
          </ul>

          <Callout type="info" title="Good examples">
            <ul>
              <li><code>Retail(Web-Chrome128/QA):Cart-Quantity:NotUpdating_OrderA1B2_Step01.mp4</code></li>
              <li><code>Wallet(iOS17.5/PROD):Auth-OTP:ToastMissing_Step02_Before.mp4</code></li>
              <li><code>Console(Android14/DEV):Reports-Export:Timeout_Speed2x_Step03.mp4</code></li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      {/* Examples (h3) — mini case studies */}
      <CourseContent
        colorClass="examples"
        heading="Examples for Video Naming"
        headingLevel="h3"
        id="video-naming-examples"
      >
        <section aria-labelledby="video-naming-examples">
          <article>
            <h4>1) Cross-env triage win</h4>
            <p>
              <strong>What happened:</strong> Timeout only in QA, not PROD.{" "}
              <strong>What was captured:</strong> <code>Billing(Web-Firefox120/QA):Invoices-Load:Timeout_Step01.mp4</code>.{" "}
              <strong>Outcome:</strong> Triage routed to QA infra; fix bypassed PROD rollback discussion.
            </p>
          </article>
          <article>
            <h4>2) Before/After clarity</h4>
            <p>
              <strong>What happened:</strong> Dropdown transition missing in Safari.{" "}
              <strong>What was captured:</strong> <code>Studio(Web-Safari17.3/DEV):UI-Dropdown:NoTransition_Step02_Before.mp4</code> and{" "}
              <code>..._After.mp4</code>. <strong>Outcome:</strong> Reviewer verified fix without opening the ticket details.
            </p>
          </article>
          <article>
            <h4>3) Sequence mapping to steps</h4>
            <p>
              <strong>What happened:</strong> Export fails on the second step only.{" "}
              <strong>What was captured:</strong> <code>Ops(Web-Chrome128/PROD):Reports-Export:Spinner_Step01.mp4</code> and{" "}
              <code>..._Step02.mp4</code>. <strong>Outcome:</strong> Devs jumped to the failing step instantly.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks (h4, unique, >5) */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks for Video Naming"
        headingLevel="h4"
        id="video-naming-drawbacks"
      >
        <section aria-labelledby="video-naming-drawbacks">
          <ul>
            <li><strong>Vague names:</strong> “bug.mov”, “test.mp4” are unsearchable and useless in shared folders.</li>
            <li><strong>Missing env/platform:</strong> Without <code>(Web-Chrome/QA)</code> or <code>(iOS17/PROD)</code>, repro routing slows.</li>
            <li><strong>Spaces & symbols:</strong> Break links and scripts; prefer <code>-</code> and <code>_</code> only.</li>
            <li><strong>Overlong titles:</strong> Truncate in tools; keep under ~120 chars and front-load key tokens.</li>
            <li><strong>Leaking PII/secrets:</strong> Never place emails, full names, or tokens in filenames; mask IDs.</li>
            <li><strong>Mismatched extension:</strong> Wrong suffix (<code>.mov</code> vs actual codec) hurts preview compatibility.</li>
            <li><strong>Inconsistent ordering:</strong> Swapping field order kills bulk sorting and folder scans.</li>
          </ul>
        </section>
      </CourseContent>

      {/* Checklist (h4, unique, >5) */}
      <CourseContent
        colorClass="check-list"
        heading="Quick Capture Checklist for Video Naming"
        headingLevel="h4"
        id="video-naming-checklist"
      >
        <section aria-labelledby="video-naming-checklist">
          <ul>
            <li>Start with <strong>App(Platform/Env)</strong>.</li>
            <li>Add <strong>Module-Feature</strong> and a concise <strong>Result</strong> verb.</li>
            <li>Append <strong>_StepNN</strong> for sequences; <strong>_Before</strong>/<strong>_After</strong> for fixes; <strong>_Speed2x</strong> if sped up.</li>
            <li>Include masked IDs (<strong>User1234</strong>, <strong>OrderA1B2</strong>) if they aid traceability—never raw PII.</li>
            <li>Use safe characters (A–Z, 0–9, <code>-</code>, <code>_</code>); no spaces/symbols.</li>
            <li>Keep length reasonable (&lt;~120 chars); align keywords with the ticket title for search.</li>
            <li>Prefer <strong>.mp4</strong> (H.264); ensure the extension matches the file.</li>
          </ul>
        </section>
      </CourseContent>

      {/* Prasna Uttar — QAContent (learning dialogue) */}
      <PrsnUttar
        id="qa-video-naming"
        heading="Video Naming"
        qaPairs={[
          {
            question: "Underscores or dashes—does it matter?",
            answer:
              "Pick one convention and stick to it org-wide. We recommend dashes for fields and underscores for suffixes (e.g., _Step01, _Before, _Speed2x) to keep parsing consistent."
          },
          {
            question: "Where should environment and platform go?",
            answer:
              "Right after the app in parentheses, e.g., Retail(Web-Chrome128/QA). This keeps platform/env visible in folder views and sorts correctly."
          },
          {
            question: "Can I include user/order IDs?",
            answer:
              "Yes—mask them (User1234, OrderA1B2) for traceability. Never include emails, tokens, or full names in filenames."
          },
          {
            question: "How do I name multi-clip sequences?",
            answer:
              "Mirror ticket steps with _StepNN. For fix validation, pair _Before and _After. If any segment is sped up, append _Speed2x."
          },
          {
            question: "Do filenames need to match the ticket title?",
            answer:
              "Align key terms so the ticket’s search finds the file. Exact match isn’t required, but keywords should be shared."
          }
        ]}
      />
    </>
  );
}

export default memo(VideoNaming);
