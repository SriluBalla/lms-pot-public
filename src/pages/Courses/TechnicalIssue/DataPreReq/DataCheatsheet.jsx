import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function DataCheatsheet() {
  return (
    <>
      <hr />

      <PrintButton
        target="#cheat-final-checklist"
        label="🖨 Print Data and Prerequisites Checklist"
      />

      <article className="pcs-content" id="cheat-final-checklist">
        <CourseContent
          heading="📑 Data & Preconditions Cheat Sheet"
          id="data-prereq-cheatsheet"
        >
          <p>
            Data and prerequisites are the{" "}
            <strong>foundation of reproducible testing</strong>. Without them,
            even the clearest steps fail. This cheat sheet captures the key{" "}
            <em>do’s, don’ts, and best practices</em> for managing test data and
            preconditions in issue reports and check cases.
          </p>
        </CourseContent>

        <HeroTable
          heading="✅ Test Data: Do’s & Don’ts"
          id="cheatsheet-testdata"
          colorClass="dont"
          headers={["Do", "Don’t"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Provide copy-pasteable text values (URLs, IDs, payloads).",
              col2: "Don’t rely on screenshots alone for data.",
            },
            {
              col1: "Keep test data realistic and current.",
              col2: "Don’t use stale, irrelevant, or fabricated values.",
            },
            {
              col1: "Document data setup in a wiki if reusable.",
              col2: "Don’t scatter setup notes across chat or email.",
            },
            {
              col1: "Include both screenshot (visual proof) + text (accurate source).",
              col2: "Don’t assume a screenshot is enough.",
            },
          ]}
        />

        <HeroTable
          heading="⚙️ Preconditions: Do’s & Don’ts"
          id="cheatsheet-prereq"
          colorClass="dont"
          headers={["Do", "Don’t"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Reference documented prerequisites in a wiki.",
              col2: "Don’t assume testers know the setup.",
            },
            {
              col1: "Set up complex states yourself (e.g., staged user accounts).",
              col2: "Don’t use vague terms like 'valid account'.",
            },
            {
              col1: "Maintain reusable setups in a central wiki.",
              col2: "Don’t scatter preconditions in random notes.",
            },
            {
              col1: "Validate prerequisites across QA and Stage before execution.",
              col2: "Don’t skip environment-specific checks.",
            },
          ]}
        />

        <Callout type="tip" title="📌 One Place for Everything" compact>
          The golden rule:{" "}
          <strong>Keep test data and prerequisites in one place</strong>. A
          well-documented ticket (or linked wiki) saves developers, testers, and
          product teams hours of guesswork. What you capture once can help{" "}
          <em>everyone forever</em>.
        </Callout>
        <PrsnUttar
          heading="Quick Reference: Data & Prerequisites"
          headingLevel="h2"
          id="cheatsheet-qacontent"
          qaPairs={[
            {
              question: "Why is test data critical for issue reports?",
              answer:
                "Test data ensures issues are reproducible. Without it, developers waste time guessing or recreating setups that may not match the original scenario.",
            },
            {
              question: "What role do prerequisites play?",
              answer:
                "Prerequisites define the required setup before a test can run. They determine whether the scenario is valid and help ensure consistent results across environments.",
            },
            {
              question: "What’s the best way to manage reusable setups?",
              answer:
                "Centralize them in a wiki or shared documentation. This prevents duplication, keeps setups current, and accelerates onboarding or re-testing.",
            },
            {
              question: "How do screenshots and text work together?",
              answer:
                "Screenshots provide visual proof, while text offers copy-pasteable accuracy. Combining both creates clarity and eliminates errors caused by manual retyping.",
            },
            {
              question: "What’s the golden rule for data and prerequisites?",
              answer:
                "Keep them in one place — either within the ticket or a linked wiki. A single, well-documented source saves time, avoids confusion, and supports long-term knowledge preservation.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(DataCheatsheet);
