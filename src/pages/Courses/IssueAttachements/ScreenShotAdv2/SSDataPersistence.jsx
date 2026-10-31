import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSDataPersistence() {
  const contrastPanels = [
    {
      title: "Superficial UI Captures (The Surface Illusion)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Captures only an isolated form submission or an optimistic &ldquo;Saved Successfully&rdquo; confirmation toast.</li>
          <li>Leaves invisible whether API payloads omitted fields or returned masked errors.</li>
          <li>Ignores database commit states, leaving silent rollbacks and dropped records undetected.</li>
          <li>Conceals caching anomalies, multi-tab overwrites, and session auth timeouts.</li>
        </ul>
      ),
    },
    {
      title: "Full-Stack Persistence Forensics (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Documents the canonical three-state sequence: <strong>Before</strong>, <strong>Action</strong>, and <strong>After</strong>.</li>
          <li>Correlates UI inputs with raw HTTP methods, payload bodies, status codes, and trace IDs.</li>
          <li>Pairs frontend execution with direct SQL query verification of disk records and timestamps.</li>
          <li>Proves transactional durability across page reloads, tab switches, and re-authentication boundaries.</li>
        </ul>
      ),
    },
  ];

  const layerHeaders = [
    "Architectural Layer",
    "Persistence Failure Mechanism",
    "Observable Technical Signals",
    "Diagnostic Resolution Value",
  ];

  const layerAccessors = ["layer", "failure", "signals", "value"];

  const layerRows = [
    {
      layer: <strong>Client State & Storage</strong>,
      failure: "Unsynchronized browser storage, failed debounced autosaves, or storage key collisions.",
      signals: "Stale LocalStorage keys, uncommitted IndexedDB outbox rows, missing draft state on unmount.",
      value: "Exposes client-side state loss occurring prior to network transmission.",
    },
    {
      layer: <strong>Network / API Contract</strong>,
      failure: "Silent payload drops, unhandled validation errors, or expired authentication tokens.",
      signals: "HTTP 401/403 session rejections, 422 Unprocessable Entity ignored by the UI, or 200 OK masking errors.",
      value: "Distinguishes frontend ingestion errors from gateway drops and routing policy rejects.",
    },
    {
      layer: <strong>Relational Database</strong>,
      failure: "Failed foreign-key constraints, uncommitted transactions, or column truncation.",
      signals: "Unchanged updated_at timestamps, stale row values, missing child records, or constraint rollbacks.",
      value: "Provides definitive empirical proof that state failed to persist to disk.",
    },
    {
      layer: <strong>Concurrency & Caching</strong>,
      failure: "Last-write-wins collisions, stale edge CDN cache, or HTTP ETag mismatches.",
      signals: "Missing HTTP 412 Precondition Failed responses, outdated GET payloads following 204 writes.",
      value: "Isolates distributed race conditions and cache invalidation breakdown.",
    },
  ];

  const caseStudyHeaders = [
    "Defect Scenario",
    "Observed UI Symptom",
    "Full-Stack Diagnostic Evidence",
    "Underlying Root Cause",
  ];

  const caseStudyAccessors = ["scenario", "symptom", "evidence", "rootCause"];

  const caseStudyRows = [
    {
      scenario: <strong>Masked Form Save Rejection</strong>,
      symptom: "User profile shows a green 'Saved' alert, but field changes vanish on browser reload.",
      evidence: "DevTools Network displays POST /api/profile returning HTTP 200 with an embedded validation error object; DB record for user_id=48291 remains unchanged.",
      rootCause: "The frontend client evaluated only the HTTP transport status code while completely ignoring business validation failure objects in the JSON payload.",
    },
    {
      scenario: <strong>Post-Navigation Cart Eviction</strong>,
      symptom: "Shopping cart items disappear immediately when navigating between catalog categories.",
      evidence: "Network inspection reveals HTTP 401 Unauthorized on POST /api/cart; session cookie expiration timestamp has passed, yet UI displayed an optimistic add for cart_id=7f2c.",
      rootCause: "Session token expired silently; client lacked automatic token refresh handling on write and failed to rollback optimistic UI state.",
    },
    {
      scenario: <strong>Autosave Draft Abandonment</strong>,
      symptom: "Long-form editor displays 'All changes saved', but drafts are missing after closing the tab.",
      evidence: "Timeline shows autosave timer ticking every 10s, but zero outbound HTTP PATCH calls are dispatched; DB draft table has no row for doc_id=9a65.",
      rootCause: "Browser visibility API handler suspended async timer execution upon window blur without executing a synchronous final flush.",
    },
    {
      scenario: <strong>Offline Outbox Sync Stoppage</strong>,
      symptom: "Records edited in offline mode fail to synchronize with backend ledgers upon reconnect.",
      evidence: "IndexedDB outbox displays queued mutation records; service worker logs show sync attempts terminating with unhandled 401 errors.",
      rootCause: "Outbox synchronization loop omitted bearer token re-authentication prior to dispatching queued historical payloads.",
    },
    {
      scenario: <strong>Multi-Tab Concurrent Overwrite</strong>,
      symptom: "Changes submitted in Tab A ('Alice') are unpredictably overwritten by older data submitted from Tab B ('Alicia').",
      evidence: "Network displays two sequential PATCH calls; DB updated_at increments twice without version checks; server lacks ETag/If-Match headers.",
      rootCause: "Absence of optimistic concurrency controls allowed a classic 'last write wins' data race across parallel browser sessions.",
    },
    {
      scenario: <strong>Stale HTTP Cache Re-Read</strong>,
      symptom: "Updated values reflect only after performing a hard browser refresh.",
      evidence: "Write endpoint returns HTTP 204 No Content; subsequent GET request serves from disk cache due to immutable max-age headers and uninvalidated ETag.",
      rootCause: "Backend write service failed to emit cache-invalidation headers, causing browser caching mechanisms to return stale representations.",
    },
  ];

  const qaPairs = [
    {
      question: "What exact sequence must be captured to document a data persistence issue?",
      answer:
        "Capture the canonical three-state sequence: Before showing initial field values, the Action triggering the persistence attempt (click, submit, blur, autosave), and After showing the state following a hard navigation or reload. Pair this visual sequence with the Network write request (method, status, payload, response) and a direct database query on the same entity ID (value, updated_at, version). Include timestamps across all frames.",
    },
    {
      question: "When should screenshots be used versus video recording for persistence failures?",
      answer:
        "Screenshots are ideal for deterministic, step-by-step state changes where each transition can be inspected cleanly. Video is required when failures involve time-dependent execution (autosave ticks, polling loops, background worker sync) or multi-tab concurrency races. When using video, extract key transition frames into the issue report to allow fast scanning during triage.",
    },
    {
      question: "How does the evidence differentiate between frontend and backend persistence faults?",
      answer:
        "If the write request fails at the network layer (HTTP 4xx/5xx) or returns validation errors that the UI suppresses or misinterprets as success, the defect is on the client handling side. If the network write returns HTTP 200/201/204 but a direct database query on the entity ID reveals unchanged values or stale updated_at timestamps, the defect lies in the backend service, ORM mapping, or transaction commit logic.",
    },
    {
      question: "Which technical artifacts provide the highest triage value in persistence reports?",
      answer:
        "Request and correlation IDs, exact API paths and methods, full request payloads, complete response bodies, HTTP headers (ETag, If-Match, Cache-Control), and database record columns (updated_at, version, state flags). These artifacts allow backend engineers to filter production/staging logs instantly and replay the exact mutation.",
    },
    {
      question: "How should asynchronous propagation and eventual consistency be documented?",
      answer:
        "State the system's expected propagation window (e.g., 10 seconds or 30 seconds). Capture the immediate post-action state, and then capture a second verification after the propagation window has elapsed. If data remains missing or stale after the allowable window, it confirms a genuine persistence defect rather than expected replication latency.",
    },
    {
      question: "What protocols ensure data safety and privacy during persistence reproduction?",
      answer:
        "Reproduce issues exclusively using dedicated test accounts in lower environments (DEV/QA/STAGE). Destructive write operations or record overwrites must be called out explicitly. Before attaching screenshots or payloads, redact sensitive customer PII, session cookies, and authentication tokens while keeping field names, JSON structures, and table schemas intact.",
    },
    {
      question: "How can autosave and offline-first queue failures be isolated visually?",
      answer:
        "For autosave, capture the UI timer or indicator alongside the DevTools Network activity to demonstrate the absence of outbound traffic. For offline-first applications, inspect and capture the client storage queue (IndexedDB or localStorage outbox) and service worker console logs, followed by the replay attempt and server response upon network reconnection.",
    },
    {
      question: "How is a multi-tab concurrency race condition proven empirically?",
      answer:
        "Open two browser sessions side-by-side displaying the identical record. Perform conflicting saves in sequence with system clocks visible. Capture the database record deltas to show whether the system enforced optimistic locking (HTTP 412 Precondition Failed with ETag/version check) or allowed silent data loss through an uncoordinated last-write-wins overwrite.",
    },
    {
      question: "What file naming and ordering standards should be applied to persistence evidence?",
      answer:
        "Prefix evidence files sequentially by chronological execution: 01-Form-Before.png, 02-Network-POST.png, 03-DB-Before.png, 04-UI-After.png, 05-DB-After.png. This eliminates ambiguity in issue trackers and guarantees reviewers evaluate the cause-and-effect timeline in the exact sequence it occurred.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="ss-data-persistence-heading"
        heading="Data Persistence Issue Screenshots: Full-Stack Verification"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="ss-data"
        dataTestId="ss-data"
        ariaLabel="Data persistence visual verification overview"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/screenshot/SS-DataPersistence.png"
        imagePosition="right"
        imageAlt="Before and after states of a form save showing missing persisted data"
      >
        <p>
          Data persistence issues arise when user data fails to save, changes unexpectedly, or disappears after navigation, refresh, or re-authentication. To make these defects undeniable and reproducible, capture the <strong>before</strong> state, the exact <strong>action</strong> that attempts to persist data, and the <strong>after</strong> state—ideally alongside Network/Console and, when possible, a database view.
        </p>

        <p>
          Relying solely on visual confirmations creates the blind pass trap—a scenario where frontend applications present green confirmation toasts while underlying services silently discard changes or reject transactions.
        </p>

        <p>
          Rigorous issue reporting isolates the root fault by recording the exact chronological state transition: proving what was entered, what was transmitted over the wire, and what was permanently committed to disk.
        </p>

        <h3>Why it matters</h3>
        <ul>
          <li>
            <strong>User trust and revenue:</strong> Lost carts, missing profile changes, or failed orders damage confidence and directly impact conversion and retention.
          </li>
          <li>
            <strong>Precise triage:</strong> A three-state capture narrows the fault to UI logic, API/validation, cache, or database write paths, reducing guesswork.
          </li>
          <li>
            <strong>Compliance and audit:</strong> Clear evidence trails are essential when data integrity affects financials, consent, or regulated records.
          </li>
          <li>
            <strong>Prevents regressions:</strong> Well-formed examples translate into durable automated checks (API/E2E) that guard critical flows.
          </li>
        </ul>
      </CourseContent>

      {/* 3. Mental Model / Contrast Panels */}
      <Columns
        id="persistence-contrast"
        heading="Visual Evidence Paradigms: Superficial UI Captures vs. Full-Stack Persistence Telemetry"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 4. Multi-Layer Diagnostic Specification Matrix */}
      <Table
        id="table-persistence-layers"
        heading="Architectural Layers & Persistence Verification Signals"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={layerHeaders}
        accessors={layerAccessors}
        rows={layerRows}
      />

      {/* 5. Execution Protocols & Standards */}
      <Heading
        id="ss-data-best"
        dataTestId="ss-data-best"
        ariaLabel="Best practices for data persistence evidence"
        heading="Best Practices for Data Persistence Evidence"
        headingLevel="h3" />
         <CourseContent
        id="ss-data-best"
        dataTestId="ss-data-best"
        ariaLabel="Best practices for data persistence evidence"
        colorClass="green"
        imageSrc="images/lms/issue/screenshot/SS-Data-Best.png"
        imageAlt="Before and after states of a form save showing missing persisted data"
      >
        <ul>
          <li>
            <strong>Capture the canonical sequence:</strong> Show <strong>Before</strong> (exact field values), the <strong>Action</strong> that persists (click/submit/blur/autosave), and the <strong>After</strong> state. Keep <strong>timestamps</strong>, timezone, and <strong>entity identifiers</strong> (e.g., user_id, order_id) visible across frames.
          </li>
          <li>
            <strong>Pair UI with Network evidence:</strong> Select the write request in DevTools Network and capture <strong>method</strong> (POST/PUT/PATCH), <strong>status</strong> (201/200/204/4xx/5xx), <strong>request body</strong>, <strong>response</strong> (JSON/message), and <strong>timing</strong>. Include <strong>request/correlation IDs</strong> to trace back-end logs.
          </li>
          <li>
            <strong>Show database truth before/after:</strong> Run a targeted query using the same entity ID. Capture columns that matter (<strong>value</strong>, <strong>updated_at</strong>, <strong>version/etag</strong>). For eventual consistency, capture again after the expected propagation window.
          </li>
          <li>
            <strong>Make validation visible:</strong> If the UI shows success but the DB is unchanged, look for <strong>4xx</strong> responses or field-level validation in the response body. Treat 422/400 as failure, not success toasts.
          </li>
          <li>
            <strong>Disambiguate cache vs write:</strong> Use <strong>Disable cache</strong> in DevTools, hard reload, and consider an immediate <strong>GET</strong> of the same entity to confirm persisted state. Inspect <strong>ETag</strong> or <strong>If-Match</strong> when used.
          </li>
          <li>
            <strong>Handle sessions and tokens:</strong> Capture cookie/JWT <strong>expiry</strong>, note 401/403 responses, and show whether a silent refresh was attempted. Many &ldquo;lost saves&rdquo; are unauthorized writes.
          </li>
          <li>
            <strong>Cover offline/queued writes:</strong> Show <strong>IndexedDB/localStorage</strong> or a replay/outbox queue, service worker state, and retries. Demonstrate 401/409 stalls and what unblocks them (token refresh, conflict resolution).
          </li>
          <li>
            <strong>Expose concurrency:</strong> To prove race conditions, record <strong>two tabs</strong> with timestamps and results. Include a DB <strong>version</strong> or <strong>updated_at</strong> to show &ldquo;last write wins&rdquo; vs optimistic concurrency.
          </li>
          <li>
            <strong>Annotate for intent:</strong> Short labels like &ldquo;POST /profile &rarr; 200&rdquo;, &ldquo;DB unchanged&rdquo;, &ldquo;If-Match missing&rdquo;, &ldquo;Session expired&rdquo; are enough. Keep deep reasoning in the issue body.
          </li>
          <li>
            <strong>Name files predictably:</strong> <code>01-Form-Before.png</code>, <code>02-Network-POST.png</code>, <code>03-DB-Before.png</code>, <code>04-UI-After.png</code>, <code>05-DB-After.png</code>. Sequence must be obvious.
          </li>
        </ul>

        <Callout type="danger" title="Protect real data">
          Reproducing persistence bugs can overwrite records. Use a test account and non-production environment whenever possible, and call out any destructive operations explicitly.
        </Callout>

        <Callout type="tip" title="Prove server time">
          If time matters, include a server-sourced timestamp (from headers or SQL <code>NOW()</code>) in the capture so teams don’t debate local clock drift.
        </Callout>
      </CourseContent>

      {/* 6. Concrete Forensic Case Studies */}
      <CourseContent
        id="ss-data-examples"
        dataTestId="ss-data-examples"
        ariaLabel="Mini case studies for data persistence"
        heading="Examples &amp; Mini Case Studies"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/screenshot/SS-DataPer-Flow.png"
        imageAlt="Sequences for lost form data, empty carts, and failed autosave"
      >
        <section aria-labelledby="ss-data-examples">
          <article>
            <h4>1) Form Save Succeeds… But Data Disappears</h4>
            <p>
              <strong>What happened:</strong> After saving profile changes and refreshing, fields revert.
            </p>
            <p>
              <strong>What was captured:</strong> UI shows success toast. Network reveals <strong>200</strong> with a response body containing a validation error that the UI ignored. DB query before/after shows no change for <strong>user_id=48291</strong>.
            </p>
            <p>
              <strong>Outcome:</strong> Front-end now treats <strong>4xx/validation</strong> as failure and displays field errors; API standardized on <strong>422</strong> for invalid payloads. Added an immediate GET to verify persisted state after save.
            </p>
          </article>

          <article>
            <h4>2) Cart Empties After Navigation</h4>
            <p>
              <strong>What happened:</strong> Items vanish when returning to the cart page.
            </p>
            <p>
              <strong>What was captured:</strong> Cookie shows <strong>session expired</strong>; Network shows <strong>401</strong> on write to <code>/cart</code>. UI still renders a success banner. No DB updates recorded for <strong>cart_id=7f2c</strong>.
            </p>
            <p>
              <strong>Outcome:</strong> Introduced silent re-auth on write; UI blocks save with a clear message if the session is invalid. Added cart state persistence test around expiry boundaries.
            </p>
          </article>

          <article>
            <h4>3) Autosave Never Creates Drafts</h4>
            <p>
              <strong>What happened:</strong> Editor claims &ldquo;All changes saved,&rdquo; but drafts are missing.
            </p>
            <p>
              <strong>What was captured:</strong> Timeline shows autosave tick every 10s; Network shows no matching POST/PATCH; DB has no draft rows for <strong>doc_id=9a65</strong>.
            </p>
            <p>
              <strong>Outcome:</strong> Bug in visibility handler paused autosave on tab switch. Fixed and added a heartbeat visual plus a HAR upload in failures for easier diagnosis.
            </p>
          </article>

          <article>
            <h4>4) Offline Notes Never Sync</h4>
            <p>
              <strong>What happened:</strong> Edits made offline never appear on the server.
            </p>
            <p>
              <strong>What was captured:</strong> Outbox in IndexedDB shows queued writes; replay fails with <strong>401</strong> after reconnect; service worker logs show token expired; no DB changes.
            </p>
            <p>
              <strong>Outcome:</strong> Added token refresh before replay and an exponential backoff strategy. A UI banner now prompts users to retry when auth is required.
            </p>
          </article>

          <article>
            <h4>5) Two Tabs, Last Write Wins</h4>
            <p>
              <strong>What happened:</strong> Tab A saves &ldquo;Alice,&rdquo; Tab B saves &ldquo;Alicia&rdquo;; final value is unpredictable.
            </p>
            <p>
              <strong>What was captured:</strong> Network shows two PATCH requests seconds apart; DB <strong>updated_at</strong> changes twice; no <strong>version</strong>/<strong>ETag</strong> check is used.
            </p>
            <p>
              <strong>Outcome:</strong> Implemented optimistic concurrency (If-Match with version). Server returns <strong>412 Precondition Failed</strong> on stale writes; UI surfaces a conflict dialog.
            </p>
          </article>

          <article>
            <h4>6) &ldquo;Saved&rdquo; But Reading From Cache</h4>
            <p>
              <strong>What happened:</strong> After save, the UI shows old data until a manual refresh.
            </p>
            <p>
              <strong>What was captured:</strong> POST returns <strong>204</strong>; immediate GET returns cached response with <strong>ETag</strong> not invalidated; <strong>Cache-Control</strong> allows staleness.
            </p>
            <p>
              <strong>Outcome:</strong> API now returns updated representation and cache headers; client invalidates query cache on successful write.
            </p>
          </article>
        </section>
      </CourseContent>

      <Table
        id="table-persistence-case-studies"
        heading="Forensic Summary: Persistence Case Studies"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={caseStudyHeaders}
        accessors={caseStudyAccessors}
        rows={caseStudyRows}
      />

      {/* 7. Pitfalls and Operational Risks */}
      <CourseContent
        id="ss-data-drawbacks"
        dataTestId="ss-data-drawbacks"
        ariaLabel="Drawbacks and operational risks of data persistence evidence"
        heading="Drawbacks and Risks"
        colorClass="red-r"
      >
        <section aria-labelledby="ss-data-drawbacks">
          <ul>
            <li>
              <strong>Data exposure:</strong> Screens can leak PII, tokens, and internal IDs—always redact.
            </li>
            <li>
              <strong>Out-of-order narratives:</strong> If the sequence isn&apos;t obvious, reviewers misread causality.
            </li>
            <li>
              <strong>Non-determinism:</strong> Intermittent timing or race issues require multiple attempts and clear timestamps.
            </li>
            <li>
              <strong>Environment mismatch:</strong> Staging vs prod behavior differs due to caches, flags, or auth—label environments.
            </li>
            <li>
              <strong>Thin evidence:</strong> UI-only captures without Network/DB proof keep the debate alive.
            </li>
            <li>
              <strong>Eventual consistency traps:</strong> Declaring failure too early when data is still propagating.
            </li>
            <li>
              <strong>Oversized assets:</strong> Massive images slow tools; optimize without losing legibility.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 8. Pre-Flight Verification Checklist */}
      <CourseContent
        id="ss-data-checklist"
        dataTestId="ss-data-checklist"
        ariaLabel="Checklist for data persistence evidence"
        heading="Checklist for Data Persistence Evidence"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/screenshot/SS-Data-Check.png"
        imagePosition="right"
        imageAlt="Before and after states of a form save showing missing persisted data"
      >
        <section aria-labelledby="ss-data-checklist">
          <ul>
            <li>
              Three-state sequence captured (Before &rarr; Action &rarr; After) with consistent IDs and timestamps.
            </li>
            <li>
              Network panel selected on the write request; method, status, body, response, and timing visible.
            </li>
            <li>
              DB before/after query shown for the same entity (value, updated_at, version/etag).
            </li>
            <li>
              Cache/session context noted (Disable cache, token/cookie expiry, re-auth attempts).
            </li>
            <li>
              For offline flows: outbox/storage state, service worker logs, and replay results captured.
            </li>
            <li>
              For concurrency: two-tab evidence with server versioning or updated_at deltas.
            </li>
            <li>
              Any propagation windows documented (capture again after expected delay if applicable).
            </li>
            <li>
              Annotations short and clear; file names ordered (01-, 02-, 03-… ).
            </li>
            <li>
              Secrets/PII redacted while preserving field names and structure.
            </li>
          </ul>
        </section>

        <Callout type="tip">
          <strong>The 360° Ground Truth Rule:</strong> A visual form confirms user intent; an HTTP 200 confirms network transit; only a database record confirms persistence. A check is complete only when all three layers agree.
        </Callout>
      </CourseContent>

      {/* 9. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-data"
        heading="Data Persistence"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSDataPersistence);