import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function AuthLogout() {
  return (
    <>
      <Heading
        id="auth-logout-heading"
        heading="Session Termination & Back-Button Protection"
        headingLevel="h2"
      />

      <CourseContent id="auth-logout-context" colorClass="lite-blue-r">
        <p>
          Continuing directly from the authenticated state established during
          valid login, logging out must revoke server-side session state, purge
          client storage tokens, and block browser back-button re-entry.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-auth-session-logout"
        heading="Auth: Session: Log Out: invalidates token and redirects to Sign In"
        rows={[
          {
            action: (
              <>
                Click <em>menu</em> <strong>User Profile</strong> in the top
                header, then click <em>link</em> <strong>Sign Out</strong>
              </>
            ),
            expected: [
              <>
                Browser redirects to <code>/login</code> with page title{" "}
                <code>&quot;Sign In | Portal&quot;</code>
              </>,
              <>
                Network: <code>POST /api/v1/auth/logout</code> returns{" "}
                <code>204 No Content</code>
              </>,
              <>
                Application Storage: <code>access_token</code> is removed from{" "}
                <code>localStorage</code>
              </>,
            ],
            data: (
              <code>
                SELECT session_status, logout_timestamp FROM user_sessions WHERE
                session_id = [Active_Session_ID];
              </code>
            ),
          },
          {
            action: <>Click the browser Back button once</>,
            expected: (
              <>
                Protected <code>/dashboard</code> view does not render; browser
                remains on <code>/login</code>.
              </>
            ),
            data: <>Verifies cache-control and route guard enforcement</>,
          },
        ]}
      />

      <PrsnUttar
        id="prsn-auth-logout"
        heading="Session Termination & Back-Button Protection"
        qaPairs={[
          {
            question:
              "Why test the browser Back button immediately after Sign Out?",
            answer:
              "Single-page applications often clear local tokens on logout without configuring proper cache headers or route guards, allowing the next user on a shared workstation to view sensitive dashboard data via browser history.",
          },
          {
            question:
              "Why verify both localStorage removal and the server-side user_sessions table?",
            answer:
              "Deleting a token on the client without revoking the session in the database leaves a stolen bearer token valid until expiration. Full-stack verification confirms both client cleanup and server invalidation.",
          },
        ]}
      />
    </>
  );
}

export default memo(AuthLogout);