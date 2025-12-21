import PrintButton from "@components/LMS/PrintButton";
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function SampleCourse() {
  return (
    <>
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/qc/Manufacturing_QC.png`}
        imageAlt="Manufacturing Quality Control"
        colorClass="lite-blue-r"
        heading="Quality Control (QC) in Manufacturing"
        headingLevel="h1"
        id="manufacturing-qc"
      >
        <p>Something</p>

        <Callout type="note" title="Note" compact>
          Note
        </Callout>

        <Callout type="tip" title="Pro Tip" compact>
          Pro Tip
        </Callout>

        <Callout type="info" title="Information" compact>
          Information
        </Callout>

        <Callout type="warning" title="Warning" compact>
          Warning
        </Callout>

        <Callout type="danger" title="Danger" compact>
          Danger
        </Callout>
      </CourseContent>

      <HeroTable
        heading="3️⃣ Steps to Reproduce"
        id="core-steps"
        colorClass="lite-blue-r"
        headers={["Do", "Don’t"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1:
              "1) Go to <code>https://app.example.com</code> and sign in as <em>role</em> <strong>Standard User</strong><br/>" +
              "2) Open <em>page</em> <strong>Cart</strong> → click <em>button</em> <strong>Add to Cart</strong><br/>" +
              "3) Change <em>field</em> <strong>Quantity</strong> to <code>2</code> <span style='font-weight:600'>&nbsp;=&gt;&nbsp;</span> <em>field</em> <strong>Quantity</strong> shows <code>2</code>",
            col2: "“Click around until the error appears.” • “Do the usual flow.” • Combine multiple actions in one step • Use generic labels like “button” with no name",
          },
          {
            col1: "Use exact UI labels (<em>button</em> <strong>Save</strong>, <em>link</em> <strong>Continue</strong>, <em>field</em> <strong>Email</strong>) and keep naming consistent.",
            col2: "Skip data/environment. Omit expected checks. Change labels mid-flow.",
          },
        ]}
      />

      <PrsnUttar
              heading="Attaching Files and Logs to Issues"
              id="qa-exported-data"
              qaPairs={[
                {
                  question:
                    "Why is exported data stronger evidence than a screenshot?",
                  answer:
                    "Screenshots show what the user sees, but exports reveal what the system actually stores or calculates. Exports remove ambiguity and confirm whether data mismatches are real, not just visual glitches.",
                },
                {
                  question: "Why include timestamps and environment info?",
                  answer:
                    "Timestamps align attachments with backend logs, while environment details (build, role, dataset) ensure reproducibility. Without these, your evidence may be dismissed as incomplete.",
                },
              ]}
            />

      <HeroColumn
        colorClass="blue"
        heading="Manufacturing R&amp;D Life Cycle vs Software Development Life Cycle"
        qa={
          <>
            <b>Manufacturing R&amp;D Life Cycle:</b>
            In traditional manufacturing, the{" "}
            <strong>Research &amp; Development phase</strong> is fully completed
            before production begins.
            <ul>
              <li>
                <strong>Extensive Prototyping:</strong> Physical prototypes are
                built, tested, and refined until they meet performance, safety,
                and regulatory requirements.
              </li>
            </ul>
          </>
        }
        pot={
          <>
            <b>Software Development Life Cycle:</b>
            In software, development and refinement happen continuously,
            <ul>
              <li>
                <strong>Overlapping Phases:</strong> Requirements gathering,
                design, coding, and testing often occur in parallel — especially
                in Agile and Scrum.
              </li>
            </ul>
          </>
        }
      />
      <PrintButton
        target="#cheat-elements-core"
        label="🖨 Print Core Elements"
      />
    </>
  );
}

export default memo(SampleCourse);
