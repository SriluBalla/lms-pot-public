import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function AuthValidLogin() {
  return (
    <>
      <Heading
        id="auth-valid-login-heading"
        heading="Valid Authentication & Full-Stack Session Proof"
        headingLevel="h2"
      />

      <CourseContent id="auth-valid-login-context" colorClass="lite-blue">
        <p>
          A green UI redirect alone does not prove healthy authentication. This
          Check Case validates the interface transition, the bearer token payload
          in the network response, and the session timestamp persisted in the
          database.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-auth-login-valid-creds"
        heading="Auth: Login: Valid Credentials: lands on Dashboard and records active session"
        rows={[
          {
            action: (
              <>
                Type <code>[Master_Data:Standard_User_Email]</code> into{" "}
                <em>field</em> <strong>Email or Username</strong>
              </>
            ),
            expected: (
              <>
                Field accepts the email string without formatting or truncation
                errors.
              </>
            ),
            data: (
              <code>
                SELECT user_id, email, role FROM users WHERE role =
                &apos;STANDARD&apos; AND status = &apos;ACTIVE&apos; LIMIT 1;
              </code>
            ),
          },
          {
            action: (
              <>
                Type <code>[Master_Data:Standard_User_Pass]</code> into{" "}
                <em>field</em> <strong>Password</strong> and click{" "}
                <em>button</em> <strong>Sign In</strong>
              </>
            ),
            expected: [
              <>
                Browser navigates to <code>/dashboard</code> and page title
                updates to <code>&quot;Dashboard | Portal&quot;</code>
              </>,
              <>
                Header profile badge displays the authenticated user&apos;s
                display name
              </>,
              <>
                Network: <code>POST /api/v1/auth/login</code> returns{" "}
                <code>200 OK</code> with non-empty <code>access_token</code>
              </>,
            ],
            data: {
              src: "images/lms/checkcase/actionsteps/AuthLoginSuccessDevTools.png",
              alt: "Dashboard landing state paired with Network 200 OK token response",
              caption:
                "Golden State Verification — Dashboard UI + HTTP 200 Auth Payload",
            },
          },
          {
            action: (
              <>
                Execute the session tracking query against the authentication
                database
              </>
            ),
            expected: (
              <>
                Latest record displays{" "}
                <code>session_status = &apos;ACTIVE&apos;</code> and{" "}
                <code>login_timestamp</code> matching the current UTC
                execution window.
              </>
            ),
            data: (
              <code>
                SELECT session_id, session_status, login_timestamp FROM
                user_sessions WHERE user_id = [Standard_User_ID] ORDER BY
                login_timestamp DESC LIMIT 1;
              </code>
            ),
          },
        ]}
      />

      <PrsnUttar
        id="prsn-auth-valid-login"
        heading="Valid Authentication & Full-Stack Session Proof"
        qaPairs={[
          {
            question:
              "Why reference [Master_Data:Standard_User_Pass] instead of writing the actual password inside the Action Step?",
            answer:
              "Hardcoding passwords in Check Cases breaks execution whenever environments rotate credentials and exposes sensitive test secrets inside documentation. Decoupled Master Data references keep the Check Case permanent while credential updates happen in one central sheet.",
          },
          {
            question:
              "What catches a Blind Pass during valid login verification?",
            answer:
              "Checking the HTTP 200 response payload for a valid token and querying the user_sessions table catches cases where the UI routes to /dashboard with a cached guest shell while failing to mint a real session.",
          },
        ]}
      />
    </>
  );
}

export default memo(AuthValidLogin);