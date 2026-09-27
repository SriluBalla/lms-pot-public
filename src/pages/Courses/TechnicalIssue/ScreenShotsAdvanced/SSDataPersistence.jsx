import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SSDataPersistence() {
  return (
    <>
      {/* Intro + Why it matters */}
      <hr />
      <CourseContent
        heading="Data Persistence Issue Screenshots"
        headingLevel="h1"
        id="ss-data"
        imageSrc={`images/lms/issue/screenshot/SS-DataPersistence.png`}
        imageAlt="Before and after states of a form save showing missing persisted data"
      >
        <section aria-labelledby="ss-data">
          <p>
            Data persistence issues arise when user data fails to save, changes
            unexpectedly, or disappears after navigation, refresh, or
            re-authentication. To make these defects undeniable and
            reproducible, capture the <strong>before</strong> state, the exact
            <strong> action</strong> that attempts to persist data, and the{" "}
            <strong>after</strong>
            state—ideally alongside Network/Console and, when possible, a
            database view.
          </p>

          <h3>Why it matters</h3>
          <ul>
            <li>
              <strong>User trust and revenue:</strong> Lost carts, missing
              profile changes, or failed orders damage confidence and directly
              impact conversion and retention.
            </li>
            <li>
              <strong>Precise triage:</strong> A three-state capture narrows the
              fault to UI logic, API/validation, cache, or database write
              path—reducing guesswork.
            </li>
            <li>
              <strong>Compliance and audit:</strong> Clear evidence trails are
              essential when data integrity affects financials, consent, or
              regulated records.
            </li>
            <li>
              <strong>Prevents regressions:</strong> Well-formed examples
              translate into durable automated checks (API/E2E) that guard
              critical flows.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices */}
      <CourseContent
        colorClass="best-practices"
        heading="How to Do It: Best Practices for Data Persistence Evidence"
        headingLevel="h2"
        id="ss-data-best"
        imageSrc={`images/lms/issue/screenshot/SS-Data-Best.png`}
        imageAlt="Before and after states of a form save showing missing persisted data"
      >
        <section aria-labelledby="ss-data-best">
          <ul>
            <li>
              <strong>Capture the canonical sequence:</strong> Show{" "}
              <strong>Before</strong> (exact field values), the{" "}
              <strong>Action</strong> that persists
              (click/submit/blur/autosave), and the <strong>After</strong>{" "}
              state. Keep <strong>timestamps</strong>, timezone, and
              <strong> entity identifiers</strong> (e.g., user_id, order_id)
              visible across frames.
            </li>
            <li>
              <strong>Pair UI with Network evidence:</strong> Select the write
              request in DevTools Network and capture <strong>method</strong>{" "}
              (POST/PUT/PATCH), <strong>status</strong>
              (201/200/204/4xx/5xx), <strong>request body</strong>,{" "}
              <strong>response</strong>
              (JSON/message), and <strong>timing</strong>. Include{" "}
              <strong>request/correlation IDs</strong>
              to trace back-end logs.
            </li>
            <li>
              <strong>Show database truth before/after:</strong> Run a targeted
              query using the same entity ID. Capture columns that matter (
              <strong>value</strong>, <strong>updated_at</strong>,
              <strong>version/etag</strong>). For eventual consistency, capture
              again after the expected propagation window.
            </li>
            <li>
              <strong>Make validation visible:</strong> If the UI shows success
              but the DB is unchanged, look for <strong>4xx</strong> responses
              or field-level validation in the response body. Treat 422/400 as
              failure, not success toasts.
            </li>
            <li>
              <strong>Disambiguate cache vs write:</strong> Use{" "}
              <strong>Disable cache</strong> in DevTools, hard reload, and
              consider an immediate <strong>GET</strong> of the same entity to
              confirm persisted state. Inspect <strong>ETag</strong> or{" "}
              <strong>If-Match</strong> when used.
            </li>
            <li>
              <strong>Handle sessions and tokens:</strong> Capture cookie/JWT{" "}
              <strong>expiry</strong>, note 401/403 responses, and show whether
              a silent refresh was attempted. Many “lost saves” are unauthorized
              writes.
            </li>
            <li>
              <strong>Cover offline/queued writes:</strong> Show{" "}
              <strong>IndexedDB/localStorage</strong> or a replay/outbox queue,
              service worker state, and retries. Demonstrate 401/409 stalls and
              what unblocks them (token refresh, conflict resolution).
            </li>
            <li>
              <strong>Expose concurrency:</strong> To prove race conditions,
              record <strong>two tabs</strong>
              with timestamps and results. Include a DB <strong>
                version
              </strong>{" "}
              or <strong>updated_at</strong>
              to show “last write wins” vs optimistic concurrency.
            </li>
            <li>
              <strong>Annotate for intent:</strong> Short labels like “POST
              /profile → 200”, “DB unchanged”, “If-Match missing”, “Session
              expired” are enough. Keep deep reasoning in the issue body.
            </li>
            <li>
              <strong>Name files predictably:</strong> 01-Form-Before.png,
              02-Network-POST.png, 03-DB-Before.png, 04-UI-After.png,
              05-DB-After.png. Sequence must be obvious.
            </li>
          </ul>

          <Callout type="danger" title="Protect real data">
            Reproducing persistence bugs can overwrite records. Use a test
            account and non-production environment whenever possible, and call
            out any destructive operations explicitly.
          </Callout>
          <Callout type="tip" title="Prove server time">
            If time matters, include a server-sourced timestamp (from headers or
            SQL <strong>now()</strong>) in your capture so teams don’t debate
            local clock drift.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples — Mini Case Studies */}
      <CourseContent
        colorClass="examples"
        heading="Examples — Mini Case Studies"
        headingLevel="h3"
        id="ss-data-examples"
        imageSrc={`images/lms/issue/screenshot/SS-DataPer-Flow.png`}
        imageAlt="Sequences for lost form data, empty carts, and failed autosave"
      >
        <section aria-labelledby="ss-data-examples">
          <article>
            <h4>1) Form Save Succeeds… But Data Disappears</h4>
            <p>
              <strong>What happened:</strong> After saving profile changes and
              refreshing, fields revert.
            </p>
            <p>
              <strong>What was captured:</strong> UI shows success toast.
              Network reveals
              <strong> 200</strong> with a response body containing a validation
              error that the UI ignored. DB query before/after shows no change
              for <strong>user_id=48291</strong>.
            </p>
            <p>
              <strong>Outcome:</strong> Front-end now treats{" "}
              <strong>4xx/validation</strong> as failure and displays field
              errors; API standardized on <strong>422</strong> for invalid
              payloads. Added an immediate GET to verify persisted state after
              save.
            </p>
          </article>

          <article>
            <h4>2) Cart Empties After Navigation</h4>
            <p>
              <strong>What happened:</strong> Items vanish when returning to the
              cart page.
            </p>
            <p>
              <strong>What was captured:</strong> Cookie shows{" "}
              <strong>session expired</strong>; Network shows
              <strong> 401</strong> on write to <code>/cart</code>. UI still
              renders a success banner. No DB updates recorded for{" "}
              <strong>cart_id=7f2c</strong>.
            </p>
            <p>
              <strong>Outcome:</strong> Introduced silent re-auth on write; UI
              blocks save with a clear message if the session is invalid. Added
              cart state persistence test around expiry boundaries.
            </p>
          </article>

          <article>
            <h4>3) Autosave Never Creates Drafts</h4>
            <p>
              <strong>What happened:</strong> Editor claims “All changes saved,”
              but drafts are missing.
            </p>
            <p>
              <strong>What was captured:</strong> Timeline shows autosave tick
              every 10s; Network shows no matching POST/PATCH; DB has no draft
              rows for <strong>doc_id=9a65</strong>.
            </p>
            <p>
              <strong>Outcome:</strong> Bug in visibility handler paused
              autosave on tab switch. Fixed and added a heartbeat visual plus a
              HAR upload in failures for easier diagnosis.
            </p>
          </article>

          <article>
            <h4>4) Offline Notes Never Sync</h4>
            <p>
              <strong>What happened:</strong> Edits made offline never appear on
              the server.
            </p>
            <p>
              <strong>What was captured:</strong> Outbox in IndexedDB shows
              queued writes; replay fails with
              <strong> 401</strong> after reconnect; service worker logs show
              token expired; no DB changes.
            </p>
            <p>
              <strong>Outcome:</strong> Added token refresh before replay and an
              exponential backoff strategy. A UI banner now prompts users to
              retry when auth is required.
            </p>
          </article>

          <article>
            <h4>5) Two Tabs, Last Write Wins</h4>
            <p>
              <strong>What happened:</strong> Tab A saves “Alice,” Tab B saves
              “Alicia”; final value is unpredictable.
            </p>
            <p>
              <strong>What was captured:</strong> Network shows two PATCH
              requests seconds apart; DB
              <strong> updated_at</strong> changes twice; no{" "}
              <strong>version</strong>/<strong>ETag</strong>
              check is used.
            </p>
            <p>
              <strong>Outcome:</strong> Implemented optimistic concurrency
              (If-Match with version). Server returns{" "}
              <strong>412 Precondition Failed</strong> on stale writes; UI
              surfaces a conflict dialog.
            </p>
          </article>

          <article>
            <h4>6) “Saved” But Reading From Cache</h4>
            <p>
              <strong>What happened:</strong> After save, the UI shows old data
              until a manual refresh.
            </p>
            <p>
              <strong>What was captured:</strong> POST returns{" "}
              <strong>204</strong>; immediate GET returns cached response with{" "}
              <strong>ETag</strong> not invalidated;{" "}
              <strong>Cache-Control</strong> allows staleness.
            </p>
            <p>
              <strong>Outcome:</strong> API now returns updated representation
              and cache headers; client invalidates query cache on successful
              write.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks — full section (>5 points) */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks and Risks"
        headingLevel="h4"
        id="ss-data-drawbacks"
      >
        <section aria-labelledby="ss-data-drawbacks">
          <ul>
            <li>
              <strong>Data exposure:</strong> Screens can leak PII, tokens, and
              internal IDs—always redact.
            </li>
            <li>
              <strong>Out-of-order narratives:</strong> If the sequence isn’t
              obvious, reviewers misread causality.
            </li>
            <li>
              <strong>Non-determinism:</strong> Intermittent timing or race
              issues require multiple attempts and clear timestamps.
            </li>
            <li>
              <strong>Environment mismatch:</strong> Staging vs prod behavior
              differs due to caches, flags, or auth—label environments.
            </li>
            <li>
              <strong>Thin evidence:</strong> UI-only captures without
              Network/DB proof keep the debate alive.
            </li>
            <li>
              <strong>Eventual consistency traps:</strong> Declaring failure too
              early when data is still propagating.
            </li>
            <li>
              <strong>Oversized assets:</strong> Massive images slow tools;
              optimize without losing legibility.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Checklist — full section (>5 points) */}
      <CourseContent
        colorClass="check-list"
        heading="Checklist for Data Persistence Evidence"
        headingLevel="h4"
        id="ss-data-checklist"
        imageSrc={`images/lms/issue/screenshot/SS-Data-Check.png`}
        imageAlt="Before and after states of a form save showing missing persisted data"
      >
        <section aria-labelledby="ss-data-checklist">
          <ul>
            <li>
              Three-state sequence captured (Before → Action → After) with
              consistent IDs and timestamps.
            </li>
            <li>
              Network panel selected on the write request; method, status, body,
              response, and timing visible.
            </li>
            <li>
              DB before/after query shown for the same entity (value,
              updated_at, version/etag).
            </li>
            <li>
              Cache/session context noted (Disable cache, token/cookie expiry,
              re-auth attempts).
            </li>
            <li>
              For offline flows: outbox/storage state, service worker logs, and
              replay results captured.
            </li>
            <li>
              For concurrency: two-tab evidence with server versioning or
              updated_at deltas.
            </li>
            <li>
              Any propagation windows documented (capture again after expected
              delay if applicable).
            </li>
            <li>
              Annotations short and clear; file names ordered (01-, 02-, 03-… ).
            </li>
            <li>
              Secrets/PII redacted while preserving field names and structure.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* QA Content — component will prefix “Prasn Uttar — ” */}
      <PrsnUttar
        heading="Data Persistence"
        id="qa-data"
        qaPairs={[
          {
            question: "What exact sequence should I capture?",
            answer:
              "Always capture Before (source values), the Action (click/submit/blur/autosave), and After (what the user sees). Pair with Network details of the write and a DB before/after for the same entity ID. Include timestamps/timezone for each frame.",
          },
          {
            question: "When do I use screenshots vs video?",
            answer:
              "Use screenshots for simple, deterministic flows. Use video when failures are intermittent, time-dependent (autosave, sync), or require multi-tab reproduction. If you record video, still extract key frames for quick scanning.",
          },
          {
            question: "How do I prove the problem is back-end vs front-end?",
            answer:
              "If the write request fails (4xx/5xx), or the response returns validation errors the UI ignores, it’s likely front-end handling. If the write succeeds (201/200) but the DB is unchanged after a reasonable window, investigate the service/DB path or cache invalidation.",
          },
          {
            question: "What technical artifacts help the most?",
            answer:
              "Request/correlation IDs, exact API method and path, payload snippets, response body, headers (ETag, Cache-Control, CORS), and DB columns like updated_at/version. These let back-end teams replay and trace in logs.",
          },
          {
            question: "How do I document eventual consistency correctly?",
            answer:
              "State the expected propagation window (e.g., 30s). Capture After immediately and again after the window. If still unchanged, it’s a real persistence or invalidation defect, not just lag.",
          },
          {
            question: "What about privacy and safe reproduction?",
            answer:
              "Use test accounts, redact PII and secrets, and note destructive actions upfront. If production must be used, coordinate a maintenance window and include approvers in the ticket.",
          },
          {
            question: "How can I capture autosave or offline-first failures?",
            answer:
              "Show the autosave timer/indicator, then the Network activity (or lack of it). For offline, capture the outbox queue and service worker state, then the replay attempt and server response after reconnect.",
          },
          {
            question: "How do I demonstrate a race condition?",
            answer:
              "Record two tabs performing conflicting saves with timestamps visible. Show server-side version/ETag behavior. A 412 Precondition Failed is expected with optimistic concurrency; absence indicates last-write-wins.",
          },
          {
            question: "What naming and ordering should I use?",
            answer:
              "Prefix with step numbers and purpose: 01-Form-Before.png, 02-Network-POST.png, 03-DB-Before.png, 04-UI-After.png, 05-DB-After.png. This prevents ordering errors in attachments.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSDataPersistence);
