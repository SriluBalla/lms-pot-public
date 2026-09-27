import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import Callout from "@/components/Course/Callout";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function CCDataSheets() {
    return (
        <>
            {/* SECTION 1: THE LIVING ARCHITECTURE */}
             <CourseContent
                heading="The Living Data Sheet"
                headingLevel="h1"
                colorClass="head-color"
                id="living-data-sheet-heading"
            ></CourseContent>
            <CourseContent
                imageSrc={`images/lms/checkcase/data/Data-Sheets.png`}
                imageAlt="Living Document Architecture"
                id="living-data-sheet"
            >
                <p>
                    A Product Data Sheet is a centralized, <strong>living document</strong> that acts as the operational 
                    backbone for all Check Cases. It serves as a master reference for 
                    data needs, ensuring that functional steps in a Check Case are not cluttered by 
                    revolving data setups.
                </p>
                <p>
                    By moving complex setup steps to this document, the POT protects the Check Case from 
                    <strong>functional debt</strong>—where a single change in a database schema or a 
                    third-party system would otherwise require editing dozens of individual checks.
                </p>
            </CourseContent>

            {/* SECTION 2: STRUCTURE AND TOC */}
            <CourseContent
                heading="Organizing Data Needs"
                id="data-needs-structure"
            >
                <p>
                    To be effective, a Data Sheet must be highly scannable and organized via a 
                    <strong>Table of Contents (TOC)</strong>. It should be categorized by 
                    feature, role, or system access, allowing the executor to find exact setup 
                    instructions in seconds.
                </p>
                <ul>
                    <li><strong>Feature-Based Data:</strong> SQL scripts and UI steps for specific flows like "Account Delinquency" or "Inventory Management".</li>
                    <li><strong>Persona Master Lists:</strong> Tables of test credentials (passwords) and their associated system roles.</li>
                    <li><strong>System-Specific Manuals:</strong> Documentation for restricted systems like Salesforce or CRM where direct access is limited.</li>
                    <li><strong>Cleanup Procedures:</strong> Specific instructions on how to reset the system state after a check is complete.</li>
                </ul>
            </CourseContent>

            <HeroTable
                heading="Handling Restricted Access (Salesforce/CRM)"
                id="restricted-access-table"
                colorClass="drawback"
                headers={["System Scenario", "Data Sheet Requirement"]}
                accessors={["scenario", "requirement"]}
                rows={[
                    {
                        scenario: "No direct access to CRM",
                        requirement: "Identify the Point of Contact (POC) by role/person and provide contact links for data refreshes.",
                    },
                    {
                        scenario: "Data fails to execute",
                        requirement: "Include a 'Troubleshooting' section detailing common reasons why the CRM data might be locked or expired.",
                    },
                    {
                        scenario: "Third-party ID requirements",
                        requirement: "Link to the specific 'Data Master' document in Confluence to prevent disturbing Check Case functional steps.",
                    },
                ]}
            />

            {/* SECTION 3: MAINTENANCE AND DUTY */}
            <CourseContent
                heading="The Maintenance Cycle"
                id="maintenance-duty"
            >
                <p>
                    A Data Sheet is only valuable if it is <strong>current</strong>. It is the absolute 
                    duty of the POT to refresh this document immediately whenever the system's "Truth" shifts 
                    or the data architecture changes.
                </p>
                <blockquote>
                    If an executor discovers that a setup step or a POC is stale, it is not a failure of the executor; 
                    it is a failure of the documentation that must be rectified by the POT.
                </blockquote>

                <Callout type="tip" title="The 10-Step Rule" compact>
                    If a data setup involves more than <strong>5 to 10 steps</strong>, move it to the 
                    Product Data Sheet. This keeps the Check Case focused on the functional requirement 
                    rather than the manual labor of setup.
                </Callout>
            </CourseContent>

            <PrsnUttar
                heading="PrsnUttar: Managing Data Assets"
                id="cc-datasheets-qa"
                qaPairs={[
                    {
                        question: "Why should I bother maintaining a separate document for data?",
                        answer: "Centralization prevents waste. When a setup process changes, you update it once in the Data Sheet rather than searching through every Check Case that uses that data."
                    },
                    {
                        question: "What if the system access is so restricted that I cannot even document the setup?",
                        answer: "Even then, your duty is to document the 'Info Block.' State who owns the system, what the data criteria are, and who to talk to if the path is blocked. Never leave the executor at a dead end."
                    },
                    {
                        question: "Is the Data Sheet just for SQL queries?",
                        answer: "No. It is for everything that supports execution: API payloads, CSV templates, specific role permissions, and even POCs for external teams."
                    },
                    {
                        question: "How do I avoid 'Data Sheet Debt'?",
                        answer: "Treat it as a living document. Link to it from your Check Cases, and every time you execute, verify the steps are still accurate. If they are not, update them instantly."
                    }
                ]}
            />
        </>
    );
}

export default memo(CCDataSheets);