import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function Standardization() {
  return (
    <>
      <CourseContent
        heading="Organizational Level Responsibility: Standardization"
        headingLevel="h1"
        id="org-standardization"
      >
        <section
          aria-labelledby="org-standardization"
          data-testid="section--org-standardization"
        >
          <p>
            The POT's first responsibility is to elevate quality standards organization-wide. By focusing on standardization at the top level, the POT reduces issues throughout the process, leading to optimized time management and resource utilization. This function requires independence and executive support.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        heading="Standardizing Common Features"
        headingLevel="h2"
        id="standardizing-features"
      >
        <section aria-labelledby="standardizing-features">
          <p>
            The POT drives uniformity in foundational features, removing repetitive decision cycles for every new team or product.
          </p>
          <ul>
            <li>
              <strong>Mandatory Uniformity:</strong> Standardize common functionalities such as email formats, password criteria, registration forms, and authentication processes across all applications.
            </li>
            <li>
              <strong>Value Proposition:</strong> By enforcing these standards, the POT reduces decision-making burden, leading to fewer issues and decreased testing effort.
            </li>
          </ul>
        </section>
      </CourseContent>

      <HeroTable
        heading="Standardizing Lower Environments"
        id="standardizing-environments"
        colorClass="lite-blue-r"
        headers={["Environment Name", "Primary Purpose", "POT Focus"]}
        accessors={["name", "purpose", "focus"]}
        rows={[
          {
            name: "DEV / Sandbox",
            purpose: "Feature development and unit testing.",
            focus: "Ensure consistent access to functional databases and APIs for developers.",
          },
          {
            name: "QA / Test",
            purpose: "Integrated testing, exploratory testing, and Check Case execution.",
            focus: "Ensure data is scrubbed, stable, and environments are clean/reset frequently.",
          },
          {
            name: "Staging / Demo",
            purpose: "Final pre-production checks, stakeholder demos, and UAT.",
            focus: "Ensure this environment strictly mirrors production configurations (including performance setup).",
          },
        ]}
      />

      <CourseContent
        heading="Standardizing Releases"
        headingLevel="h2"
        id="standardizing-releases"
      >
        <section aria-labelledby="standardizing-releases">
          <p>
            The POT ensures consistency and predictability in deployment by defining clear protocols.
          </p>
          <ul>
            <li>
              <strong>Release Timelines:</strong> Set clear, consistent timelines for major releases and hotfixes.
            </li>
            <li>
              <strong>Naming Conventions:</strong> Bring uniformity to naming conventions for fix versions, labels, and tagging processes (e.g., `v2.5.0-hotfix` or `2025-Q4-MajorRelease`).
            </li>
            <li>
              <strong>Code Freeze Protocols:</strong> Define code freeze timelines for all types of releases, ensuring these practices are consistent organization-wide.
            </li>
          </ul>
        </section>
      </CourseContent>

      <Callout type="info" title="Organizational MVP 1 Requirements" compact>
        The POT also enforces that critical foundational elements—database setup, API setup, environment provisioning, and release processes—are established early in the development process to prevent rushed or incomplete setups that cause later complications.
      </Callout>
    </>
  );
}

export default memo(Standardization);