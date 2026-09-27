import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import Callout from "@/components/Course/Callout";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function CCData() {
    return (
        <>
            {/* SECTION 1: CRITERIA OVER VALUES */}
            <CourseContent
                heading="Data Criteria: Avoiding Hard-Coded Debt"
                headingLevel="h1"
                colorClass="head-color"
                id="data-criteria"
            ></CourseContent>
            <CourseContent
                imageSrc={`images/lms/checkcase/data/Data-Criteria.png`}
                imageAlt="Data Criteria Architecture"
                id="data-criteria"
            >
                <p>
                    Data in a Check Case is <strong>never hard-coded</strong>. To provide a static value is to provide a
                    temporary fix that eventually becomes a debt. Hard-coded values expire the moment an
                    environment is refreshed or a record is modified.
                </p>
                <p>
                    The POT establishes <strong>Data Criteria</strong> to explain <em>why</em> a specific data type
                    is suitable for the functional path. By using a SQL query to identify a "Registered User,"
                    the POT proves that the system is successfully connecting to the expected database tables.
                </p>
            </CourseContent>



            {/* SECTION 2: HANDLING RESTRICTED ACCESS */}
            <CourseContent
                heading="Managing Restricted Systems (CRM & Salesforce)"
                id="restricted-systems"
            >
                <p>
                    If a team lacks direct access to systems like <strong>CRM or Salesforce</strong>, the Check Case must
                    bridge the gap. The executor should never be left guessing when data fails.
                </p>
                <ul>
                    <li><strong>The Info Block:</strong> Steps must include a specific text explanation regarding the lack of system access.</li>
                    <li><strong>Point of Contact:</strong> Identify the specific <strong>Role</strong> or <strong>Person</strong> responsible for the data.</li>
                    <li><strong>Functional Protection:</strong> Links to external documents ensure that if data details change, the Check Case functional steps remain undisturbed.</li>
                </ul>
            </CourseContent>

            <HeroTable
                heading="Data Provision Strategies"
                id="data-strategies"
                colorClass="course-color"
                headers={["Method", "Standard Procedure", "Example"]}
                accessors={["method", "procedure", "example"]}
                rows={[
                    {
                        method: "Internal DB Access",
                        procedure: "Provide SQL to locate data satisfying the criteria, establishing system integration.",
                        example: <><hl-blue>SELECT email FROM users WHERE status='active' AND role='buyer' LIMIT 5;</hl-blue></>,
                    },
                    {
                        method: "Restricted Access",
                        procedure: "Reference the Living Data Sheet and provide a POC for data refreshes.",
                        example: "Refer to <hl-green>Salesforce Master Doc</hl-green> for active Lead IDs.",
                    },
                    {
                        method: "Hybrid Identification",
                        procedure: "Identify the username via DB to ensure it exists; use Data Sheet for preset passwords.",
                        example: "Step: Verify <hl-yellow>qa_admin_01</hl-yellow> exists in user_table; use pass from Data Sheet.",
                    },
                ]}
            />

            {/* SECTION 3: THE LIVING DATA SHEET */}
            <CourseContent
                heading="Data Sheets as Living Documents"
                id="data-needs-section"
            >
                <p>
                    To minimize <strong>Check Case Debt</strong>, complex data setups are separated
                    from functional requirements. Each product maintains a <strong>Data Needs</strong> document
                    as a centralized source of truth.
                </p>
                <p>
                    The Check Case remains focused on <strong>functional logic</strong>, while the
                    Data Sheet provides the <strong>operational setup</strong>.
                </p>

                <Callout type="note" title="The Goal of Data Documentation" compact>
                    The Check Case enables better testing by focusing on <strong>Product Truth</strong>,
                    while the Data Sheet ensures the executor has the <strong>Operational Tools</strong>
                    to manifest that truth.
                </Callout>
            </CourseContent>

            <PrsnUttar
                heading="PrsnUttar: Data Criteria Principles"
                id="cc-data-qa"
                qaPairs={[
                    {
                        question: "Why can't I just say 'Use AdminUser1' if I know the account is there?",
                        answer: "That is blind usage. By stating the criteria—such as 'a user with role_id=1'—you establish the functional requirement. This ensures the executor verifies that the system is connecting to the correct source, rather than just clicking through preset data."
                    },
                    {
                        question: "When should I choose between a SQL query and a Data Sheet?",
                        answer: "Use SQL for dynamic identification within accessible systems to prove integration. Use Data Sheets for preset credentials (passwords), complex setups that would clutter the check, or restricted systems where you do not have direct access."
                    },
                    {
                        question: "What is the procedure if the data in a Data Sheet is expired?",
                        answer: "The Data Sheet is a living document. If the truth has shifted, it is the POT’s duty to refresh the document immediately so the functional steps of the Check Case remain valid and executable."
                    },
                    {
                        question: "Is it a failure to mark a data setup as 'Unknown'?",
                        answer: "Marking it as 'Unknown' is an honest starting point for research. It becomes a failure only if it stays unknown. The POT must investigate the backend and interview stakeholders until that setup is fully documented."
                    }
                ]}
            />
        </>
    );
}

export default memo(CCData);