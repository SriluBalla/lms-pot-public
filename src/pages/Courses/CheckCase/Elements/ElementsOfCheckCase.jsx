import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ElementsOfCheckCase() {
  return (
    <>
      <HeroColumn
        heading="Check Case Elements"
        columns={[
          {
            colorClass: "blue-c",
            title: "Core Elements (Required)",
            itemsAs: "ul",
            marker: "check",
            items: [
              <>
                {" "}
                <strong>Name</strong> – The "Address" of the check..{" "}
              </>,
              <>
                {" "}
                <strong>Action Steps</strong> – Precise, numbered movements.{" "}
              </>,
              <>
                {" "}
                <strong>Actual Result</strong> – The expected criteria/contract.{" "}
              </>,
            ],
          },
          {

            colorClass: "purple-c",
            title: "Supporting Elements (Optional but Valuable)",
            itemsAs: "ul",
            marker: "dash",
            items: [
               <>
                {" "}
                <strong>Data</strong> –  Inputs (URLs, Users, IDs,).{" "}
              </>,
               <>
                {" "}
                <strong>Wikis</strong> – Capturing Workflows, data, set up details{" "}
              </>,
              <>
                {" "}
                <strong>Screenshots / UI References</strong> – Visual reference.{" "}
              </>,
              <>
                {" "}
                <strong>Setup / SQL SetUP / Preset Data</strong> – Specific state setup.{" "}
              </>,
             
              
            ],
          },
        ]}
      />

      <CourseContent
        heading="Minimum Required Elements"
        id="why-elements-are-needed"
      >
        <p>
          An check case report is only meaningful when it includes the minimum
          required elements:{" "}
        </p>
        <ul>
          <li>
            A concise <strong>Name</strong> to identify it{" "}
          </li>
          <li>
            <strong>Action Steps</strong> that are numbered and repeatable{" "}
          </li>
          <li>
            <strong>Expected Result</strong> to define what should happen
          </li>
        </ul>
        <Callout type="warning" compact>
          Without a clear identifier, human centric steps, and exact expected result, the executor or reader of the check case cannot effectively identify the application.
        </Callout>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/checkcase/elements/CCPurpose.png`}
        imageAlt="Purpose of a Check Case"
        imagePosition="right"
        heading="Purpose of a Check Case"
        id="check-case-purpose"
      >
        <section id="check-case-purpose">
          <ul className="bullet-no">
            <li>
              <strong>Define the Standard:</strong> Establish a crystal-clear, 
              repeatable path for how a feature is intended to function, 
              removing ambiguity for the entire team.
            </li>
            <li>
              <strong>Ensure Coverage:</strong> Map behaviors to specific 
              modules and requirements to ensure no functional "blind spots" 
              exist in the application.
            </li>
            <li>
              <strong>Document the Intent:</strong> Serve as the functional 
              "Source of Truth" by providing the logic, UI expectations, 
              and data states that define the feature's design.
            </li>
            <li>
              <strong>Enable Consistency:</strong> Ensure the application 
              is measured against the same rigorous yardstick every time, 
              making results reliable regardless of who performs the check.
            </li>
            <li>
              <strong>Guard Against Regressions:</strong> Build a living 
              library of institutional knowledge that protects existing 
              functionality during future updates and refactors.
            </li>
          </ul>
        </section>
      </CourseContent>

    </>
  );
}

export default memo(ElementsOfCheckCase);
