import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function CCDataCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-data-prereq"
        label="🖨 Print 'Data & State Construction' Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="cheat-data-prereq"
        aria-labelledby="data-prereq-cheat-sheet"
      >
        <CourseContent
          colorClass="head-color"
          heading="🧭 Data & State Construction — Cheat Sheet"
          headingLevel="h1"
          id="data-prereq-cheat-sheet"
        >
            <p>
                In a Check Case, we replace passive assumptions with <strong>Active State Construction</strong>. This cheat sheet ensures the executor is never blocked by a "dead end" prerequisite or stale hard-coded data.
            </p>
        </CourseContent>

        <section aria-labelledby="data-pillars">
          <HeroTable
            heading="1️⃣ The Three Pillars of Data Integrity"
            id="data-pillars"
            colorClass="lite-blue-r"
            headers={["Pillar", "Strategy", "Strategic Value"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: "Criteria Over Values",
                col2: "Establish 'Why' and 'What' (e.g., Role_ID=1) instead of specific names.",
                col3: "Eliminates Data Debt; ensures the check remains valid even if specific users are deleted.",
              },
              {
                col1: "Active Setup",
                col2: "Include SQL/UI steps to build the required state within the functional flow.",
                col3: "Eliminates the 'Assumption Gap'; transforms prerequisites into verifiable requirements.",
              },
              {
                col1: "Living Data Sheets",
                col2: "Offload complex setup and POC info to a centralized Product Data Sheet.",
                col3: "Decouples functional logic from operational maintenance; protects the CC from documentation rot.",
              },
            ]}
          />
        </section>

        <section aria-labelledby="transformation-guide">
          <HeroTable
            heading="2️⃣ Transformation: From 'Assumption' to 'Truth'"
            id="transformation-guide"
            colorClass="lite-blue-r"
            headers={["Traditional Assumption (Blocker)", "POT Functional Criteria (Success)"]}
            accessors={["col1", "col2"]}
            rows={[
              {
                col1: <hl-orange>Prerequisite: User is an Admin.</hl-orange>,
                col2: <>Heading: <strong>Admin Role Validation</strong>. <br />Step: <hl-blue>Execute SQL to identify a user where role_id = 1.</hl-blue></>,
              },
              {
                col1: <hl-orange>Prerequisite: Account is Past Due.</hl-orange>,
                col2: <>Heading: <strong>Delinquent State Setup</strong>. <br />Step: <hl-green>Update billing_status to 'Overdue' via API/DB.</hl-green></>,
              },
              {
                col1: <hl-orange>Prerequisite: Cart has 10 items.</hl-orange>,
                col2: <>Heading: <strong>Bulk Session State</strong>. <br />Step: <hl-green>Add 10 unique SKUs to the cart via UI navigation.</hl-green></>,
              },
            ]}
          />
        </section>

        <CourseContent
          colorClass="course-color"
          heading="📋 POT Data Quality Checklist"
          headingLevel="h3"
          id="data-final-checklist"
        >
          <section aria-labelledby="data-final-checklist">
            <ul>
              <li>
                ✅ <strong>Zero Passive Prereqs:</strong> Are all starting conditions built or verified via active steps?
              </li>
              <li>
                ✅ <strong>Criteria Defined:</strong> Does the check explain <em>why</em> the data satisfies the functional path?
              </li>
              <li>
                ✅ <strong>SQL Identification:</strong> Does the check show the system's DB connection to locate criteria-matching data?
              </li>
              <li>
                ✅ <strong>Hybrid Logic:</strong> Is DB used for validation while the Data Sheet provides preset passwords?
              </li>
              <li>
                ✅ <strong>Decoupled Setup:</strong> Are setups &gt; 10 steps linked to the <strong>Product Data Sheet</strong>?
              </li>
            </ul>
          </section>
        </CourseContent>

        <Callout type="tip" title="⚡ POT Golden Rule" compact>
          If an executor has to ask "How do I set this up?" or "Where is the data?", the Check Case has failed. Document the <strong>Truth</strong>, not the assumption.
        </Callout>

        <PrsnUttar
          heading="PrsnUttar: Data Sheets & State"
          id="qa-data-cheat-sheet"
          qaPairs={[
            {
              question: "Why should I link to a Data Sheet instead of writing steps in the CC?",
              answer:
                "To prevent 'Check Case Debt.' If you have 50 checks for a system and the login URL changes, you only update the Data Sheet once, not 50 checks."
            },
            {
              question: "Is it okay to mark setup as 'Unknown' on the cheat sheet?",
              answer:
                "It is a valid starting point for investigation, but it is the POT's duty to replace 'Unknown' with the documented Truth as soon as it is discovered."
            },
            {
              question: "How do I handle third-party systems like Salesforce?",
              answer:
                "Provide an 'Info Block' with a clear Point of Contact (POC) and link to the Master Data document. Never leave the executor at a dead end."
            }
          ]}
        />
      </article >
    </>
  );
}

export default memo(CCDataCheatSheet);