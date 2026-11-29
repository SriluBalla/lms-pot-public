import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import CourseSnippet from "@components/Course/CourseSnippet";
import { memo } from "react";

function APIcurlIntro() {
  return (
    <>
      <CourseContent
        colorClass="lite-blue-r"
        id="api-curl-intro"
      >
        <p>
          The browser interface renders frontend guardrails and formatted views; raw HTTP exchanges and server logs expose the underlying contract and runtime execution. Replaying API requests directly via cURL and filtering server logs from the command line isolates backend validation gaps, silent status-code mismatches, and distributed trace errors without UI interference.
        </p>
        <p>
          The templates below provide copy-paste command-line patterns organized across HTTP API verification, JSON response extraction, and live server log forensics.
        </p>
      </CourseContent>

      <Callout
        type="tip"
        title="How to Use These Copy-Paste Terminal Commands"
        colorClass="green"
        id="api-curl-callout"
      >
        Copy any command below directly into a terminal (macOS Terminal, Linux shell, or Git Bash) and replace bracketed tokens such as <code>[REDACTED_JWT_TOKEN]</code> or sample URIs with target environment values. For rapid reproduction of a live browser action, open DevTools <strong>Network</strong>, right-click the target call, select <strong>Copy &gt; Copy as cURL</strong>, and replay it directly in the terminal.
      </Callout>

      {/* =========================================================
          1. HTTP API REQUEST TEMPLATES (cURL)
         ========================================================= */}
      <Heading
        
        heading="HTTP API Verification & Payload Testing (cURL)"
        id="curl-section-http"
      />

      <CourseSnippet
        heading="GET Request (Fetch Resource)"
        snippetCode={`curl -X GET "https://api.example.com/v1/products/42"`}
        commentExplanation="Retrieves the target resource directly from the endpoint. Explicit -X GET keeps HTTP method intent unambiguous during quick endpoint checks."
        id="snippet-curl-get"
      />

      <CourseSnippet
        heading="POST Request (Create Resource)"
        snippetCode={`curl -X POST "https://api.example.com/v1/users" \\
  -H "Content-Type: application/json" \\
  -d '{"username": "testuser", "email": "test@example.com"}'`}
        commentExplanation="Dispatches a JSON body (-d) to create a new entity. Essential for testing missing required fields, invalid data types, or boundary strings that frontend form masks block."
        id="snippet-curl-post"
      />

      <CourseSnippet
        heading="PUT Request (Full Resource Replacement)"
        snippetCode={`curl -X PUT "https://api.example.com/v1/orders/101" \\
  -H "Content-Type: application/json" \\
  -d '{"status": "SHIPPED", "tracking_number": "ABC12345"}'`}
        commentExplanation="Executes an idempotent full-entity update. Useful for verifying whether omitted optional fields are intentionally cleared or accidentally dropped by backend serialization."
        id="snippet-curl-put"
      />

      <CourseSnippet
        heading="PATCH Request (Partial Field Update)"
        snippetCode={`curl -X PATCH "https://api.example.com/v1/orders/101" \\
  -H "Content-Type: application/json" \\
  -d '{"status": "DELIVERED"}'`}
        commentExplanation="Modifies only the specified attributes without overwriting unrelated fields—proving whether partial updates preserve existing database state."
        id="snippet-curl-patch"
      />

      <CourseSnippet
        heading="DELETE Request (Remove Resource)"
        snippetCode={`curl -X DELETE "https://api.example.com/v1/users/99"`}
        commentExplanation="Deletes the target entity. Inspect the returned HTTP status code (typically 200 OK or 204 No Content) and follow with a GET request to confirm soft-delete or hard-delete persistence behavior."
        id="snippet-curl-delete"
      />

      <CourseSnippet
        heading="Authorized GET Request (Bearer Token)"
        snippetCode={`curl -X GET "https://api.example.com/v1/profile/data" \\
  -H "Authorization: Bearer [REDACTED_JWT_TOKEN]" \\
  -H "Accept: application/json"`}
        commentExplanation="Attaches an authentication token in the HTTP Authorization header. Useful for verifying role-based access control (RBAC) by replaying a standard user token against restricted admin routes."
        id="snippet-curl-auth-get"
      />

      <CourseSnippet
        heading="Inspect Response Headers & Status Code (curl -i)"
        snippetCode={`curl -i -s "https://api.example.com/v1/health"`}
        commentExplanation="Includes raw HTTP status lines and response headers (-i) alongside the body while hiding progress meters (-s)—exposing cache-control rules, CORS headers, and x-correlation-id trace tokens."
        id="snippet-curl-headers"
      />

      <CourseSnippet
        heading="Filter JSON Response Payload (jq Utility)"
        snippetCode={`curl -s "https://api.example.com/v1/list" | \\
  jq '.items[] | select(.status=="active") | .id'`}
        commentExplanation="Pipes raw JSON output into jq to extract specific identifiers or fields matching a filter condition—turning large API responses into clean, readable verification lists."
        id="snippet-curl-jq-filter"
      />

      {/* =========================================================
          2. SERVER LOG ANALYSIS & CLI DEBUGGING
         ========================================================= */}
      <Heading
        
        heading="Server Log Analysis & CLI Forensics (tail & grep)"
        id="curl-section-logs"
      />

      <CourseSnippet
        heading="Stream Live Application Logs (tail -f)"
        snippetCode={`tail -f /var/log/application/app.log`}
        commentExplanation="Follows active log writes in real time while triggering an action in the UI or API. Press Ctrl+C to stop streaming once the transaction completes."
        id="snippet-tail-live"
      />

      <CourseSnippet
        heading="Filter Logs for Error Entries (grep)"
        snippetCode={`grep 'ERROR' /var/log/server.log`}
        commentExplanation="Extracts every line containing the exact case-sensitive string 'ERROR' to surface unhandled exceptions and backend stack failures."
        id="snippet-grep-error"
      />

      <CourseSnippet
        heading="Case-Insensitive Pattern Search (grep -i)"
        snippetCode={`grep -i '404 not found' /var/log/access.log`}
        commentExplanation="The -i flag ignores character casing, matching '404 not found', '404 Not Found', and '404 NOT FOUND' across heterogeneous service logs."
        id="snippet-grep-case-insensitive"
      />

      <CourseSnippet
        heading="Correlate Session or Request ID with Failure (Piping)"
        snippetCode={`grep 'session_id: abc-123' /var/log/app.log | grep 'DatabaseTimeout'`}
        commentExplanation="Chains two grep filters so only entries matching both the correlation/session identifier and the target failure condition appear—isolating a single user transaction inside high-volume logs."
        id="snippet-grep-pipe-id-error"
      />

      <CourseSnippet
        heading="Inspect Execution Context Around Failure (grep -C)"
        snippetCode={`grep -C 5 'Authorization Failed' /var/log/security.log`}
        commentExplanation="The -C flag prints 5 lines before and 5 lines after each match, revealing the incoming parameters and state transitions immediately preceding the failure."
        id="snippet-grep-context"
      />

      <CourseSnippet
        heading="Filter Logs by Timestamp Window"
        snippetCode={`grep '2026-11-29 10:30' /var/log/app.log`}
        commentExplanation="Isolates server events recorded within a specific minute or timestamp prefix to correlate client actions directly with backend execution."
        id="snippet-grep-timestamp"
      />

      <CourseSnippet
        heading="Match Multiple Failure Types Simultaneously (grep -E)"
        snippetCode={`grep -E 'ERROR|WARN|Timeout|Exception' /var/log/app.log`}
        commentExplanation="Uses extended regular expressions (-E) to scan a log file for multiple severity levels or failure keywords in a single pass."
        id="snippet-grep-multi"
      />
    </>
  );
}

export default memo(APIcurlIntro);