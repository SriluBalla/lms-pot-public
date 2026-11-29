import CourseSnippet from "@components/Course/CourseSnippet";
import Heading from "@components/Course/Heading";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function APIcurlIntro() {
  return (
    <>
      <Heading
      headingLevel="h3"
        heading="Basic GET Request"
      />
      <CourseSnippet
        heading="GET Request (Fetch Data)"
        snippetCode={`curl -X GET "https://api.example.com/v1/products/42"`}
        commentExplanation="Retrieves the resource at the specified URL. The '-X GET' is optional but good practice."
        id="snippet-curl-get"
      />

      <Heading
        headingLevel="h3"
        heading="POST Request"
      />
      <CourseSnippet
        heading="POST Request (Create Resource)"
        snippetCode={`curl -X POST "https://api.example.com/v1/users" \\
-H "Content-Type: application/json" \\
-d '{"username": "testuser", "email": "test@example.com"}'`}
        commentExplanation="Sends JSON data (-d) to create a resource. Use \\ at the end of a line to continue the command."
        id="snippet-curl-post"
      />

      <Heading
      headingLevel="h3"
        heading="PUT Request (Update Resource)"
      />
      <CourseSnippet
        heading="PUT Request (Update Resource)"
        snippetCode={`curl -X PUT "https://api.example.com/v1/orders/101" \\
-H "Content-Type: application/json" \\
-d '{"status": "SHIPPED", "tracking_number": "ABC12345"}'`}
        commentExplanation="Used for idempotent updates. The full resource state should be sent in the payload."
        id="snippet-curl-put"
      />


      <Heading
      headingLevel="h3"
        heading="DELETE Request (Remove Resource)"
      />
      <CourseSnippet
        heading="DELETE Request (Remove Resource)"
        snippetCode={`curl -X DELETE "https://api.example.com/v1/users/99"`}
        commentExplanation="Deletes the resource. Verify the response code (usually 200 or 204) to confirm success."
        id="snippet-curl-delete"
      />
      <Heading
        headingLevel="h3"
        heading="Authorized GET Request"
      />
      <CourseSnippet
        heading="Authorized GET Request"
        snippetCode={`curl -X GET "https://api.example.com/v1/profile/data" \\
-H "Authorization: Bearer [YOUR_JWT_TOKEN_HERE]" \\
-H "Accept: application/json"`}
        commentExplanation="Passes an authentication token in the HTTP Authorization header. Replace the placeholder with a valid token."
        id="snippet-curl-auth-get"
      />
      <Heading
      headingLevel="h3"
        heading="Response Filtering (jq Utility)"
      />
      <CourseSnippet
        heading="Filter JSON Response (using jq)"
        snippetCode={`curl -s "https://api.example.com/v1/list" | \\
jq '.items[] | select(.status=="active") | .id'`}
        commentExplanation="Pipes the JSON output (-s silences cURL progress) into jq to extract IDs of only 'active' items."
        id="snippet-curl-jq-filter"
      />
      <Heading
      headingLevel="h3"
        heading="🗄️ Log Analysis & Debugging Snippets"
      />

      <CourseSnippet
        heading="14. View Live Logs (tail -f)"
        snippetCode={`tail -f /var/log/application/app.log`}
        commentExplanation="Watches the end of the specified file and prints new content as it's written. Use Ctrl+C to stop."
        id="snippet-tail-live"
      />

      <CourseSnippet
        heading="15. Filter Logs for Errors (grep)"
        snippetCode={`grep 'ERROR' /var/log/server.log`}
        commentExplanation="Prints every line in the file that contains the text 'ERROR'. grep is case-sensitive by default."
        id="snippet-grep-error"
      />

      <CourseSnippet
        heading="16. Filter Logs (Case-Insensitive)"
        snippetCode={`grep -i '404 not found' /var/log/access.log`}
        commentExplanation="The -i flag makes the search case-insensitive, matching '404 not found', '404 Not Found', etc."
        id="snippet-grep-case-insensitive"
      />

      <CourseSnippet
        heading="17. Filter by ID and Error (Piping)"
        snippetCode={`grep 'session_id: abc-123' /var/log/app.log | grep 'DatabaseTimeout'`}
        commentExplanation="Pipes the output of the first grep (filtered by session ID) into a second grep, showing only lines that match BOTH strings."
        id="snippet-grep-pipe-id-error"
      />

      <CourseSnippet
        heading="18. View Context Around Error"
        snippetCode={`grep -C 5 'Authorization Failed' /var/log/security.log`}
        commentExplanation="The -C (Context) flag displays 5 lines Before and 5 lines After the line containing the matched text."
        id="snippet-grep-context"
      />

      <CourseSnippet
        heading="19. Filter Logs by Timestamp"
        snippetCode={`grep '2025-11-20 10:30' /var/log/app.log`}
        commentExplanation="Searches for logs that occurred at a specific date and time. Use a unique part of your log's timestamp format."
        id="snippet-grep-timestamp"
      />
      <Heading
        heading=""
      />
    </>
  );
}

export default memo(APIcurlIntro);
