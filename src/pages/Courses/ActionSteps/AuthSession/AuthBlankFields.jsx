import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function AuthBlankFields() {
  return (
    <>
      <Heading
        id="auth-blank-fields-heading"
        heading="Client-Side Guardrails & Empty Submission"
        headingLevel="h2"
      />

      <CourseContent id="auth-blank-fields-context" colorClass="lite-blue">
        <p>
          Submitting empty inputs must trigger immediate client-side validation
          without dispatching unnecessary network payloads to the authentication
          service.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-auth-login-blank-fields"
        heading="Auth: Login: Blank Fields: displays inline validation errors"
        rows={[
          {
            action: (
              <>
                Leave <em>field</em> <strong>Email or Username</strong> and{" "}
                <em>field</em> <strong>Password</strong> empty, then click{" "}
                <em>button</em> <strong>Sign In</strong>
              </>
            ),
            expected: [
              <>
                Inline error message{" "}
                <hl-red>&quot;Enter your email address&quot;</hl-red> displays
                below the Email field
              </>,
              <>
                Inline error message{" "}
                <hl-red>&quot;Enter your password&quot;</hl-red> displays below
                the Password field
              </>,
              <>
                Network tab confirms zero <code>POST /api/v1/auth/login</code>{" "}
                requests are dispatched
              </>,
            ],
            data: (
              <code>
                Input State: email = &quot;&quot;, password = &quot;&quot;
              </code>
            ),
          },
          {
            action: <>Refresh the current browser page</>,
            expected: (
              <>
                Page reloads cleanly; both inline red validation messages are
                cleared from the DOM.
              </>
            ),
            data: <>State reset verification</>,
          },
        ]}
      />

      <PrsnUttar
        id="prsn-auth-blank-fields"
        heading="Client-Side Guardrails & Empty Submission"
        qaPairs={[
          {
            question:
              "Why assert zero network requests in the Expected Result for blank fields?",
            answer:
              "A form that displays a client-side error while still firing an empty POST request wastes backend compute and pollutes server error logs with avoidable 400 Bad Request noise.",
          },
          {
            question:
              "Why include a page refresh step at the end of a validation Check Case?",
            answer:
              "Refreshing confirms that transient validation states are not persisted improperly in session storage and leaves the form clean for the next Check Case in the sequence.",
          },
        ]}
      />
    </>
  );
}

export default memo(AuthBlankFields);