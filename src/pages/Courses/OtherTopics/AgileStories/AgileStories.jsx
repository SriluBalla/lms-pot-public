import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function AgileStories() {
  return (
    <>

      <CourseContent
        colorClass="head-color"
        heading="The Tragedy of Apex Solutions: Tales of Agile Betrayal"
        headingLevel="h1"
        id="access-heading"
        dataTestId="sdlc-heading"
      >
        <p>In the fast-paced world of Apex Solutions, the mandate is "Go Agile!" But instead of embracing the values of the Manifesto, they've merely adopted the terminology, creating a toxic environment where good people are frustrated by broken processes and fear.
        </p>
      </CourseContent>

      <HeroTable
        heading={`The tale of Apex Solutions`}
        id="agile-cast"
        dataTestId="agile-cast"
        headers={["Character", "Role/Title", "Description"]}
        accessors={["character", "role", "description"]}
        rows={[
          { character: "Rakesh", role: "VP of Engineering", description: "Iron-fisted, data-obsessed manager. Cares only about charts and green KPIs." },
          { character: "Annie", role: "Product Owner (PO)", description: "Responsible for the product vision, but lacks actual authority; perpetually stressed." },
          { character: "Jeff", role: "Senior Developer", description: "Highly skilled, values code quality and mentoring; deeply frustrated by technical debt." },
          { character: "Ben", role: "Scrum Master", description: "Enthusiastic but powerless; focuses on process perfection, not removing organizational blockers." },
          { character: "Srivani", role: "QA Lead", description: "Diligent and detail-oriented; constantly fighting to prevent shortcuts that compromise quality." },
          { character: "Rhonada", role: "Business Analyst", description: "Bridges the gap between clients and the PO; struggles with constant, unmanaged scope changes." },
        ]}
      />


    </>
  );
}

export default memo(AgileStories);
