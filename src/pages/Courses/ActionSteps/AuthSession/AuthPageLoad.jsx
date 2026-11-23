import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function AuthPageLoad() {
  return (
    <>
      <Heading
        id="auth-page-load-heading"
        heading="Unauthenticated Surface & Layout Baseline"
        headingLevel="h2"
      />

      <CourseContent id="auth-page-load-context" colorClass="lite-blue-r">
        <p>
          Before testing credential submission, the entry route must be verified
          in a clean, unauthenticated browser context. Confirming the baseline
          DOM elements and target visual reference prevents false failures
          downstream.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-auth-login-page-load"
        heading="Auth: Login: Initial Page Load: renders core authentication elements"
        rows={[
          {
            action: (
              <>
                Open a clean incognito browser window and navigate to{" "}
                <code>[Master_Data:Auth_Login_URL]</code>
              </>
            ),
            expected: (
              <>
                Page loads with title <code>&quot;Sign In | Portal&quot;</code>{" "}
                and HTTP status <code>200 OK</code>.
              </>
            ),
            data: (
              <ul>
                <li>
                  <strong>Env Matrix:</strong>{" "}
                  <code>Product_Data_Sheet &gt; Auth_Routes</code>
                </li>
                <li>
                  <strong>Cache State:</strong> Zero active cookies or local
                  storage tokens
                </li>
              </ul>
            ),
          },
          {
            action: <>Inspect the primary authentication container</>,
            expected: [
              <>
                <em>Field</em> <strong>Email or Username</strong> renders with
                placeholder <code>&quot;Enter email&quot;</code>
              </>,
              <>
                <em>Field</em> <strong>Password</strong> renders with masked
                character input
              </>,
              <>
                <em>Checkbox</em> <strong>Keep me signed in</strong> renders
                unchecked by default
              </>,
              <>
                <em>Button</em> <strong>Sign In</strong> renders enabled
              </>,
            ],
            data: {
              src: "images/lms/checkcase/actionsteps/AuthLoginBaseline.png",
              alt: "Golden State baseline layout of the Sign In screen",
              caption:
                "Golden State UI Baseline — Blue anchors denote interactive inputs",
            },
          },
        ]}
      />

      <PrsnUttar
        id="prsn-auth-page-load"
        heading="Unauthenticated Surface & Layout Baseline"
        qaPairs={[
          {
            question:
              "Why require an incognito window instead of reusing an open browser tab?",
            answer:
              "Cached session tokens, stale service workers, or leftover cookies from prior runs bypass the unauthenticated entry state and mask broken redirect logic.",
          },
          {
            question:
              "Why list every visible input, checkbox, and button on the initial load Check Case?",
            answer:
              "Subsequent Check Cases act as pilot flows that interact with those controls directly. Verifying the complete baseline DOM once eliminates repetitive UI element checks across downstream modules.",
          },
        ]}
      />
    </>
  );
}

export default memo(AuthPageLoad);