import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function AttachFiles() {
  return (
    <>

      {/* Intro (defaults: h2 + course-color) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/fileslogs/SS-Attach.png`}
        imageAlt="Attaching files and artifacts to issues"
        heading="Attaching Files to Issues — What & When"
        id="attaching-files-to-issues"
      >
        <section aria-labelledby="attaching-files-to-issues">
          <p>
            Attachments turn observations into <strong>evidence</strong>. Start
            with visuals, then add logs, data, configs, and traces to support
            root cause and resolution. Use clear names, safe formats, and
            include timestamps when timing matters.
          </p>
          <p>
            The fastest path from “symptom” to <strong>root cause</strong> is
            solid evidence. Beyond screenshots and screen recordings,{" "}
            <strong>
              logs, exports, configs, DB snapshots, and API captures
            </strong>{" "}
            show <u>what happened, when it happened, and where it failed</u>.
          </p>
          <p>
            Attaching the right files transforms a vague report into{" "}
            <strong>actionable, traceable proof</strong>—cutting triage time and
            making fixes safer.
          </p>
        </section>
      </CourseContent>

      {/* What to attach (Examples-style mapping) */}
      <HeroTable
        heading="What to Attach & When"
        id="attach-what-when"
        colorClass="examples"
        headers={["Artifact", "When to Use", "Example"]}
        accessors={["col1", "col2", "col3"]}
        rows={[
          {
            col1: "Screenshots / Screen Recordings",
            col2: "UI issues, workflows, visual glitches",
            col3: "Checkout step fails; hover misaligned; error toast",
          },
          {
            col1: "Log Files",
            col2: "Crashes, backend errors, integration failures",
            col3: "Browser console export; server stack trace; adb logcat",
          },
          {
            col1: "Exported Data",
            col2: "Data integrity, import/export defects",
            col3: "Invoice CSV totals mismatch; profile export missing fields",
          },
          {
            col1: "Config / Environment Files",
            col2: "Setup or environment-specific behavior",
            col3: "Wrong feature flag in config.yml; missing DB string in .env",
          },
          {
            col1: "DB Snapshots / Queries",
            col2: "Persistence/migration issues",
            col3: "Duplicate rows; missing FKs; pre/post migration snapshot",
          },
          {
            col1: "API Requests/Responses",
            col2: "Timeouts, schema mismatch, bad payloads",
            col3: "HAR with failed calls; 400 payload; missing response field",
          },
          {
            col1: "Crash Dumps / Core Files",
            col2: "Severe app crashes (desktop/mobile)",
            col3: "Windows .dmp; iOS .crash; Android tombstones",
          },
          {
            col1: "Design References",
            col2: "UI mismatch / UX intent",
            col3: "Figma/PDF of intended layout; compliance spec",
          },
          {
            col1: "Other Supporting Artifacts",
            col2: "Repro notes, external systems, notifications",
            col3: "Test script; .eml email; gateway receipt",
          },
        ]}
      />

      {/* Best Practices */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/fileslogs/E-Golden.png`}
        imageAlt="Golden rules for attaching evidence"
        colorClass="best-practices"
        heading="Golden Rules to Capture Files and Logs"
        id="attach-golden-rules"
      >
        <ul>
          <li>
            <strong>Time is truth:</strong> always include exact time{" "}
            <u>with timezone</u>.
          </li>
          <li>
            <strong>Be reproducible:</strong> note env, build/version, user
            role, dataset.
          </li>
          <li>
            <strong>Reference your files:</strong> in the description, point to{" "}
            which file and where (e.g., “HAR at 09:42:18 -05:00, request{" "}
            <code>x-correlation-id</code> 9f1…”).
          </li>
          <li>
            <strong>Redact safely:</strong> mask tokens, PII, secrets before
            sharing.
          </li>
          <li>
            <strong>Small but complete:</strong> prefer minimal files that prove
            the story end-to-end.
          </li>
        </ul>
      </CourseContent>

      {/* Checklist: How to capture fast */}
      <HeroTable
        heading="How to Capture (Fast)"
        id="attach-how-to"
        colorClass="check-list"
        headers={["Artifact", "How to Export", "Save As / Notes"]}
        accessors={["a", "b", "c"]}
        rows={[
          {
            a: "Browser Console",
            b: "DevTools → Console → Right-click → Save as… (or copy with stacks)",
            c: "console.log — include first failure after page load",
          },
          {
            a: "Network HAR",
            b: "DevTools → Network → Reproduce → Right-click → Save all as HAR (with content)",
            c: "payment_failure.har — captures req/resp, headers, timing",
          },
          {
            a: "API Req/Resp",
            b: "DevTools or Postman/Insomnia → Export request+response",
            c: "Include status code, headers, payload; redact tokens",
          },
          {
            a: "Correlation / Request ID",
            b: "Look in failing response headers/body or error page",
            c: "Add in ticket body for backend trace (e.g., 9f1…)",
          },
          {
            a: "Exported Data",
            b: "Use product export (CSV/XLSX/JSON) with same filters as UI",
            c: "Attach file + note export time; show SUM/COUNT formulas",
          },
          {
            a: "Config / Env",
            b: "Share relevant snippet/diff only (no secrets)",
            c: "config.diff.txt — highlight changed flags/URLs",
          },
          {
            a: "DB Snapshot / Query",
            b: "Read-only query → export results to CSV/TXT",
            c: "Include timestamp; show before vs after where useful",
          },
          {
            a: "Crash Dumps",
            b: "iOS: .crash via Xcode; Android: logcat/tombstones; Windows: .dmp",
            c: "Compress; include app version + crash time",
          },
          {
            a: "Design Reference",
            b: "Figma/Sketch link or PDF + annotated screenshot",
            c: "Call out exact spec: size, color, spacing, flow",
          },
        ]}
      />

      {/* Symptom-to-evidence mapping (Examples) */}
      <HeroTable
        heading="Minimal Evidence by Symptom"
        id="attach-symptom-map"
        colorClass="examples"
        headers={["Symptom", "Attach At Minimum", "Why It Helps"]}
        accessors={["s", "m", "w"]}
        rows={[
          {
            s: "Generic error banner (e.g., “Something went wrong”)",
            m: "Console export + HAR + Correlation ID + timestamp",
            w: "Shows failing call, status, trace path to backend",
          },
          {
            s: "Intermittent upload failures",
            m: "HAR from 2–3 failures + console + request IDs",
            w: "Confirms server spikes/timeouts or null refs",
          },
          {
            s: "Totals mismatch UI vs report",
            m: "Screenshot + Exported CSV/XLSX with formulas",
            w: "Proves real data discrepancy, not a visual glitch",
          },
          {
            s: "Works in Staging, fails in Prod",
            m: "Config diff snippet + failing HAR",
            w: "Surfaces wrong base URL/flag between envs",
          },
          {
            s: "Success toast, but data not saved",
            m: "UI screenshot + DB query result (read-only)",
            w: "Validates persistence failure vs UI message",
          },
          {
            s: "Hard crash on action",
            m: "Crash dump + steps + app version + time",
            w: "Enables deep/root cause on native or OS level",
          },
          {
            s: "UI doesn’t match spec",
            m: "Design link/PDF + annotated actual screenshot",
            w: "Clarifies intent; avoids subjective debate",
          },
        ]}
      />

      {/* MVE */}
      <CourseContent
        imageSrc={`${import.meta.env.BASE_URL}images/lms/issue/fileslogs/L-Mve.png`}
        imageAlt="Minimum Viable Evidence (MVE)"
        heading="Minimum Viable Evidence (MVE)"
        id="minimum-viable-evidence"
      >
        <section aria-labelledby="minimum-viable-evidence">
          <ul>
            <li>
              <strong>Browser Console</strong> export (errors/stack/CORS/auth).
            </li>
            <li>
              <strong>Network HAR</strong> (requests, responses, headers,
              timing).
            </li>
            <li>
              <strong>Correlation / Request ID</strong> from failing call or
              error page.
            </li>
            <li>
              <strong>Environment + Timestamp</strong> (app version, browser/OS,
              user role, <u>time zone</u>).
            </li>
            <li>
              As applicable: <strong>backend log snippet</strong>,{" "}
              <strong>exported data</strong>, <strong>config diff</strong>,{" "}
              <strong>DB query result</strong>, <strong>crash dump</strong>,{" "}
              <strong>design ref</strong>, or{" "}
              <strong>supporting artifacts</strong>.
            </li>
          </ul>
          <p>
            Pick the smallest set that proves the issue end-to-end. Quality over
            volume.
          </p>
        </section>
      </CourseContent>

      {/* Best-practices checklist */}
      <HeroTable
        heading="Attachment Quality Checklist"
        id="attach-quality"
        colorClass="best-practices"
        headers={["Check", "What to Do", "Example"]}
        accessors={["col1", "col2", "col3"]}
        rows={[
          {
            col1: "Descriptive names",
            col2: "Match issue naming convention",
            col3: "Retail_Cart_QtyNotUpdating_MoreThanOneItem.png",
          },
          {
            col1: "Visual language",
            col2: "Use Red/Blue/Green boxes & arrows",
            col3: "Red=problem, Blue=context, Green=fix",
          },
          {
            col1: "Timestamps",
            col2: "Show real wait times in videos/logs",
            col3: "System clock visible; console timestamps",
          },
          {
            col1: "Data safety",
            col2: "Mask PII, secrets, tokens",
            col3: "Redacted .env; blurred email/phone",
          },
          {
            col1: "Right format",
            col2: "GIF for micro, MP4 for flows; CSV/JSON for data",
            col3: "Don’t screenshot data tables",
          },
          {
            col1: "Traceability",
            col2: "Link check case ↔ attachment ↔ issue",
            col3: "CC-102 in filename & ticket link",
          },
        ]}
      />

      {/* Redaction & Safety (best practices tone) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/fileslogs/E-Redact.png`}
        imageAlt="Redaction and safety for attachments"
        heading="Redaction & Safety"
        colorClass="drawback"
        id="attach-redaction"
      >
        <ul>
          <li>
            Mask <strong>PII</strong> (names, emails, phone),{" "}
            <strong>secrets</strong> (.env keys, tokens), and{" "}
            <strong>account IDs</strong> as policy requires.
          </li>
          <li>
            Prefer <strong>files</strong> over screenshots for data (CSV/JSON ≫
            PNG of a table).
          </li>
          <li>
            Use <strong>diffs/snippets</strong> for configs; never post full
            secrets.
          </li>
          <li>
            If restricted access: request a{" "}
            <strong>developer/DBA screenshot</strong> with timestamps.
          </li>
        </ul>
      </CourseContent>

      {/* Prasna Uttar — learning dialogue */}
      <PrsnUttar
      heading="Attaching Files and Logs to Issues"
        id="attach-files-qa"
        qaPairs={[
          {
            question: "When should I attach a HAR vs. just console logs?",
            answer:
              "Attach a HAR when network behavior is involved (timeouts, bad payloads, missing fields, auth). Console logs are great for JS errors and client-side context. Often you need both: HAR to prove the failing call and console for stack/context.",
          },
          {
            question:
              "What is the minimum evidence for a generic error banner?",
            answer:
              "A timestamped screenshot, the first console error after page load, a HAR of the failing request, and the correlation/request ID. This bundle lets backend trace the failure without guessing.",
          },
          {
            question: "How do I keep files safe while sharing enough detail?",
            answer:
              "Redact tokens/PII, share config diffs instead of full files, and prefer product exports (CSV/JSON) over screenshots of data. If access is restricted, request a dev/DBA screenshot with timestamps.",
          },
          {
            question: "How should I name files so triage is faster?",
            answer:
              "Use product-minded names: <Feature>_<Area>_<Symptom>[_State|StepN].ext (e.g., Checkout_Discount_NotApplied_Step2.mp4). Include dates or times where useful and keep names consistent with ticket IDs.",
          },
          {
            question:
              "What if the attachment is huge or contains sensitive secrets?",
            answer:
              "Trim to the smallest complete slice that proves the story. Use snippets/diffs, compress crash dumps, and store large artifacts in the approved location with a link. Never attach raw secrets.",
          },
          {
            question: "How do attachments connect to my check case?",
            answer:
              "Reference the check case ID in the ticket and filenames (e.g., CC-102). This preserves traceability: check case ↔ attachments ↔ issue, which speeds re-test and audit.",
          },
        ]}
      />
    </>
  );
}

export default memo(AttachFiles);
