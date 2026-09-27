import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IntroData() {
  return (
    <>
      <Heading
        heading="Data in Issues"
        headingLevel="h1"
        id="data-in-issues-head"
      />

      <CourseContent
        imageSrc={`images/lms/issue/prereq/KTrans.png`}
        imageAlt="Knowledge Preservation"
        heading="🧠 Knowledge Preservation"
        headingLevel="h3"
        id="knowledge-preservation"
      >
        <p>
          Modern product work is full of rapid changes and constant
          context-switching. Expecting individuals to remember the exact setup,
          data, or conditions of an issue after weeks or months is unrealistic.
        </p>
        <p>
          By embedding test data in the ticket itself, you capture knowledge
          that would otherwise be lost. This not only helps the original
          reporter but also ensures seamless handoffs when someone else has to
          pick up the issue later.
        </p>
      </CourseContent>

      <CourseContent
        heading="📌 A Single Source of Truth"
        headingLevel="h3"
        id="single-source-of-truth"
      >
        <p>
          Test data in the ticket ties together{" "}
          <strong>evidence, reproduction steps, and validation</strong>. It
          reduces dependency on individuals, eliminates confusion, and creates
          consistency in how issues are tested and closed.
        </p>
        <p>
          In short:{" "}
          <strong>what’s captured once, helps everyone forever</strong>.
        </p>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/issue/prereq/T-Data.png`}
        imageAlt="Data in Issue Reporting"
        id="data-in-issues"
      >
        <p>
          Data makes an issue <strong>reproducible</strong>. Without it,
          developers and engineers waste time guessing, recreating, or setting
          up conditions that may not match the original problem.
        </p>
        <p>
          Supplying the right data ensures faster fixes and accurate validation.
          Data can be provided <strong>directly in the ticket</strong> or
          through references like{" "}
          <strong>queries, check cases, or wikis</strong>.
        </p>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/issue/prereq/SsVsText.png`}
        imageAlt="Screenshot vs Text Data"
        colorClass="drawback"
        heading="🖼️ Screenshots Are Not Enough"
        id="screenshots-vs-text"
      >
        <p>
          Screenshots are helpful for showing{" "}
          <strong>what happened visually</strong>, but they should never be the{" "}
          <strong>only</strong> source of test data. A screenshot is an image —
          it cannot be copied, searched, or pasted into tools. Relying on
          screenshots alone forces developers to guess or manually retype data,
          which introduces mistakes and not to mention the wasted time.
        </p>
        <p>
          Instead, always provide the <strong>actual test data as text</strong>{" "}
          right in the ticket. This ensures values like URLs, account IDs, or
          error codes can be copy-pasted directly, error-free. The screenshot
          stays as visual proof; the text is the reliable, usable source of
          truth.
        </p>
      </CourseContent>

      <HeroTable
        heading="Screenshot vs Text Data"
        id="screenshot-vs-text"
        colorClass="dont"
        headers={["Screenshot Only", "Screenshot + Text Data"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Developer has to read and retype a long URL from an image — prone to typos.",
            col2: "URL is provided as text; developer can copy-paste it directly.",
          },
          {
            col1: "Low-resolution image makes account ID or error code hard to read.",
            col2: "Exact ID or code is written in the ticket alongside the screenshot.",
          },
          {
            col1: "Time wasted in back-and-forth to confirm the correct value.",
            col2: "No confusion — text + screenshot together tell the full story.",
          },
        ]}
      />
      <PrsnUttar
        heading="Data in Issues"
        id="qa-intro-data"
        qaPairs={[
          {
            question: "Why embed test data directly in the ticket?",
            answer:
              "It makes the issue reproducible without guesswork or side chats. Anyone can pick it up later and verify the behavior with the exact same inputs.",
          },
          {
            question: "Are screenshots enough?",
            answer:
              "No. Screenshots prove what was seen, but text values are copyable and searchable. Use both: screenshot for context, text for precise inputs.",
          },
        ]}
      />
      <HeroTable
        heading="🚫 Common Anti-Patterns in Test Data Management"
        id="test-data-anti-patterns"
        colorClass="drawback"
        headers={["Bad Practice", "Why It Matters"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Stale or Unrealistic Data",
            col2: "Misses bugs or generates false signals.",
          },
          {
            col1: "Missing Textual Data",
            col2: "Forces guesswork, manual entry, and creates risk of typos.",
          },
          {
            col1: "Screenshots Only",
            col2: "Not machine-readable — error-prone and inefficient.",
          },
          {
            col1: "Non-standard Reports",
            col2: "Omit key fields, impeding prioritization and reproduction.",
          },
          {
            col1: "Multiple Reporting Channels",
            col2: "Scattered information causes confusion and duplication.",
          },
          {
            col1: "Lack of Data Versioning",
            col2: "Harms reproducibility and increases setup effort.",
          },
          {
            col1: "Bad or Malformed Data",
            col2: "Leads to misleading conclusions or missed defects.",
          },
          {
            col1: "Overzealous Data Masking",
            col2: "Blocks debugging paths and makes reproduction unreliable.",
          },
        ]}
      />

      <HeroTable
        heading="✅ Best Practices for Test Data in Issue Management"
        id="test-data-best-practices"
        colorClass="best-practices"
        headers={["Best Practice", "Why It Helps"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Use Realistic and Current Data",
            col2: "Reflects actual user scenarios and prevents false results.",
          },
          {
            col1: "Always Provide Textual Data",
            col2: "Copy-pasteable values reduce errors and save time.",
          },
          {
            col1: "Screenshots + Text Together",
            col2: "Visual proof plus exact data creates clarity and confidence.",
          },
          {
            col1: "Follow a Standardized Template",
            col2: "Ensures consistency, complete details, and easier triage.",
          },
          {
            col1: "Centralize Reporting",
            col2: "Keeps all defect info in one place, avoiding duplication.",
          },
          {
            col1: "Version and Automate Test Data",
            col2: "Improves reproducibility and reduces setup effort.",
          },
          {
            col1: "Validate and Clean Data",
            col2: "Prevents misleading results from malformed inputs.",
          },
          {
            col1: "Balance Privacy with Reproducibility",
            col2: "Protects sensitive info while keeping issues testable.",
          },
        ]}
      />
    </>
  );
}

export default memo(IntroData);
