import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function WhatPOTisNOT() {
  return (
    <>
      <CourseContent
        heading="The Boundaries: What a POT is NOT"
        headingLevel="h1"
        id="boundaries-intro"
      >
        <section
          aria-labelledby="boundaries-intro"
          data-testid="section--boundaries-intro"
        >
          <p>
            To successfully implement the POT role, it is essential to clearly delineate its boundaries. Certain aspects of the development process remain the collective responsibility of the entire team. Understanding these non-responsibilities prevents scope creep and ensures the POT remains focused on strategic quality.
          </p>
        </section>
      </CourseContent>

      <HeroTable
        heading="Critical Non-Responsibilities of the POT"
        id="non-responsibility-table"
        colorClass="lite-blue-r"
        headers={["What the POT is NOT", "Why this boundary exists", "Primary Responsible Party"]}
        accessors={["role", "why", "responsible"]}
        rows={[
          {
            role: "Bug Finder",
            why: "Finding bugs is a natural byproduct of testing. The POT focuses on understanding and improving the product as a whole.",
            responsible: "The Entire Team (Developers, Testers, etc.)",
          },
          {
            role: "Responsible for Validation of Acceptance Criteria",
            why: "This is a tactical check that falls squarely within the domain of the feature Scrum team and the Quality Assistant.",
            responsible: "The Scrum Team",
          },
          {
            role: "Responsible for Overall Quality of the Product",
            why: "Quality is a collective team effort. The POT provides insight; the team implements the recommendations.",
            responsible: "The Entire Team",
          },
          {
            role: "Decision Maker of the Product",
            why: "The POT's role is advisory, providing feedback based on testing. Final decisions rest with the Product Owner and the Scrum team.",
            responsible: "Product Owner and Stakeholders",
          },
          {
            role: "Gatekeeping Releases",
            why: "The POT provides valuable feedback and insight to help the team make an informed Go/No-Go decision, but does not have veto authority.",
            responsible: "Product Owner, Scrum Team, and Stakeholders",
          },
          {
            role: "QA Manager",
            why: "Delegation of tasks is for efficiency; it does not include personnel or performance management of Quality Assistants.",
            responsible: "QA Manager or Engineering Manager",
          },
        ]}
      />

      <Callout type="warning" title="Protecting Objectivity" compact>
        The POT's objectivity is paramount. If the POT is made the sole decision maker or the gatekeeper, their objective quality assessment may become compromised by organizational pressure to release the product.
      </Callout>
    </>
  );
}

export default memo(WhatPOTisNOT);