import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IntroData() {
  return (
    <>
      <CourseContent
        heading="Data in Check Cases: Defining the Input"
        headingLevel="h1"
        id="data-in-check-cases-head"
      />

      <CourseContent
        imageSrc={`images/lms/issue/prereq/T-Data.png`}
        imageAlt="Knowledge Preservation"
        heading="🧠 Knowledge Preservation"
        headingLevel="h3"
        id="knowledge-preservation"
      >
        <p>
          As a POT™, you are documenting how a product functions. Functionality 
          is often data-dependent. Expecting a teammate or an automation script 
          to "guess" which inputs trigger a specific behavior is a failure of 
          documentation.
        </p>
        <p>
          By embedding precise test data in the Check Case, you preserve the 
          exact conditions required to manifest the <strong>Product Truth</strong>. 
          This ensures that anyone picking up the check months later—or an 
          AI/Automation tool—has the exact keys needed to unlock the functionality.
        </p>
      </CourseContent>

      <CourseContent
        heading="📌 The Anchor of Functional Truth"
        headingLevel="h3"
        id="single-source-of-truth"
      >
        <p>
          In a Check Case, data ties together <strong>State, Action, and Verification</strong>. 
          It removes the ambiguity of "it depends" and replaces it with 
          "Given [This Data], [This Outcome] occurs."
        </p>
        <p>
          In short: <strong>When the data is defined, the functionality is stable</strong>.
        </p>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/issue/prereq/SsVsText.png`}
        imageAlt="Data in Functional Documentation"
        id="data-in-checks"
      >
        <p>
          Data makes a check <strong>executable</strong>. Without it, a Check 
          Case is just a vague suggestion. Providing specific inputs allows 
          engineers to build automated locators and assertions that are 
          deterministic and reliable.
        </p>
        <p>
          Functional data can be provided <strong>inline within steps</strong> 
          or as a dedicated <strong>Data Section</strong> that supports 
          data-driven execution cycles.
        </p>
      </CourseContent>

      

      <CourseContent
        imageSrc={`images/lms/check-case/prereq/SsVsText.png`}
        imageAlt="Screenshot vs Text Data"
        colorClass="course-color"
        heading="🖼️ Screenshots Are Reference, Not Data"
        id="screenshots-vs-text"
      >
        <p>
          Screenshots in a Check Case show <strong>what the UI should look like</strong> (the Target State), 
          but they are useless for execution. You cannot copy a URL, an Account ID, 
          or a JSON payload from an image.
        </p>
        <p>
          Relying on screenshots forces the executor to manually retype data, 
          introducing human error and "flaky" results. To document 
          <strong>Product Truth</strong>, you must provide the actual values as 
          <strong>selectable text</strong>. The screenshot is the visual aid; 
          the text is the usable data.
        </p>
      </CourseContent>

      <HeroTable
        heading="Screenshot vs Text Data in Documentation"
        id="screenshot-vs-text"
        colorClass="dont"
        headers={["Screenshot Only", "Screenshot + Text Data"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Executor must retype a 32-character GUID from an image—high risk of failure.",
            col2: "GUID is provided as text; can be copy-pasted into the UI or Database.",
          },
          {
            col1: "The 'Target UI' screenshot hides hidden attributes or metadata.",
            col2: "Exact values, including hidden IDs or API keys, are listed as text.",
          },
          {
            col1: "Automation engineers cannot scrape data from your screenshot.",
            col2: "Text data becomes the direct input for automation scripts.",
          },
        ]}
      />

      <PrsnUttar
        heading="Data in Check Cases"
        id="qa-intro-data"
        qaPairs={[
          {
            question: "Why should data be defined in a Check Case?",
            answer:
              "It removes subjectivity. It ensures that the 'Product Truth' is verified using the exact same parameters every time, making results comparable and reliable.",
          },
          {
            question: "Can I just use 'Any Valid Data' in my steps?",
            answer:
              "No. As a POT™, your goal is to be precise. 'Any' leads to inconsistent results. Define specific examples (e.g., UserRole=Admin, ZipCode=90210) to anchor the functionality.",
          },
        ]}
      />

      <HeroTable
        heading="🚫 Common Anti-Patterns in Check Case Data"
        id="test-data-anti-patterns"
        colorClass="drawback"
        headers={["Bad Practice", "Why It Matters"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Vague Placeholders",
            col2: "Using 'Enter any name' leads to different paths (e.g., short vs. long names).",
          },
          {
            col1: "Data Hard-coded in Screenshots",
            col2: "Non-selectable and non-searchable; useless for automation.",
          },
          {
            col1: "Stale Environment Data",
            col2: "Referencing IDs that no longer exist in the DB causes false failures.",
          },
          {
            col1: "Missing Role Context",
            col2: "Fails to account for how data visibility changes across RBAC roles.",
          },
          {
            col1: "Bloated Data Sets",
            col2: "Including 50 fields when only 2 trigger the behavior masks the logic.",
          },
          {
            col1: "PII in Check Cases",
            col2: "Using real customer data in documentation creates security risks.",
          },
        ]}
      />

      <HeroTable
        heading="✅ Best Practices for Check Case Data Management"
        id="test-data-best-practices"
        colorClass="course-color"
        headers={["Best Practice", "Why It Helps"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Use Representative Data",
            col2: "Use values that trigger specific functional paths (e.g., 'Discount_Applied').",
          },
          {
            col1: "Provide Copyable Strings",
            col2: "Ensures exactness for manual testers and automation scripts.",
          },
          {
            col1: "Link to SQL Setup",
            col2: "Provides the queries needed to generate the 'Product Truth' state.",
          },
          {
            col1: "Separate Data from Steps",
            col2: "Allows you to reuse the logic for different execution cycles.",
          },
          {
            col1: "Use Mock/Synthetic Data",
            col2: "Protects privacy while ensuring the data remains stable and predictable.",
          },
          {
            col1: "Define Edge Case Data",
            col2: "Explicitly document the 'Empty State' or 'Max Character' data values.",
          },
        ]}
      />
    </>
  );
}

export default memo(IntroData);