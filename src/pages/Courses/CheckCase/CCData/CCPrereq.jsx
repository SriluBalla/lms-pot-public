import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import Callout from "@/components/Course/Callout";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function CCPrereq() {
    return (
        <>
            {/* SECTION 1: THE PHILOSOPHY */}
            <CourseContent
                heading="The Dead End: Why Prerequisites Fail"
                imageSrc={`images/lms/checkcase/data/Prereq-DeadEnd.png`}
                imageAlt="Traditional Prerequisite Dead End"
                id="no-prerequisites"
            >
                <p>
                    In a Check Case, there is <strong>no room for prerequisites</strong>. 
                    In traditional testing, prerequisites act as a <strong>dead end</strong> for the executor. 
                    Even an experienced tester is often blocked by a "hidden assumption"—a requirement 
                    that was true when the case was written but has since expired or changed.
                </p>
                <p>
                    The standard requires that every condition necessary for execution be established 
                    as a <strong>functional requirement</strong> within the check itself. 
                    A Check Case does not assume a starting state; the POT documents the steps to 
                    <strong> build or verify</strong> that state as part of the functional flow.
                </p>
            </CourseContent>

            <CourseContent
                heading="⏱️ The Cost of Assumptions"
                headingLevel="h3"
                id="cost-of-assumptions"
            >
                <p>
                    When a Check Case relies on passive prerequisites, the executor wastes hours 
                    navigating the <strong>Assumption Gap</strong>. Industry-standard execution 
                    failures reveal these primary pain points:
                </p>
                <ul>
                    <li><strong>Context Switching:</strong> Stopping testing to hunt down developers or Slack threads for setup info.</li>
                    <li><strong>False Negatives:</strong> Tests "failing" because the assumed state was never reached, not due to a bug.</li>
                    <li><strong>Execution Paralysis:</strong> New members are blocked because setup exists only in the author's memory.</li>
                    <li><strong>Shadow Prerequisites:</strong> Unmentioned environment flags causing the UI to deviate from docs.</li>
                    <li><strong>Data Vampirism:</strong> Shared accounts being modified or locked by others, killing momentum.</li>
                    <li><strong>Tribal Knowledge Tax:</strong> Using terms like "Standard User" without defining data criteria.</li>
                    <li><strong>Hidden Dependency Chains:</strong> Requiring access to unmentioned third-party tools (e.g., mail-traps).</li>
                    <li><strong>The "Golden Path" Bias:</strong> Assuming a perfect DB state that doesn't exist in cluttered staging environments.</li>
                    <li><strong>Stale Documentation Rot:</strong> Referencing decommissioned pages or legacy login flows.</li>
                    <li><strong>"Works on My Machine":</strong> Relying on local cached credentials or cookies that others don't have.</li>
                </ul>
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

            <HeroTable
                heading="Functional Logic vs. Passive Assumptions"
                id="logic-transformation"
                colorClass="course-color"
                headers={["Traditional TC (Blocked by Assumptions)", "Check Case (Active Functional Criteria)"]}
                accessors={["incorrect", "correct"]}
                rows={[
                    {
                        incorrect: <><hl-orange>Prerequisite: User is an Admin.</hl-orange></>,
                        correct: <>Heading: <strong>Get Admin Role user</strong>. 
                        <br />Step: Execute SQL to identify <hl-blue>a user where role_id = 1.</hl-blue></>,
                    },
                    {
                        incorrect: <><hl-orange>Prerequisite: Account balance is $100.</hl-orange></>,
                        correct: <>Heading: <strong>Positive Balance Criteria</strong>. <br />Step: <hl-green>Set up state via UI</hl-green> 
                        <br />or SQL to Verify/Set <hl-green>current_balance &gt; 99.</hl-green></>,
                    },
                    {
                        incorrect: <><hl-orange>Prerequisite: Password is expired.</hl-orange></>,
                        correct: <>Heading: <strong>Expired Credentials State</strong>. <br />Step: <hl-green>Update user_table set password_expiry = current_date - 1 where user_id = 456.</hl-green></>,
                    },
                    {
                        incorrect: <><hl-orange>Prerequisite: Account is inactive/past due.</hl-orange></>,
                        correct: <>Heading: <strong>Delinquent Account Status</strong>. <br />Step: <hl-blue>Identify user with status_id = 'Past_Due'</hl-blue> <br />or <hl-green>trigger billing failure via API.</hl-green></>,
                    },
                ]}
            />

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

export default memo(CCPrereq);