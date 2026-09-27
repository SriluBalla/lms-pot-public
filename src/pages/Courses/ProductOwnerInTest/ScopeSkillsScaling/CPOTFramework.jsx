import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function CPOTFramework() {
  return (
    <>
      <CourseContent
        heading="The Certified Product Owner in Test (CPOT) Framework"
        headingLevel="h1"
        id="cpot-framework-intro"
      >
        <section
          aria-labelledby="cpot-framework-intro"
          data-testid="section--cpot-framework-intro"
        >
          <p>
            The formalization of the POT role requires a structure to validate expertise and enforce professional standards. This framework provides clear certification pathways and includes a robust code of conduct to ensure consistency and integrity in the quality profession.
          </p>
        </section>
      </CourseContent>

      <HeroTable
        heading="Core and Scaled Certifications"
        id="certification-table"
        colorClass="lite-blue-r"
        headers={["Certification", "Acronym", "Focus / Target Audience"]}
        accessors={["cert", "acronym", "focus"]}
        rows={[
          {
            cert: "Certified Product Owner in Test",
            acronym: "CPOT",
            focus: "Core principles and responsibilities of the POT role (Individual Product Focus).",
          },
          {
            cert: "Scaled Certified Product Owner in Test",
            acronym: "SCPOT",
            focus: "Advanced knowledge for large organizations and scaled agile frameworks (Oversight and Coordination).",
          },
        ]}
      />

      <CourseContent
        heading="Specialized Quality Certifications"
        headingLevel="h2"
        id="specialized-certs"
      >
        <section aria-labelledby="specialized-certs">
          <p>
            These certifications standardize essential skills required for all quality professionals, ensuring common high standards across Issue Reporting and Documentation.
          </p>
          <ul>
            <li>
              <strong>Certified Issue Reporting Professional (CIRP):</strong> Validates expertise in the clear, actionable, and reproducible documentation of issues.
            </li>
            <li>
              <strong>Certified Check-Case Design Professional (CCDP):</strong> Validates proficiency in designing standardized, universally executable Check Cases for validation.
            </li>
          </ul>
        </section>
      </CourseContent>

      <Callout type="info" title="The Professional Code of Conduct" compact>
        The framework includes a robust code of conduct that emphasizes **objectivity, integrity, and data sanctity**. This ensures that CPOTs maintain an unbiased, advisory position, protecting their value as strategic quality assessors within the organization.
      </Callout>
    </>
  );
}

export default memo(CPOTFramework);