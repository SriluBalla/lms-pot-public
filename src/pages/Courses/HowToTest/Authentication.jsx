import CourseContent from "@hero/CourseContent";

export default function Authentication() {
  return (
    <>
      <CourseContent
        colorClass="head-color"
        heading="Authentication or Authorization Failures"
        headingLevel="h1"
      ></CourseContent>
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Auth1.png`}
        imageAlt="Illustration representing authentication and authorization failure"
        imagePosition="right"
        colorClass="lite-blue-r"
      >
        <p>
          <strong>Scenario:</strong> A user is unable to access a secure page or
          perform a restricted action despite having valid credentials or the
          necessary role/permissions.
        </p>

        <h3>Common Examples</h3>
        <ul>
          <li>
            <strong>Valid Login, Blocked Action:</strong> User logs in
            successfully but is unable to access a feature they are authorized
            for, such as viewing account details or generating reports.
          </li>
          <li>
            <strong>Token Expiration:</strong> Session tokens expire sooner than
            expected, forcing repeated logins or causing mid-session data loss.
          </li>
          <li>
            <strong>Role Mismatch:</strong> User with an "Admin" role is
            restricted to "User" permissions due to backend role
            misconfiguration.
          </li>
          <li>
            <strong>Scope Errors in APIs:</strong> OAuth or API tokens missing
            required scopes, causing partial data or empty results in API
            responses.
          </li>
          <li>
            <strong>Silent Failures:</strong> Page reloads or redirects without
            any error message when access is denied, leaving the user unsure of
            what happened.
          </li>
        </ul>

        <h3>Evidence to Capture</h3>
        <p>
          <strong>Example API Request Screenshot:</strong>
          Capture the <code>POST</code> request to <code>/login</code> or
          relevant authentication endpoint, ensuring sensitive credentials are
          redacted.
        </p>
        <p>
          <strong>Example API Response Screenshot:</strong>
          Show the returned HTTP status code such as{" "}
          <code>401 Unauthorized</code> or <code>403 Forbidden</code>, with the
          exact error message (e.g., <em>"Token expired"</em>,{" "}
          <em>"Permission denied"</em>).
        </p>
        <p>
          <strong>Response Headers:</strong>
          Include headers to check for missing <code>Set-Cookie</code> or
          malformed <code>Authorization</code> values.
        </p>

        <h3>Ways to Detect These Failures</h3>
        <ul>
          <li>
            Attempt accessing the same resource with multiple accounts of
            different roles to verify consistent permissions.
          </li>
          <li>
            Use browser DevTools or a tool like Postman to inspect{" "}
            <strong>API request/response pairs</strong>
            for authentication and authorization headers.
          </li>
          <li>
            Check if JWT or OAuth tokens decode to the expected claims (role,
            scope, expiry).
          </li>
          <li>
            Compare backend logs and audit trails against the expected access
            patterns.
          </li>
          <li>
            Simulate token expiry by modifying system time or using an expired
            token to confirm proper error handling.
          </li>
        </ul>

        <h3>Why This Matters</h3>
        <p>
          Authentication ensures the system knows <strong>who</strong> the user
          is, and authorization ensures they can only do what they are permitted
          to do. Failures in these processes can expose security risks or block
          legitimate usage. Providing complete evidence—including
          request/response data and role context—helps development teams quickly
          isolate and resolve the root cause.
        </p>
      </CourseContent>
    </>
  );
}
