import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function DataInIssue() {
  return (
    <>
      <hr />
      <CourseContent
        imageSrc={`images/lms/issue/prereq/Bad-Tdata.png`}
        imageAlt="Test Data in Tickets"
        headingLevel="h1"
        heading="📊 Data in Issue Tickets"
        id="test-data-in-tickets"
      >
        <p>
          Providing <strong>test data</strong> or references to its source
          directly inside the issue ticket is one of the most effective ways to
          ensure clarity, speed, and consistency across the entire product
          lifecycle. A ticket with embedded data becomes a{" "}
          <strong>single source of truth</strong> for everyone who touches it.
        </p>
        <p>
          Without embedded test data, product teams and developers often rely on
          follow-up questions, assumptions, or memory of past steps. Over time,
          these details are forgotten or lost, making it harder to reproduce the
          issue and validate fixes.
        </p>
      </CourseContent>

      <HeroTable
        heading="Why Embedding Test Data Matters"
        id="embedding-test-data"
        colorClass="best-practices"
        headers={["Role", "Benefit"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Product Team",
            col2: "Sees immediate context of impact; understands scope and priority of the issue.",
          },
          {
            col1: "Developer",
            col2: "Has all data, logs, and payloads in one place; avoids wasted time chasing clarification.",
          },
          {
            col1: "Reporter",
            col2: "Doesn’t need to rely on memory months later; everything is documented for re-test.",
          },
          {
            col1: "New Tester",
            col2: "Can quickly re-test without handholding; enables independent verification and saves time.",
          },
        ]}
      />

      <HeroTable
        heading="Ways to Provide Data in an Issue"
        id="data-provision"
        colorClass="course-color"
        headers={["Method", "When to Use", "How to Collect", "Examples"]}
        accessors={["method", "when", "collect", "examples"]}
        rows={[
          {
            method: "String / Inline Data",
            when: "Simple test values or small inputs",
            collect: "Paste directly in the ticket",
            examples: "Username = test_user; Password = P@ssw0rd123",
          },
          {
            method: "SQL Query",
            when: "To fetch or validate backend state",
            collect: "Provide read-only SELECT query or output snippet",
            examples: "SELECT * FROM users WHERE email='test@example.com';",
          },
          {
            method: "Check Cases",
            when: "When data is tied to a reproducible scenario",
            collect: "Reference or link to the Check Case in your repo/system",
            examples: "Check Case #142: Cart with 3 items and expired coupon",
          },
          {
            method: "Wikis / Shared Docs",
            when: "For large, reusable data sets across teams",
            collect:
              "Maintain wiki pages with curated test datasets and keep them updated",
            examples: "Wiki: Test Credit Cards; Wiki: Sample Users by Role",
          },
        ]}
      />

      <Callout
        type="tip"
        title="Best Practices for Providing Data"
        listItems={[
          "Always provide ready-to-use data so devs can test immediately.",
          "Maintain wikis with curated datasets for consistency across team members.",
          "For queries, include expected result snippets to guide verification.",
          "Keep sensitive data anonymized (never use real customer PII).",
        ]}
      />

      <CourseContent
        colorClass="drawback"
        heading="🚫 What is Not Test Data"
        id="data-not-test-data"
      >
        <p>
          Placeholders like <strong>“valid account”</strong>,{" "}
          <strong>“invalid credentials”</strong>, or{" "}
          <strong>“system admin”</strong> are{" "}
          <strong>not real test data</strong>. These are categories of data, not
          actual, usable values. They don’t allow someone else to reproduce the
          issue without extra work.
        </p>
        <p>
          A single screenshot or video with the needed data to reproduce the
          issue is also not the proper way to provide test data to reproduce the
          issue.{" "}
        </p>

        <p>
          <strong>Why it’s a problem:</strong>
        </p>
        <ul>
          <li>
            <strong>Ambiguous:</strong> “Valid account” could mean a basic user,
            a premium user, or a new account — each may behave differently.
          </li>
          <li>
            <strong>Not easy to reproduce:</strong> Without data on hand, the
            developer has to stop and generate or guess the dataset.
          </li>
          <li>
            <strong>Causes delays:</strong> Leads to back-and-forth questions
            like “Which account should I use?” or “What exactly is invalid
            here?”
          </li>
        </ul>

        <Callout type="note" title="Rule of Thumb" compact>
          <p>
            If someone else has to ask or set up their own data to reproduce
            your steps, the data has not been provided properly.{" "}
          </p>
        </Callout>
      </CourseContent>

      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/prereq/Data-InSteps.png`}
        imageAlt="Test data listed in action steps"
        heading="🧪 Test Data in Action Steps"
        id="data-in-action-steps"
      >
        <p>
          The most effective way to provide data is{" "}
          <strong>directly inside the action steps</strong> of an issue report
          or check case. You can also place data in a{" "}
          <strong>dedicated section or table within the same ticket</strong>, or
          link to a wiki when it’s large. The key is proximity and
          copy-paste-ability.
        </p>

        <p>This approach works best when:</p>
        <ul>
          <li>
            The test data is <strong>simple and self-contained</strong> (e.g., a
            username, coupon code, or product ID).
          </li>
          <li>
            The data is <strong>specific to the steps being tested</strong> and
            doesn’t need to be reused across multiple scenarios.
          </li>
          <li>
            You want the issue to be <strong>immediately reproducible</strong>{" "}
            by anyone reading it — no extra lookup required.
          </li>
        </ul>

        <p>Why this helps:</p>
        <ul>
          <li>
            Developers and testers can <strong>copy and paste values</strong>{" "}
            directly into the system, saving time.
          </li>
          <li>
            It reduces confusion over <strong>which dataset</strong> to use,
            since the data is tied to the step.
          </li>
          <li>
            It keeps the issue report <strong>self-sufficient</strong> —
            everything needed is in one place.
          </li>
        </ul>
      </CourseContent>

      <HeroTable
        heading="Test Data Listed in Action Steps"
        id="data-action-steps"
        colorClass="examples"
        headers={["Step", "Action", "Test Data"]}
        accessors={["step", "action", "data"]}
        rows={[
          {
            step: "1",
            action: "Login with test credentials",
            data: "Username: test_user01 | Password: P@ssw0rd123",
          },
          {
            step: "2",
            action: "Add an item to cart",
            data: "Product ID: SKU-12345",
          },
          {
            step: "3",
            action: "Apply coupon code",
            data: "Coupon: EXPIRED2023",
          },
          {
            step: "4",
            action: "Proceed to checkout",
            data: "Expect error: 'Coupon is invalid or expired'",
          },
        ]}
      />

      <HeroTable
        heading="Example: Profile Update with Inline Test Data"
        id="data-profile-update"
        colorClass="examples"
        headers={["Step", "Action", "Test Data"]}
        accessors={["step", "action", "data"]}
        rows={[
          {
            step: "1",
            action: "Navigate to Profile Page",
            data: "User: demo_account02",
          },
          {
            step: "2",
            action: "Update phone number",
            data: "New phone: 555-999-8888",
          },
          {
            step: "3",
            action: "Save changes",
            data: "Expected: Profile shows updated number",
          },
          {
            step: "4",
            action: "Check persistence",
            data: "DB query: SELECT phone FROM users WHERE id=456 → should return 555-999-8888",
          },
        ]}
      />

      <Callout
        type="tip"
        title="Best Practices for Test Data in Steps"
        listItems={[
          "Embed test values directly in the steps for clarity.",
          "Link action steps to Check Cases where test data is standardized.",
          "Use both UI and DB/API checks to confirm persistence.",
          "Avoid hardcoding real customer data; use anonymized or seeded test sets.",
        ]}
      />

      <PrsnUttar
        heading="Attaching Files and Logs to Issues"
        id="qa-intro-data"
        qaPairs={[
          {
            question: "What counts as real test data versus placeholders?",
            answer:
              "Concrete values (accounts, IDs, URLs, payloads) tied to the environment/build/role. Phrases like “valid account” or “invalid password” are not actionable.",
          },
          {
            question: "Where should larger datasets live?",
            answer:
              "Keep the ticket lightweight and link to curated wikis or Check Cases. Inline the minimum values needed for immediate reproduction.",
          },
          {
            question: "How do I keep sensitive information safe?",
            answer:
              "Anonymize or seed data, redact PII/tokens, and never paste secrets. Use read-only outputs and restrict links to approved locations.",
          },
          {
            question: "How do I make data verifiable for engineers?",
            answer:
              "Include timestamps (with timezone), environment/build info, and expected-result snippets (e.g., SQL/JSON) so logs and DB state can be correlated.",
          },

          {
            question: "How do we keep shared data from going stale?",
            answer:
              "Tag by environment, date-stamp updates, include setup/cleanup instructions, and cross-link any Check Cases that depend on the dataset.",
          },
        ]}
      />
    </>
  );
}

export default memo(DataInIssue);
