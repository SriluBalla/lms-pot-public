import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import Callout from "@/components/Course/Callout";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function Extra() {
    return (
        <>
            

           {/* SECTION 4: UNKNOWN DATA & INVESTIGATION */}
      <CourseContent
        heading="What to Do When Data Setup Is Unknown"
        headingLevel="h3"
        id="unknown-data"
      >
        <p>
          What happens when a tester is building a Check Case and genuinely does not know how a record reaches a specific state?
        </p>
        <p>
          In traditional QA, people either guess, fill forms with junk like <code>asdf123</code>, or skip the scenario entirely. In the POT discipline, guessing is banned. If the team doesn't know how a record or state flag is generated, the author marks the check: <strong>Status: Data Setup Unknown</strong>.
        </p>
        <p>
          This is not an excuse to walk away; it is a temporary engineering flag. The POT investigates the real truth by:
        </p>
        <ul>
          <li>Checking the database schema constraints and default values.</li>
          <li>Reading backend PR diffs to see what services write to those tables.</li>
          <li>Inspecting Swagger / OpenAPI payloads for the endpoint.</li>
          <li>Pairing with the developer who built the controller until the exact data pipeline is mapped and proven.</li>
        </ul>
      </CourseContent>

      {/* SECTION 5: THE LIVING DATA SHEET */}
      <CourseContent
        heading="Data Sheets as Living Documents"
        headingLevel="h3"
        id="data-needs-section"
      >
        <p>
          To stop test suites from constantly breaking, keep complicated data setups separate from the functional steps. Every product needs a <strong>Product Data Sheet</strong> that serves as the single source of truth for test accounts, passwords, and environment URLs.
        </p>
        <p>
          The Check Case stays laser-focused on <strong>functional logic</strong>, while the Data Sheet handles the <strong>day-to-day setup</strong>. When a staging URL changes or an admin password gets rotated, updating the Data Sheet takes thirty seconds—and dozens of Check Cases keep working without touching a single step.
        </p>

        <Callout type="note" title="The Goal of Data Documentation" compact>
          The Check Case proves <strong>Product Truth</strong>, while the Data Sheet gives the tester the <strong>Working Tools</strong> to set up and run the check.
        </Callout>
      </CourseContent>

            {/* SECTION 2: THE EXECUTION LOGIC */}
            <CourseContent
                heading="Establishing Criteria via Step Headings"
                headingLevel="h3"
                id="criteria-headings"
            >
                <p>
                    Headings <strong>inside a Check Case step</strong> may resemble a prerequisite, but their sole purpose 
                    is to <strong>establish the criteria</strong> for the functional path. They serve as anchors for the logic that follows.
                </p>
                <p>
                    The content beneath the heading explains the <strong>criteria setup</strong> and why that specific 
                    data type is suitable, ensuring the system connects to the correct tables.
                </p>
            </CourseContent>

            

<CourseContent
                heading="What to Do When Data Setup Is Unknown"
                headingLevel="h3"
                colorClass="lite-blue-r"
                id="unknown-data-setup"
            >
                <p>
                    During the exploration of complex architectures, situations arise where the mechanism required to establish a specific database state or system flag is completely undocumented.
                </p>
                <p>
                    In conventional QA, testers resort to guessing, injecting arbitrary string characters, or bypassing the test case entirely. In the POT™ discipline, guessing is unacceptable. When the mechanism behind a system condition is unverified, the section is explicitly flagged:
                </p>
                <p>
                    <code>Status: Data Setup Unknown</code>
                </p>
                <p>
                    This flag serves as an active engineering priority. The Product Owner in Test conducts a targeted investigation to establish the operational facts:
                </p>
                <ol>
                    <li>Inspect the database schema, table relations, foreign keys, and column constraints.</li>
                    <li>Examine backend pull request diffs to track the exact services and controllers writing to those tables.</li>
                    <li>Review API contracts, Swagger documentation, and network payloads.</li>
                    <li>Pair directly with the backend software engineer who implemented the persistence logic until the full pipeline is mapped.</li>
                </ol>
                <p>
                    Once the operational mechanism is uncovered, the temporary flag is removed and replaced with the verified SQL locator, API setup script, or centralized Product Data Sheet procedure.
                </p>
            </CourseContent>

            {/* SECTION 3: SYSTEM DESIGN & MAINTENANCE */}
            <CourseContent
                heading="📂 A Living Solution: Product Data Sheets"
                colorClass="green"
                imageSrc={`images/lms/checkcase/data/Living-Doc.png`}
                imageAlt="Living Data Sheet Architecture"
                id="data-sheets"
            >
                <p>
                    Instead of scattering setup notes across hundreds of cases, the POT maintains a 
                    <strong> Product Data Sheet</strong>. This centralized, living document serves as 
                    the operational manual for all data needs.
                </p>
                <p>
                    The Check Case contains the <strong>functional logic</strong>, while the 
                    Data Sheet provides the <strong>operational setup</strong>.
                </p>

                <Callout type="tip" title="Decoupling for Maintenance" compact>
                    By maintaining a <strong>Living Data Sheet</strong>, the POT ensures that if a database 
                    schema changes or a CRM process is updated, they update <strong>one document</strong> 
                    instead of editing dozens of individual Check Cases.
                </Callout>
            </CourseContent>

            <HeroTable
                heading="The Data Sheet vs. The Check Case"
                id="datasheet-vs-cc"
                colorClass="course-color"
                headers={["Check Case (Functional)", "Data Sheet (Living Document)"]}
                accessors={["cc", "ds"]}
                rows={[
                    {
                        cc: "Heading: 'Account Delinquency Flow'.",
                        ds: "Detailed SQL scripts to force a 'Past Due' flag in the database.",
                    },
                    {
                        cc: "Step: 'Refer to Data Sheet for Salesforce POC'.",
                        ds: "Contact info for the CRM admin and troubleshooting steps for data refreshes.",
                    },
                    {
                        cc: "Logic: 'Process payment with Expired Card'.",
                        ds: "A table of test credit card numbers categorized by provider and status.",
                    },
                ]}
            />

            <CourseContent
                heading="The POT Duty: Investigation and Truth"
                headingLevel="h3"
                id="pot-duty"
            >
                <p>
                    The POT is responsible for documenting how the product functions. 
                    If the data setup for a scenario is unknown, the POT must 
                    <strong> investigate the system</strong> to find the truth.
                </p>
                <blockquote>
                    Stating <strong>"Data setup is unknown"</strong> is a temporary point of research. 
                    It is the duty of the POT to resolve this by exploring the backend or interviewing 
                    stakeholders until the setup steps are fully documented.
                </blockquote>
            </CourseContent>

            <PrsnUttar
                heading="Data Sheet & Prerequisite"
                id="datasheet-faq"
                qaPairs={[
                    {
                        question: "Why not just put the setup in the Check Case every time?",
                        answer: "If setup exceeds 5-10 steps, it creates 'Check Case Debt.' Data Sheets keep the CC readable and focused on functional verification.",
                    },
                    {
                        question: "What happens if a Data Sheet is not maintained?",
                        answer: "It is the POT’s duty to ensure it remains a living document. A stale Data Sheet represents a shift in 'Truth' that must be corrected immediately.",
                    },
                    {
                        question: "How does this approach reduce debt?",
                        answer: "By separating criteria from steps, the CC remains valid even if specific data values (like IDs or emails) change over time.",
                    },
                    {
                        question: "What is the goal of using SQL in setup steps?",
                        answer: "It indicates to the executor that the system is connecting to and using data from specific tables, confirming the underlying integration.",
                    },
                ]}
            />
        </>
    );
}

export default memo(Extra);