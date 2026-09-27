import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";

function ProductIntro() {
  return (
    <>
      <CourseContent
        imageSrc={`images/lms/checkcase/productlife/SPLC.png`}
        imageAlt="Software Product Life Cycle"
        id="product-lifecycle-intro"
      >
        <p>
          The Product Life Cycle (PLC) defines the stages a product moves through from its initial conception to its eventual withdrawal from the market. Understanding these stages is essential for a Product Owner in Test (POT) to align testing strategies with business objectives.
        </p>

        <p>
          Rather than viewing testing as a phase that occurs only after code is written, a POT integrates into the ecosystem at any point on the curve. The focus is on "reducing ambiguity" and "optimizing the feedback loop" based on the product's current maturity.
        </p>

        <Callout type="info" title="The POT Perspective" compact>
          The role of a Product Owner in Test is to serve as a quality consultant. The objective is to leverage existing artifacts and people to protect the product's value, regardless of the entry point.
        </Callout>
      </CourseContent>

      <HeroColumn
        heading="The POT Strategic Shift"
        colorClass="lite-blue"
        notes="A Product Owner in Test (POT) does not wait for a 'Ready for Test' status. The scope is to proactively map the product's health and logic, regardless of the current development phase.
        A POT ocuses on the PRODUCT, not just the project process. They use deep software expertise to ensure the 'Golden Path' logic is secured against future conflicts."
        columns={[
          {
            title: "Traditional QA Entry:",
            colorClass: "red-c",
            content: (
              <>
                <ul>
                  <li>Waits for requirements to be finalized before reviewing.</li>
                  <li>Focuses on verifying code against specific Jira tickets.</li>
                  <li>Measures success by the number of bugs found or test cases executed.</li>
                  <li>Operates primarily within the 'Testing' phase of the SDLC.</li>
                </ul>
              </>
            ),
          },
          {
            title: "POiT Entry (Any Stage):",
            colorClass: "green-c",
            content: (
              <>
                <ul>
                  <li>
                    <strong>Audits Logic:</strong> Identifies gaps in PRDs and mocks during the Intro phase.
                  </li>
                  <li>
                    <strong>Protects Value:</strong> Prioritizes automation for the "Golden Path" during Growth.
                  </li>
                  <li>
                    <strong>Monitors Reality:</strong> Uses production logs and analytics in Maturity to guide testing.
                  </li>
                  <li>
                    <strong>Preserves Knowledge:</strong> Documents system behavior and migration risks during Decline.
                  </li>
                  <li>
                    <strong>Enables Teams:</strong> Focuses on making the product testable and the process efficient.
                  </li>
                </ul>
              </>
            ),
          },
        ]}
      />

      <HeroTable
        colorClass="course-color"
        heading="Knowledge Acquisition by Product Life Cycle Stages"
        id="plc-stage-artifacts"
        headers={["PLC Phase", "POT Truth Source", "Strategic Partners"]}
        accessors={["phase", "artifacts", "partners"]}
        rows={[
          {
            phase: "Introduction",
            artifacts: (
               <ul>
                <li>System Architecture & DB Schemas </li>
                <li>API Specifications & Contracts </li>
                <li>PRDs & Lean Canvas </li>
              </ul>
            ),
            partners: "Architects, Lead Devs, Product Managers ",
          },
          {
            phase: "Growth",
            artifacts: (
               <ul>
                <li>Source Code & Unit Tests </li>
                <li>Active JIRA/Backlog </li>
                <li>Automation Integration points </li>
              </ul>
            ),
            partners: "Developers, DevOps, Support Engineers",
          },
          {
            phase: "Maturity",
            artifacts: (
              <ul>
                <li>Sentry/Datadog Logs</li>
                <li>Usage Analytics</li>
                <li>SLA/Compliance Docs</li>
              </ul>
            ),
            partners: "SREs, Data Analysts",
          },
          {
            phase: "Decline",
            artifacts: (
              <ul>
                <li>Migration Mappings</li>
                <li>Legacy Bug Backlog, Legacy Knowledge Wikis</li>
                <li>Legal/GDPR Specs</li>
              </ul>
            ),
            partners: "Migration Teams, Legal Counsel",
          },
        ]}
      />
    </>
  );
}

export default memo(ProductIntro);