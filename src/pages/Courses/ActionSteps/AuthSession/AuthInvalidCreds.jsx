import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function AuthInvalidCreds() {
  return (
    <>
      <Heading
        id="auth-invalid-creds-heading"
        heading="Unauthorized Access Rejection & Audit Logging"
        headingLevel="h2"
      />

      <CourseContent id="auth-invalid-creds-context" colorClass="lite-blue-r">
        <p>
          When unregistered or mismatched credentials are submitted, the system
          must return a generic rejection message—preventing account
          enumeration—while recording the failed attempt in the security audit
          log.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-auth-login-invalid-creds"
        heading="Auth: Login: Invalid Credentials: blocks access and logs failed attempt"
        rows={[
          {
            action: (
              <>
                Locate an active registered email in the database using the
                reference query
              </>
            ),
            expected: (
              <>
                Query returns a valid active account record with{" "}
                <code>status = &apos;ACTIVE&apos;</code>.
              </>
            ),
            data: (
              <code>
                SELECT user_id, email FROM users WHERE status =
                &apos;ACTIVE&apos; LIMIT 1;
              </code>
            ),
          },
          {
            action: (
              <>
                Type the retrieved email into <em>field</em>{" "}
                <strong>Email or Username</strong> and type{" "}
                <code>&quot;WrongPass#999!&quot;</code> into <em>field</em>{" "}
                <strong>Password</strong>
              </>
            ),
            expected: (
              <>
                Email field displays the typed string; Password field masks
                all 14 characters.
              </>
            ),
            data: (
              <ul>
                <li>
                  <strong>Email:</strong> <code>[Retrieved_SQL_Email]</code>
                </li>
                <li>
                  <strong>Password:</strong> <code>WrongPass#999!</code>
                </li>
              </ul>
            ),
          },
          {
            action: (
              <>
                Click <em>button</em> <strong>Sign In</strong>
              </>
            ),
            expected: [
              <>
                Alert banner displays verbatim:{" "}
                <hl-red>
                  &quot;The email or password entered is incorrect.&quot;
                </hl-red>
              </>,
              <>
                Network: <code>POST /api/v1/auth/login</code> returns{" "}
                <code>401 Unauthorized</code>
              </>,
              <>
                Database: <code>auth_audit_log</code> inserts row with{" "}
                <code>event_type = &apos;LOGIN_FAILED&apos;</code>
              </>,
            ],
            data: (
              <code>
                SELECT event_type, ip_address, created_at FROM auth_audit_log
                WHERE user_id = [Retrieved_User_ID] ORDER BY created_at DESC
                LIMIT 1;
              </code>
            ),
          },
        ]}
      />

      <PrsnUttar
        id="prsn-auth-invalid-creds"
        heading="Unauthorized Access Rejection & Audit Logging"
        qaPairs={[
          {
            question:
              "Why pair a known active email with an invalid password instead of typing random gibberish for both fields?",
            answer:
              "Testing a registered account with a wrong password verifies two critical behaviors: that the UI hides whether the email exists (preventing enumeration) and that the backend accurately ties the failed login event to the target user_id for lockout tracking.",
          },
          {
            question:
              "Why check the database audit log when the UI already shows an error banner?",
            answer:
              "A front-end 401 handler can display an error banner even if the backend audit service silently fails to write security telemetry. Verifying the database row proves the security trail is intact.",
          },
        ]}
      />
    </>
  );
}

export default memo(AuthInvalidCreds);