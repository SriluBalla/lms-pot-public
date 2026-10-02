import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import HeroTable from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function AcceptanceCriteriaFallacy() {
  return (
    <>
      <Heading
        heading="The Acceptance Criteria Fallacy"
        headingLevel="h2"
        dataTestId="heading-ac-fallacy"
        />
      <CourseContent
        heading="The Acceptance Criteria Fallacy: Checking Is Not Testing"
        colorClass="blue"
        id="ac-fallacy"
        imageSrc="images/lms/pot/mTrap/AcceptanceCriteriaFallacy.png"
        imagePosition="left"
        imageAlt="Checking vs Testing: The binary pass fail illusion"
      >
        <p>
          A common procedural confusion in software engineering is equating <b>Acceptance Criteria (AC) validation</b> with <b>testing</b>.
        </p>
        <p>
          Verifying that an acceptance criterion is satisfied is merely <i>checking</i>—an algorithmic, binary confirmation that an explicit condition was coded into the build. It does not verify whether the software is coherent, resilient, secure, or maintainable.
        </p>
        <p>
          <b>Testing is open-ended empirical exploration.</b> It must remain independent of the requirement specification or ticket sign-off. Testing evaluates what the software actually does: how data moves across the UI, network payloads, API endpoints, and database tables; how the system behaves under stress; and where product opportunities exist.
        </p>
      </CourseContent>

      <HeroTable
        heading="Scenario Forensics: Meeting the Acceptance Criteria While Breaking the Product"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={["Scenario Case", "Jira Acceptance Criteria", "The Checking Result", "The Software Reality & Product Breakdown"]}
        accessors={["scenario", "ac", "checking", "reality"]}
        rows={[
          {
            scenario: "Security Vulnerability",
            ac: "Allow user to update password from profile without re-entering existing password for faster UX.",
            checking: "PASS: User inputs new password, clicks submit, and password changes successfully.",
            reality: "CRITICAL RISK: Anyone accessing an unattended unlocked workstation can permanently take over the account without authentication.",
          },
          {
            scenario: "The Zombie / False 200 Pass",
            ac: "Display green confirmation banner when user clicks 'Save Profile'.",
            checking: "PASS: Banner displays with text 'Profile Updated Successfully'.",
            reality: "SILENT DATA CORRUPTION: The client dispatched a malformed JSON payload. The API returned a 500 error; the record was never saved.",
          },
          {
            scenario: "The Destructive Workflow",
            ac: "Require 4-step modal confirmation dialog before allowing an admin to delete an audit log row.",
            checking: "PASS: All four modal confirmation steps appear in sequence as specified.",
            reality: "UX COLLAPSE: An admin needing to prune 50 obsolete rows is forced through 200 modal clicks, making routine system maintenance unusable.",
          },
        ]}
      />

      <Callout variant="warning">
        <strong>The Testing Independence Rule:</strong> If your testing scope is bounded by the bullet points on a Jira ticket, you are not testing the product—you are auditing ticket paperwork. Testing must be independent of requirements to protect the integrity of the running software.
      </Callout>

      <PrsnUttar
        heading="Probing Checking vs. Testing"
        id="prsn-ac-fallacy"
        qaPairs={[
          {
            question: "If verifying Acceptance Criteria isn't testing, whose job is it to check Acceptance Criteria?",
            answer:
              "The developer who built the feature should confirm their own acceptance criteria before declaring code complete. Automated unit and integration checks can also verify those explicit conditions. The Product Owner in Test focuses on how the feature behaves in the live environment, exploring integration points, data persistence, and system boundaries.",
          },
          {
            question: "How do we report issues that violate product usability or security when the ticket explicitly asked for that behavior?",
            answer:
              "You document the finding not as a developer coding error, but as an architectural or product risk. A POT demonstrates the runtime consequence: 'The ticket AC was implemented, but in practice, it creates a critical security hole or corrupts database transactions'. This reframes the conversation around product value rather than ticket compliance.",
          },
        ]}
      />
    </>
  );
}

export default memo(AcceptanceCriteriaFallacy);