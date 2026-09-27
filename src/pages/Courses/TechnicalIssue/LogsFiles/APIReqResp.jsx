import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function APIReqResp() {
  return (
    <>
      <hr />
      <CourseContent
        imageSrc={`images/lms/issue/fileslogs/API-Payload.png`}
        imageAlt="API request and response payloads"
        heading="API Requests / Responses: Exact Payloads & Status Codes"
        id="api-request-response"
      >
        <p>
          The clearest evidence often comes from{" "}
          <strong>API requests and responses</strong>. Capturing exact{" "}
          <em>payloads</em>, <em>headers</em>, and <em>status codes</em> removes
          ambiguity and shows whether the issue is client, backend, or contract.
        </p>

        <h4>Why API Requests / Responses Matter</h4>
        <ul>
          <li>Show raw data sent (request) and received (response).</li>
          <li>Expose mismatches between UI and backend payloads.</li>
          <li>Verify client vs server vs network issues.</li>
          <li>Help developers reproduce quickly using exact evidence.</li>
        </ul>

        <h4>Attach API Evidence When…</h4>
        <ul>
          <li>A form submits, but persistence is missing/incorrect.</li>
          <li>Operation fails with a generic error banner.</li>
          <li>Auth/correlation headers look suspicious or inconsistent.</li>
          <li>Responses return wrong/missing fields.</li>
        </ul>

        <IssueExample
          heading="Example Scenario 1 — Missing Field in Response"
          headingLevel="h4"
          labels={{ evidence: "Request / Response:", why: "Why It Matters:" }}
          symptom={<>UI shows “Address not available” in user profile.</>}
          evidence={[
            <>
              Request: <code>GET /api/users/123</code>.
            </>,
            <>
              Response: 200 OK, but payload lacks the <code>address</code>{" "}
              field.
            </>,
          ]}
          why={
            <>
              Proves backend didn’t return required field (not UI rendering
              bug).
            </>
          }
          attach={
            <>
              <code>user_request.har</code> with full response payload
            </>
          }
          issueTitle={
            <>“User profile missing address field in API response.”</>
          }
        />

        <IssueExample
          heading="Example Scenario 2 — Wrong Status Code Returned"
          headingLevel="h4"
          labels={{ evidence: "Request / Response:", why: "Why It Matters:" }}
          symptom={
            <>Submitting a duplicate username shows “Something went wrong.”</>
          }
          evidence={[
            <>
              Request: <code>POST /api/register</code> with payload{" "}
              <code>{'{ username: "Alex" }'}</code>.
            </>,
            <>Response: 500 Internal Server Error, instead of 409 Conflict.</>,
          ]}
          impact={<>Misleads UI and prevents proper user feedback.</>}
          why={<>API contract violation → needs backend fix.</>}
          attach={<>HAR file + screenshot of failing UI state.</>}
          issueTitle={
            <>
              “Registration endpoint returns 500 instead of 409 for duplicate
              username.”
            </>
          }
        />

        <Callout
          type="tip"
          title="Best Practices for API Evidence"
          listItems={[
            "Use DevTools or Postman/Insomnia to capture req/resp pairs.",
            "Always include status code + headers (auth, correlation, content-type).",
            "Redact sensitive values (tokens, PII) before attaching.",
            "If intermittent, capture at least 2–3 failing requests.",
            "Pair API evidence with timestamp + environment.",
          ]}
        />

        <p>
          API captures give the <strong>exact conversation</strong> between
          client and server.
        </p>
      </CourseContent>
      // …
      <PrsnUttar
        heading="Attaching Files and Logs to Issues"
        id="qa-api-req-resp"
        qaPairs={[
          {
            question:
              "Why are API request/response captures so powerful as evidence?",
            answer:
              "They show the exact data sent and received, including status codes and headers. This removes ambiguity and proves whether the issue lies in the client, server, or the contract between them.",
          },
          {
            question: "What’s the minimum bundle for an API issue?",
            answer:
              "A HAR or exported request/response pair with headers, status code, and payload. Pair it with a timestamp and environment details so backend logs can be correlated.",
          },
          {
            question: "Why do status codes matter as much as payloads?",
            answer:
              "Because the UI and client logic often depend on the status code. A wrong code (e.g., 500 vs 409) misleads the UI, breaks error handling, and confuses users.",
          },
          {
            question: "How do I handle sensitive data in API evidence?",
            answer:
              "Redact tokens, PII, and secrets before attaching. Share only the fields necessary to prove the issue. This keeps evidence safe but still actionable.",
          },
          {
            question: "What if the issue is intermittent?",
            answer:
              "Capture at least 2–3 failing requests to prove a pattern. Include correlation/request IDs and timestamps for each attempt, so the backend team can trace across logs.",
          },
        ]}
      />
    </>
  );
}

export default memo(APIReqResp);
