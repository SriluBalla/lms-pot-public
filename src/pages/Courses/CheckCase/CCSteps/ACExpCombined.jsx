import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ACExpCombined() {
  return (
    <>
      <CourseContent
        heading="🚫 Avoiding the 'Intent' Trap"
        id="bad-check-steps"
      >
        <section>
          <p>
            Traditional test steps often focus on <strong>Intent</strong> (what I want to do)
            rather than <strong>Execution</strong> (how the product actually moves).
            Vague steps lead to "flaky" manual execution and automated failures.
          </p>
          <HeroTable
            heading="Examples of Poor vs. Integrated Steps"
            id="bad-vs-good-comparison"
            headers={["Poor Step (Intent)", "POT™ Integrated Step (The Truth)"]}
            accessors={["bad", "good"]}
            rows={[
              {
                bad: "Check if the login works.",
                good: <>Click <em>button</em> <strong>Login</strong> =&gt; Lands on <em>URL Path</em> = /product-onfo; <em>Heading</em> = 'Product Info'.",</>
              },
              {
                bad: "Test the search bar.",
                good: <>Type in <em>field</em> <strong>Search</strong> = 'Invoice' =&gt; Result list contains 5 records.</>,
              },
              {
                bad: "Verify the icon rendering.",
                good: <>Navigate to Dashboard =&gt; Icon 'Alert' displays in RED (HEX: #FF0000).</>,
              },
              {
                bad: "Make sure the user can save.",
                good: <>Click <em>button</em> <strong>Save</strong> =&gt; <em>Confirmation banner</em> <strong>'Success'</strong> appears; <em>DB record</em> updated.</>,
              },
            ]}
          />
        </section>
      </CourseContent>
      <CourseContent
        heading="✅ The Blueprint: Action & Result Mapping"
        id="recommended-check-steps"
      >
        <p>
          This is the <strong>Standard Execution Grid</strong>. Using a "Type First"
          nomenclature, we define exactly what the user does and exactly what
          the product must reveal in response.
        </p>

        <HeroTable
          heading="Recommended Action & Result Matrix"
          id="action-result-matrix"
          colorClass="course-color"
          headers={["#", "Action (User Movement)", "Expected Result (Product Truth)"]}
          accessors={["step", "action", "result"]}
          rows={[
            {
              step: "1",
              action: <>Type in <em>input field</em> <strong>First Name</strong> = 'Srilu'</>,
              result: <>In <em>field</em> <strong>First Name</strong> Text <strong>Srilu</strong> </>,
            },
            {
              step: "2",
              action: <>1. Select from <em>ddl</em> <strong>Billing Cycle</strong> = <em>option</em> <strong>Monthly</strong>
                <br />
                2. Click <em>button</em> <strong>Update</strong></>,
              result: <>Total Price' updates to $29.99.</>,
            },
            {
              step: "3",
              action: <>Toggle checkbox <em>Enable MFA</em> to 'Checked'</>,
              result: <>Switch UI turns Green; <em>field</em> <strong>Secret Key</strong> becomes visible.</>,
            },
            {
              step: "4",
              action: <>Click <em>button</em> <strong>Save</strong></>,
              result: <><em>Confirmation banner</em> <strong>Settings Updated</strong> displays for 3sec or per default setting.</>,
            },
            {
              step: "5",
              action: <>Execute SQL Query and Look at <em>column</em> <strong>user_status</strong></>,
              result: <>The Database record  shows <em>column</em> <strong>user_status</strong> = 1 (Active).</>,
            },
            {
              step: "6",
              action: <>Click <em>link</em> <strong>View Details</strong> for the top record</>,
              result: <>Sidebar expands; Document title = <strong>Record Detail </strong>.</>,
            },
            {
              step: "7",
              action: <>Click <em>button</em> <strong>Slide range slider Threshold</strong> to 80%</>,
              result: <>Indicator <em>label</em> reads <strong>80%</strong>; Chart UI updates color.</>,
            },
            {
              step: "8",
              action: <>Click <em>button</em> <strong>Confirm Purchase</strong></>,
              result: <>API returns <strong>201</strong> Created; Redirects to <em>URL Path</em> = <strong>/receipt-portal</strong>.</>,
            },
            {
              step: "9",
              action: <>Type field <em>Promo Code</em> = 'SAVE20' & Click button <strong>Apply</strong></>,
              result: <><em>success snak bar</em> <strong>20% Discount Applied</strong> displays; Total reduces by 20%.</>,
            },
            {
              step: "10",
              action: <>Click <em>button</em> <strong>Logout</strong></>,
              result: <><em>LocalStorage tokens</em> cleared; Redirects to /login.</>,
            },
          ]}
        />

        <Callout type="tip" title="The 'Type First' Logic" compact>
          Always lead with the element type (<strong>button</strong>, <strong>field</strong>, <strong>ddl</strong>).
          This prepares the executor for the shape and nature of the interaction before they read the label.
        </Callout>
      </CourseContent>

      <CourseContent
        colorClass="course-color"
        heading="🔑 Conclusion"
        id="integrated-steps-conclusion"
      >
        <p>
          Integrated Action Steps are the <strong>blueprint for product mastery</strong>.
          By defining exactly how the user moves and exactly how the system
          responds, you remove all ambiguity, eliminate tribal knowledge, and
          establish the <strong>Product Truth</strong> as the enduring standard.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Action Steps & Expected Results Master FAQ"
        id="qa-master-action-results"
        qaPairs={[
          {
            question: "What is the difference between Navigation and Action steps?",
            answer:
              "Navigation steps are skimmable 'setup noise' (bulleted breadcrumbs) used to reach the test point. Action steps are the 'atomic heart' of the test (numbered interactions) where the actual product logic and 360° Truth are validated."
          },
          {
            question: "Why should I strictly avoid 'If/Else' logic in my steps?",
            answer:
              "Steps must be deterministic. Branching logic makes a check difficult to automate and follow. As a functional contract, the path must be linear; if a feature has multiple outcomes, create separate Check Cases for each path."
          },
          {
            question: "How do well-written steps eliminate the 'Intent Trap'?",
            answer:
              "Traditional steps focus on what you *hope* to do (e.g., 'Test the search'). POT™ steps focus on the exact movement (e.g., 'Type in field Search = Invoice') and the immediate system response, removing all ambiguity and tribal knowledge."
          },
          {
            question: "Should I include 'Wait' steps for loading spinners?",
            answer:
              "Never use generic 'Wait 5 seconds' steps. Instead, describe the observable state change: 'Wait until loading spinner disappears' or 'Wait until button Save is enabled.' This provides a clear, measurable condition for both humans and automation."
          },
          {
            question: "How do I handle frequent UI label changes in my documentation?",
            answer:
              "As a POT™, you are the guardian of the 'Source of Truth.' When labels change, the Check Case must be updated immediately. This ensures the documentation remains an immortal record that anyone can follow, regardless of how long they’ve been on the team."
          },
          {
            question: "Why lead with 'Type-First' nomenclature (e.g., 'button Save')?",
            answer:
              "Leading with the element type identifies the 'What' before the 'Label.' This acts as a direct blueprint for Automation Engineers, allowing them to identify locators and Page Objects significantly faster."
          },
          {
            question: "Why include SQL and API checks in the Expected Results?",
            answer:
              "The 'Product Truth' isn't just skin-deep. A UI might show success while the Database fails to update. Verifying the API status and DB records ensures the feature is stable across the entire integration stack."
          },
          {
            question: "Does this level of detail actually help Automation Engineers?",
            answer:
              "Absolutely. A professional Check Case serves as a functional blueprint. By providing precise labels, atomic actions, and clear assertion logic, an engineer can script the test in Playwright or Selenium without asking a single clarifying question."
          }
        ]}
      />
    </>
  );
}

export default memo(ACExpCombined);