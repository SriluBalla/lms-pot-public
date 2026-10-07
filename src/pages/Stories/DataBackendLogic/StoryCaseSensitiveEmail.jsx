import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryCaseSensitiveEmail() {
  return (
    <article className="story-module" id="story-case-sensitive-email">
      <Heading
        heading="NovaPortal : Identity Directory : Binary Collation Lockout from Mobile Capitalization"
        headingLevel="h2"
        id="case-sensitive-email-heading"
      />

      <CourseContent
        imageSrc="images/story/CaseSensitiveLogin.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Mobile keyboard autocapitalizing first character of email leading to login rejection"
      >
        <p>
          A healthcare portal allowed patients to create accounts and review lab results. 
          The acceptance criteria specified that patients sign up and authenticate using their email address and password.
        </p>
        <p>
          The feature was tested on desktop Chrome during sprint development. The tester registered using 
          <code>john.doe@example.com</code> and signed in using <code>john.doe@example.com</code>. 
          The authentication token generated cleanly, the dashboard loaded, and the Jira ticket was marked PASS.
        </p>
        <p>
          In production, thousands of users registered using mobile phone browsers. Mobile virtual keyboards 
          automatically capitalize the first character of input text by default unless explicitly disabled with 
          <code>autocapitalize="off"</code>. As a result, mobile users registered as <code>John.doe@example.com</code>. 
          The registration service saved the raw, un-normalized string straight to the database.
        </p>
        <p>
          Days later, users returned to access lab results from a desktop computer, typing <code>john.doe@example.com</code>. 
          The authentication microservice executed an exact binary lookup against a PostgreSQL database column configured 
          with a case-sensitive collation: <code>SELECT * FROM users WHERE email = $1</code>. 
          Because capital <code>J</code> does not match lowercase <code>j</code>, the database returned zero records, 
          locking valid patients out of their healthcare records with a confusing "Invalid credentials" error.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Omitting string canonicalization (lowercasing) at service intake boundaries, 
          combined with a database table column using binary case-sensitive collation for unique identity lookups.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing identity features exclusively with lowercase strings on desktop 
          browsers rather than auditing mobile virtual keyboard autocapitalize behaviors and database collation rules.
        </p>
      </Callout>

      <Columns
        heading="The Forensic Divergence"
        headingLevel="h3"
        columns={[
          {
            title: "QA Checking",
            colorClass: "red-c",
            itemsAs: "ul",
            items: [
              <><strong>Desktop Consistency Bias:</strong> Typed matching lowercase strings in both registration and login forms.</>,
              <><strong>DOM Inspection:</strong> Verified that the email input rejected invalid email formats (missing <code>@</code>), assuming data hygiene was satisfied.</>,
              <><strong>Collation Blindness:</strong> Never inspected the database schema collation settings or probed mixed-case string queries.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Explores authentication across cross-device workflows: mobile registration followed by desktop login.</>,
              <><strong>Data Normalization Audit:</strong> Intentionally registers accounts with erratic capitalization (<code>JoHn.DoE@ExAmPlE.cOm</code>) to audit normalization layers.</>,
              <><strong>The Release Demo:</strong> Demonstrates mixed-case logins on live test environments, proving identity boundaries canonicalize strings before database insertion.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-case-sensitive-email"
        heading="The Collation Pitfall"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Isn't email case-insensitivity an established internet standard?",
            answer:
              "In everyday human practice, yes; no major mail provider treats `User@` and `user@` differently. But RFC 5321 technically states that the mailbox part (before the `@`) can be case-sensitive. Because of this historical quirk, database collation defaults like `UTF8` in PostgreSQL treat `User` and `user` as two completely distinct binary records unless explicitly normalized or converted using a case-insensitive collation (like `citext`).",
          },
          {
            question: "What is the POT rule for handling identity fields?",
            answer:
              "Identity strings must be normalized at the door. The system must trim surrounding whitespace, convert all characters to lowercase before validation, and enforce case-insensitive uniqueness constraints at the database level so discrepancies never reach persistence.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryCaseSensitiveEmail);