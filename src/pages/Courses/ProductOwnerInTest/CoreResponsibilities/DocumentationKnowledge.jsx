import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function DocumentationKnowledge() {
  return (
    <>
      <CourseContent
        heading="Product Level Responsibility: Documentation & Knowledge"
        headingLevel="h1"
        id="documentation-knowledge"
      >
        <section
          aria-labelledby="documentation-knowledge"
          data-testid="section--documentation-knowledge"
        >
          <p>
            The POT's primary output is not just feedback, but **transferable knowledge**. This includes creating the official documentation of the product's known behavior and managing defects as opportunities for continuous improvement.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        heading="Creating & Maintaining Check Cases"
        headingLevel="h2"
        id="creating-check-cases"
      >
        <section aria-labelledby="creating-check-cases">
          <p>
            The POT owns the creation of Check Cases, which are the verifiable, repeatable steps derived from exploratory testing.
          </p>
          <ul>
            <li>
              <strong>Source:</strong> Check Cases are designed and documented **after** thoroughly testing and understanding the product.
            </li>
            <li>
              <strong>Documentation Requirement:</strong> Check Cases must be written in a manner that ensures <strong>anyone</strong> who can speak English can execute them and understand the result, often including API/data steps alongside UI steps.
            </li>
            <li>
              <strong>Resource Links:</strong> Check Cases must include links to wikis where relevant test data can be accessed or created.
            </li>
          </ul>
        </section>
      </CourseContent>

      <HeroTable
        heading="Issues as Opportunities for Improvement"
        id="issues-as-opportunities"
        colorClass="lite-blue-r"
        headers={["Issue Management", "POT Responsibility", "Impact"]}
        accessors={["management", "responsibility", "impact"]}
        rows={[
          {
            management: "Logging Quality",
            responsibility: "Ensure issues are logged clearly, with detailed, reproducible steps (per 'Test, Search, Report' methodology), and properly tagged.",
            impact: "Reduces developer investigation time and increases ticket credibility.",
          },
          {
            management: "Prioritization",
            responsibility: "Assist the Product Owner and team in prioritizing issues based on business impact and required effort.",
            impact: "Ensures resources are focused on the highest-value fixes.",
          },
          {
            management: "Mindset",
            responsibility: "Advocate that issues are seen as opportunities for improvement, rather than application failures or personal mistakes.",
            impact: "Fosters a positive, collaborative, and continuous improvement culture.",
          },
        ]}
      />

      <Callout type="tip" title="Wiki Maintenance" compact>
        The POT maintains the product wikis, which serve as the central source of truth for how the application's components, integrations, and data flows actually work. This is a crucial component of knowledge sharing and onboarding.
      </Callout>
    </>
  );
}

export default memo(DocumentationKnowledge);