import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function QualificationsAndSkills() {
  return (
    <>
      <CourseContent
        heading="Qualifications and Skills Required"
        headingLevel="h1"
        id="qualifications-intro"
      >
        <section
          aria-labelledby="qualifications-intro"
          data-testid="section--qualifications-intro"
        >
          <p>
            The Product Owner in Test (POT) is a senior, strategic role. It requires a refined skill set that balances comprehensive technical knowledge with effective communication and product demonstration capabilities.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        heading="Experience and Foundational Knowledge"
        headingLevel="h2"
        id="experience-knowledge"
      >
        <section aria-labelledby="experience-knowledge">
          <ul>
            <li>
              <strong>Minimum Experience:</strong> A minimum of 5 years of experience in a Quality Assurance or Developer role.
            </li>
            <li>
              <strong>Software Development Expertise:</strong> Deep understanding of software development processes and methodologies is required.
            </li>
            <li>
              <strong>Software Architecture:</strong> Must possess a comprehensive understanding of software architecture, design principles, and development practices, including how various components interact.
            </li>
            <li>
              <strong>Programming Knowledge:</strong> A basic grasp of programming is important to better understand developers' work and make informed testing decisions.
            </li>
          </ul>
        </section>
      </CourseContent>

      <HeroTable
        heading="Key Demonstration Expertise"
        id="key-demonstration-table"
        colorClass="lite-blue-r"
        headers={["Expertise", "Required Skill", "Impact on Quality"]}
        accessors={["expertise", "skill", "impact"]}
        rows={[
          {
            expertise: "Product Health",
            skill: "Capable of taking full ownership and demonstrating the product's functionality (including test cases and issues) in front of the team/stakeholders.",
            impact: "Ensures comprehensive understanding of the product's current state and readiness.",
          },
          {
            expertise: "Check Case Design",
            skill: "Excels at designing well-defined, product-based Check Cases that anyone reading them can easily execute without additional guidance.",
            impact: "Maintains consistency and accuracy in repeatable validation across the entire team.",
          },
          {
            expertise: "Data Proficiency",
            skill: "Proficient in setting up data for current and future checking needs, and maintaining detailed data-use wikis for the team.",
            impact: "Allows for independent, realistic testing and reduces potential data-related errors.",
          },
        ]}
      />

      <Callout type="tip" title="Focus on Architecture and Data Flow" compact>
        The POT's value is derived from their ability to understand and communicate the product's underlying architecture and data flow, not just its surface-level features. This depth is what allows for true systemic quality improvement.
      </Callout>
    </>
  );
}

export default memo(QualificationsAndSkills);