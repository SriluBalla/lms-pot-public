import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function DataIntegrity() {
  return (
    <>
      <CourseContent
        heading="Organizational Level Responsibility: Data Integrity"
        headingLevel="h1"
        id="org-data-integrity"
      >
        <section
          aria-labelledby="org-data-integrity"
          data-testid="section--org-data-integrity"
        >
          <p>
            The POT is the ultimate guardian of **Production Data Sanctity**. This organizational responsibility ensures customer data privacy is maintained and that all testing utilizes secure, standardized, and compliant datasets.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        heading="Production Data Sanctity"
        headingLevel="h2"
        id="production-data-sanctity"
      >
        <section aria-labelledby="production-data-sanctity">
          <p>
            The fundamental rule is simple: **Customer Data Protection**. Ensure that customer-sensitive data is never used in testing unless explicitly requested and documented under special circumstances.
          </p>
          <p>
            The POT enforces this standard during all stages, including the final Production Verification, where they assist the team in ensuring compliance.
          </p>
        </section>

        <Callout type="danger" title="The Regulatory Risk" compact>
          Violating Production Data Sanctity can lead to severe penalties under regulations like GDPR and HIPAA. The POT must treat this as a top-level organizational priority, not just a testing preference.
        </Callout>
      </CourseContent>

      <CourseContent
        heading="Data Scrubbing and Lower Environment Security"
        headingLevel="h2"
        id="data-scrubbing"
      >
        <section aria-labelledby="data-scrubbing">
          <p>
            If production data structures are needed, data must be anonymized before being used for testing.
          </p>
          <ul>
            <li>
              <strong>Mandatory Scrubbing:</strong> All customer and employee data must be thoroughly scrubbed if it is to be used in lower environments to maintain data privacy and security.
            </li>
            <li>
              <strong>Anonymization Protocol:</strong> The POT defines and enforces the use of tools and processes for reliable pseudonymization and scrubbing of sensitive data fields.
            </li>
          </ul>
        </section>
      </CourseContent>

      <HeroTable
        heading="Standardized Test Data Set-up"
        id="standardized-data-setup"
        colorClass="lite-blue-r"
        headers={["Data Component", "POT Responsibility", "Goal"]}
        accessors={["component", "responsibility", "goal"]}
        rows={[
          {
            component: "Test Data Availability",
            responsibility: "Establish standardized, accessible test data usable across DEV, QA, and Staging environments.",
            goal: "Ensure all team members are testing against consistent, known data states.",
          },
          {
            component: "Data Generation",
            responsibility: "Develop comprehensive wikis with step-by-step instructions for team members to generate complex test data independently.",
            goal: "Reduce reliance on database administrators and speed up test setup.",
          },
          {
            component: "Naming Conventions",
            responsibility: "Implement and enforce a uniform naming convention for all test data (e.g., specific user names or test IDs).",
            goal: "Ensure clarity and uniformity in bug reports and Check Cases.",
          },
        ]}
      />
    </>
  );
}

export default memo(DataIntegrity);