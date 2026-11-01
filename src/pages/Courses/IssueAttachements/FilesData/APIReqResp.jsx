import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function APIReqResp() {
  const contractDimensionHeaders = [
    "Investigation Seam",
    "Observable Client Symptom",
    "API Contract Finding",
    "Diagnostic Value",
  ];
  const contractDimensionAccessors = ["seam", "symptom", "finding", "value"];
  const contractDimensionRows = [
    {
      seam: <strong>Missing Response Field</strong>,
      symptom: "UI displays 'Address not available' inside the customer profile card",
      finding: "HTTP 200 OK returned, but payload JSON omits the address schema object completely",
      value: "Proves backend serialization omission; eliminates speculative UI rendering debugging.",
    },
    {
      seam: <strong>HTTP Status Code Inversion</strong>,
      symptom: "Submitting an existing username triggers a generic 'Something went wrong' alert",
      finding: "Endpoint returns HTTP 500 Internal Server Error instead of HTTP 409 Conflict",
      value: "Exposes unhandled database constraint collision in server controllers.",
    },
    {
      seam: <strong>Schema Type Mismatch</strong>,
      symptom: "Order summary calculates total as NaN or zero across line items",
      finding: "Backend serialized line_item_total as string ('24.50') instead of numeric float",
      value: "Isolates contract data-type drift between microservices and client state.",
    },
    {
      seam: <strong>CORS Preflight Failure</strong>,
      symptom: "Action button stalls indefinitely; browser console logs cross-origin block",
      finding: "OPTIONS preflight returns HTTP 403 Forbidden without Access-Control-Allow-Origin header",
      value: "Pinpoints API gateway proxy whitelist gaps before raising application bugs.",
    },
    {
      seam: <strong>Silent Payload Mutation</strong>,
      symptom: "Profile saves cleanly, but reloading drops the updated phone extension number",
      finding: "PUT request dispatches extension field, but backend response echoes payload without it",
      value: "Proves request payload parameter was dropped by server-side parameter sanitation.",
    },
  ];

  const captureFastHeaders = [
    "Artifact Scope",
    "Extraction Protocol",
    "Sanitization & Formatting Rules",
  ];
  const captureFastAccessors = ["scope", "protocol", "rules"];
  const captureFastRows = [
    {
      scope: <strong>Network HAR Archive</strong>,
      protocol: "DevTools > Network > Trigger action > Right-click > Save all as HAR with content",
      rules: "Preserve full HTTP transaction sequence; redact session cookies and Bearer tokens.",
    },
    {
      scope: <strong>Raw Request & Response JSON</strong>,
      protocol: "Copy request body and response payload directly from Network pane or API client",
      rules: "Retain JSON formatting, schema keys, and delimiters; mask personal data values.",
    },
    {
      scope: <strong>Correlation & Trace Tokens</strong>,
      protocol: "Inspect response headers for x-correlation-id, x-request-id, or traceparent",
      rules: "Paste token directly into issue description header for backend distributed trace lookups.",
    },
    {
      scope: <strong>cURL Command Replay</strong>,
      protocol: "DevTools Network > Right-click failing request > Copy > Copy as cURL",
      rules: "Sanitize private Authorization headers; provides instant command-line reproduction.",
    },
  ];

  const qaPairs = [
    {
      question: "Why do API request and response captures provide more decisive proof than UI screenshots?",
      answer: "Screenshots only demonstrate the visual breakdown after client rendering logic has processed or failed to process the data. API captures deliver the empirical data exchange between client and server—including HTTP status codes, serialized JSON payloads, and header metadata—proving whether the fault originated in client logic, server controllers, or API contract drift.",
    },
    {
      question: "Why does the HTTP status code matter as much as the response payload body?",
      answer: "Client-side state machines depend directly on HTTP status codes to govern user flows. Returning HTTP 500 instead of HTTP 409 for a duplicate submission prevents the application from showing targeted validation feedback, misleading the user and forcing triage engineers to treat normal validation checks as critical system crashes.",
    },
    {
      question: "What constitutes the Minimum Viable Evidence bundle for an API-driven defect?",
      answer: "A complete API evidence bundle includes the request method and URI, the outgoing payload body, the HTTP status code, the response payload, and the server correlation identifier (such as x-request-id) aligned with a synchronized UTC timestamp.",
    },
    {
      question: "How should sensitive customer authentication tokens and secrets be handled in payload attachments?",
      answer: "Sanitize all sensitive fields prior to attachment. Replace OAuth tokens, session cookies, passwords, and customer PII with [REDACTED] markers, but leave structural JSON keys, arrays, and numeric counts intact so engineering can inspect the payload structure.",
    },
    {
      question: "How should intermittent API timeouts and gateway stalls be documented?",
      answer: "Capture a sequence of consecutive requests showing both successful and failing transactions. Include the Network Timing tab breakdown (specifically Time to First Byte) alongside correlation IDs to separate server thread contention from external network latency.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        heading="API Requests, Responses, Payloads & Status Codes"
        headingLevel="h2"
        id="api-request-response-heading"
      />

      {/* 2. Educational Content — CC 1 (lite-blue-r, image on right) */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/API-Payload.png"
        imageAlt="API request and response payloads"
        id="api-request-response"
        colorClass="lite-blue-r"
      >
        <section aria-labelledby="api-request-response">
          <p>
            The most reliable defect evidence lives at the boundary between client and server.
            Capturing exact <strong>request payloads</strong>, <strong>response bodies</strong>,
            and <strong>HTTP status codes</strong> eliminates speculation, proving whether an anomaly
            stems from client-side state mapping, backend business logic, or contract divergence.
          </p>

          <p>
            When an interface displays an unhandled error modal, freezes a submission button, or
            miscalculates financial figures, inspecting network transactions reveals the underlying
            conversation. Attaching verified HTTP exchanges provides engineering teams with the
            deterministic data required to replicate, diagnose, and resolve defects without guesswork.
          </p>
        </section>
      </CourseContent>

      {/* 3. Standalone Verification Matrix Table */}
      <Table
        id="table-api-contract-dimensions"
        heading="API Contract Breakdown: Symptoms vs. Underlying Seams"
        colorClass="lite-blue"
        headers={contractDimensionHeaders}
        accessors={contractDimensionAccessors}
        rows={contractDimensionRows}
      />

      {/* 4. Production Scenarios */}
      <IssueExample
        heading="Production Scenario: Missing Required Attribute in Response"
        headingLevel="h3"
        labels={{ evidence: "Payload Evidence:", why: "Investigation Insight:" }}
        symptom={<>Customer profile view displays <em>&ldquo;Address not available&rdquo;</em> despite existing database records.</>}
        evidence={[
          <>Request: <code>GET /api/v2/users/123</code> returns <code>HTTP 200 OK</code>.</>,
          <>Response: JSON payload returns <code>{'{ "id": 123, "name": "Alex Vance" }'}</code> without the expected <code>address</code> entity.</>,
        ]}
        why={<>Proves the backend microservice serialization omitted the address object, confirming a backend data-layer bug rather than a front-end UI rendering defect.</>}
        attach={<><code>user_profile_response.har</code> + <code>user_profile_ui.png</code></>}
        issueTitle={<>Retail: Profile Management: GET /api/v2/users/123 omits address schema object in 200 OK response</>}
        expectedActual={{
          expected: <>Endpoint returns HTTP 200 with complete user schema including nested address object.</>,
          actual: <>Endpoint returns HTTP 200 but address object is omitted entirely from the serialized payload.</>,
        }}
      />

      <IssueExample
        heading="Production Scenario: HTTP 500 Returned on Duplicate Conflict"
        headingLevel="h3"
        labels={{ evidence: "Payload Evidence:", why: "Investigation Insight:" }}
        symptom={<>Registering an existing account name displays an unhandled <em>&ldquo;Something went wrong&rdquo;</em> error modal.</>}
        evidence={[
          <>Request: <code>POST /api/v1/auth/register</code> with body <code>{'{ "username": "AdminUser" }'}</code>.</>,
          <>Response: <code>HTTP 500 Internal Server Error</code> with SQL unique constraint violation in the response body.</>,
        ]}
        why={<>The controller fails to catch duplicate database key collisions, throwing an unhandled server exception instead of returning a predictable HTTP 409 Conflict.</>}
        attach={<><code>register_duplicate_500.har</code> + <code>error_modal_ui.png</code></>}
        issueTitle={<>Auth: Registration: POST /api/v1/auth/register returns HTTP 500 instead of 409 Conflict on duplicate username</>}
        expectedActual={{
          expected: <>Duplicate submission returns HTTP 409 Conflict with descriptive validation message.</>,
          actual: <>Endpoint crashes with HTTP 500 Internal Server Error, triggering generic client error alert.</>,
        }}
      />

      {/* 5. Educational Content — CC 2 (Alternates to lite-blue, image on left) */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/E-Golden.png"
        imageAlt="API extraction protocols"
        heading="Telemetry Extraction Standards & Sanitization"
        id="api-extraction-standards"
        colorClass="lite-blue-r"
      >
        <section aria-labelledby="api-extraction-standards">
          <p>
            Providing effective API evidence requires more than pasting an isolated error message.
            High-signal defect reports preserve the complete HTTP transaction while enforcing strict
            security hygiene.
          </p>
          <ul>
            <li>
              <strong>Preserve Full HTTP Headers:</strong> Always record request headers (Content-Type,
              Accept, Authorization scopes) and response headers (x-correlation-id, cache-control).
            </li>
            <li>
              <strong>Enforce Structural Sanitization:</strong> Redact confidential customer records,
              passwords, and session JWTs while retaining JSON parameter names and arrays.
            </li>
            <li>
              <strong>Capture Failure Bursts:</strong> For intermittent gateway timeouts, attach traces
              from consecutive attempts to highlight systemic retry patterns or latency degradation.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 6. Standalone Extraction Protocols Table */}
      <Table
        id="table-api-capture-fast"
        heading="API Artifact Extraction & Delivery Protocols"
        colorClass="lite-blue"
        headers={captureFastHeaders}
        accessors={captureFastAccessors}
        rows={captureFastRows}
      />

      {/* 7. Best Practices Callout */}
      <Callout
        type="tip"
        title="Standards for API Evidence"
        colorClass="green"
        listItems={[
          "Export reproducible artifacts: Supply raw HAR files or sanitized cURL commands to allow engineers to replay the failed transaction immediately.",
          "Capture server correlation tokens: Include x-request-id or x-correlation-id headers to link front-end failures directly to backend microservice logs.",
          "Record accurate timing data: Note Time to First Byte (TTFB) and network latency metrics to differentiate code bugs from network transit delays.",
          "Sanitize authorization headers: Mask Bearer tokens and cookies with [REDACTED] to maintain environment security.",
        ]}
      />

      {/* 8. Practitioner Inquiries */}
      <PrsnUttar
        heading="API Requests, Responses, Payloads & Status Codes"
        id="qa-api-req-resp"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(APIReqResp);