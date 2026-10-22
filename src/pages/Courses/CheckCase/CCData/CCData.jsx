// CCData.jsx
import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import CheckCaseTemplate from "@components/lms/CheckCaseTemplate"; // Adjust import to your component path

function CCData() {
    const contrastColumns = [
        {
            title: "Hard-Coded Values (Fragile & Throwaway)",
            colorClass: "red-c",
            content: (
                <ul>
                    <li>Pastes static strings, personal test emails, or fixed IDs right into test steps.</li>
                    <li>Breaks the moment staging gets wiped, records reset, or passwords rotate.</li>
                    <li>Scatters real customer emails or sensitive credentials across random spreadsheets and repos.</li>
                    <li>Turns testing into blind form-filling where nobody learns what database tables actually run the feature.</li>
                </ul>
            ),
        },
        {
            title: "Criteria-Driven Data (Durable Truth)",
            colorClass: "green-c",
            content: (
                <ul>
                    <li>Defines what the data must look like—such as <code>role_id = 1</code> or an account with an active balance.</li>
                    <li>Gives the tester a simple SQL query to find or verify matching records on the spot.</li>
                    <li>Keeps check steps valid forever, even when user accounts change every sprint.</li>
                    <li>Teaches the tester and automation author the exact tables and columns the application touches.</li>
                </ul>
            ),
        },
    ];

    return (
        <>
            {/* SECTION 1: CRITERIA OVER VALUES */}
            <Heading
                id="cc-data-criteria"
                heading="Data in Check Cases: Never Hardcode"
                headingLevel="h2"
            />

            <CourseContent
                id="data-criteria"
                colorClass="course-color"
                imageSrc="images/lms/checkcase/data/Data-Criteria.png"
                imageAlt="Data Criteria Architecture"
                imagePosition="right"
            >
                <p>
                    Data in a Check Case is <strong>never hard-coded</strong>. Dropping a static string—like a specific username, a magic order number, or a fixed database ID—directly into a step is an easy shortcut that turns into instant maintenance debt tomorrow. The moment staging resets, an automated pipeline rotates passwords, or an account locks, that test breaks. Not because the feature broke, but because the test was shackled to a dead record.
                </p>
                <p>
                    The POT framework replaces throwaway values with <strong>Data Criteria</strong>. Criteria explains the functional condition required to exercise the path: <em>why</em> a specific account state, role tier, or balance profile is needed for that run.
                </p>
                <p>
                    Instead of writing <em>&quot;Log in as admin_john&quot;</em>, the check specifies relational criteria backed by a runnable query: <code>SELECT email FROM users WHERE role_id = 1 AND is_active = TRUE LIMIT 1;</code>.
                </p>
                <p>
                    This single query changes the whole game:
                </p>
                <ul>
                    <li><strong>Proves System Integration:</strong> Confirms the application is connected to the right tables and that qualifying records actually exist before wasting time on the UI.</li>
                    <li><strong>Teaches the Architecture:</strong> Anyone executing the check immediately learns the underlying schema, foreign keys, and role constraints that drive the feature.</li>
                    <li><strong>Future-Proofs the Suite:</strong> The functional steps remain permanent and valid even when test accounts rotate or environments refresh every sprint.</li>
                </ul>
            </CourseContent>

            <Columns
                id="data-philosophy-columns"
                heading="Hard-Coded Values vs. Criteria-Driven Locators"
                headingLevel="h3"
                colorClass="lite-blue"
                columns={contrastColumns}
            />

            <Callout type="warning">
                <strong>The Rule on Functional Logic:</strong> How software works does not change just because a different user logs in. The steps define the product behavior (the "What"); the specific test account is just an execution detail (the "How"). Keep user accounts, passwords, URLs, and server names out of the check steps so the functional test never has to be rewritten when environments change.
            </Callout>

            {/* WORKED EXAMPLE 1: RELATIONAL LOCATOR IN ACTION */}

            <CheckCaseTemplate
                id="cc-retail-admin-auth"
                heading="Retail: Auth: Admin Login: lands on Dashboard"
                rows={[
                    {
                        action: (
                            <>
                                Identify Admin user in database <br />
                                <code>SELECT email FROM users WHERE role_id = 1 AND is_active = TRUE LIMIT 1;</code>
                            </>
                        ),
                        expected: (
                            <>
                                Returns qualifying user record. <br />
                                Email is recorded for execution.
                            </>
                        ),
                        data: (
                            <code>Table: users (columns: email, role_id, is_active)</code>
                        ),
                    },
                    {
                        action: (
                            <>
                                Look up Admin Vault Password <br />
                                Link: <strong>Product Data Sheet &gt; Admin Vault</strong>
                            </>
                        ),
                        expected: (
                            <>
                                Matching test secret retrieved for standard admin persona.
                            </>
                        ),
                        data: "Product Data Sheet: Admin Credentials Matrix",
                    },
                    {
                        action: (
                            <>
                                Type in field Username = [email from step 1] <br />
                                Type in field Password = [vault password] <br />
                                Click button Sign In
                            </>
                        ),
                        expected: (
                            <>
                                Lands on page:
                                <ul>
                                    <li>URL path: <strong>/admin/dashboard</strong></li>
                                    <li>Document Title: <strong>Admin Dashboard | System Control</strong></li>
                                </ul>
                            </>
                        ),
                        data: (
                            <figure style={{ margin: 0 }}>
                                <img
                                    src="images/lms/checkcase/data/AdminDashboardTarget.png"
                                    alt="Admin Dashboard Target State"
                                    style={{ maxWidth: "100%", borderRadius: "4px", border: "1px solid #cbd5e1" }}
                                />
                                <figcaption style={{ fontSize: "0.8rem", color: "#64748b", marginTop: "0.25rem" }}>
                                    Admin Dashboard Golden State
                                </figcaption>
                            </figure>
                        ),
                    },
                ]}
            />

            <Callout type="tip">
                <strong>Check Case Thought Process:</strong> Logging in as an Admin and reaching the Dashboard is the main goal. But before touching a single field, verify two basic things: an Admin account actually exists, and a valid password is ready to use. Passwords in modern databases are hashed, so looking up plain text in a table is impossible; maintaining working passwords in a centralized Data Sheet is mandatory. Checking <code>role_id = 1</code> in the database confirms the account permissions upfront rather than blindly trusting outdated notes or wasting time on a broken login.
            </Callout>

            {/* SECTION 3: HANDLING RESTRICTED ACCESS */}
            <CourseContent
                heading="Managing Restricted Systems (CRM & Salesforce)"
                headingLevel="h3"
                id="restricted-systems"
            >
                <p>
                    When a team doesn't have direct database access—like in third-party enterprise tools such as Salesforce, Workday, or payment gateways—the Check Case has to bridge that gap cleanly so execution doesn't stall.
                </p>
                <ul>
                    <li><strong>The Info Block:</strong> Add an explicit note in the step stating that direct database access isn't available for that system.</li>
                    <li><strong>Point of Contact (POC):</strong> Name the specific <strong>Role</strong> or person responsible for refreshing or provisioning sandbox records.</li>
                    <li><strong>Living Links:</strong> Link directly to a centralized Data Sheet. When sandbox passwords or customer IDs roll over, updating that single reference document keeps all functional Check Cases running without edits.</li>
                </ul>
            </CourseContent>

            {/* WORKED EXAMPLE 2: RESTRICTED ACCESS CHECK CASE */}

            <CheckCaseTemplate
                id="cc-salesforce-lead-sync"
                heading="CRM: Leads: Inbound Ingestion: syncs webform submissions"
                rows={[
                    {
                        action: (
                            <>
                                Check Lead Persona ID in Data Sheet <br />
                                <em>Note: Third-party CRM lacks direct DB access.</em>
                            </>
                        ),
                        expected: (
                            <>
                                Valid Lead ID selected from current active sandbox batch.
                            </>
                        ),
                        data: (
                            <>
                                Link: <strong>Product Data Sheet &gt; Salesforce Sandbox</strong> <br />
                                POC: <em>SalesOps Administrator (#salesforce-support)</em>
                            </>
                        ),
                    },
                    {
                        action: (
                            <>
                                Type in field Lead Reference = [Lead_ID] <br />
                                Click button Sync Account
                            </>
                        ),
                        expected: (
                            <>
                                Status badge updates to: <hl-green>Synced</hl-green> <br />
                                Banner shows: <em>&ldquo;Lead ingested successfully.&rdquo;</em>
                            </>
                        ),
                        data: (
                            <code>API POST /api/crm/ingest =&gt; 200 OK (payload contains lead_uuid)</code>
                        ),
                    },
                ]}
            />

            <Table
                heading="Data Provision Strategies"
                id="data-strategies"
                headingLevel="h3"
                colorClass="course-color"
                headers={["Method", "Standard Procedure", "Example"]}
                accessors={["method", "procedure", "example"]}
                rows={[
                    {
                        method: "Internal DB Access",
                        procedure: "Provide SQL to locate records matching the test criteria, verifying direct database access.",
                        example: (
                            <code>
                                SELECT email FROM users WHERE status = &apos;active&apos; AND role = &apos;buyer&apos; LIMIT 5;
                            </code>
                        ),
                    },
                    {
                        method: "Restricted Access",
                        procedure: "Link to the living Data Sheet and name the POC responsible for refreshing test records.",
                        example: "Check Salesforce Master Doc for active Lead IDs.",
                    },
                    {
                        method: "Hybrid Setup",
                        procedure: "Query the user via database to make sure it exists, then grab the password from the Data Sheet.",
                        example: (
                            <>
                                Confirm user exists via <code>users WHERE username = &apos;qa_admin_01&apos;</code>; look up credentials in Data Sheet.
                            </>
                        ),
                    },
                ]}
            />


            <PrsnUttar
                heading="Data Criteria Principles"
                id="cc-data-qa"
                qaPairs={[
                    {
                        question: "Why not just write 'Use AdminUser1' if everyone knows that account exists?",
                        answer: "Specifying a static username constitutes blind usage. Specifying the criteria—such as 'a user record with role_id = 1'—identifies the actual architectural requirement. This guarantees the executor verifies the application connects to the correct database table rather than relying on a legacy account that could be deleted or altered next sprint."
                    },
                    {
                        question: "When should an action use a direct SQL query versus a Data Sheet link?",
                        answer: "Use an inline SQL locator for dynamic data discovery within accessible databases to confirm system integration and verify table persistence. Use a centralized Data Sheet for credential vault secrets, API tokens that cannot be queried directly from hashed tables, or systems lacking direct database access."
                    },
                    {
                        question: "What is the procedure when test credentials or records in a Data Sheet expire?",
                        answer: "The Data Sheet is a living operational document. When underlying test environments or passwords rotate, update that single central reference. The functional steps inside the Check Cases remain untouched, eliminating suite-wide maintenance rewrites."
                    },
                    {
                        question: "Is it an operational mistake to list a data setup as 'Unknown'?",
                        answer: "Marking 'Data Setup Unknown' is an honest engineering marker during discovery. It becomes a failure only if left uninvestigated. The POT treats that marker as an active task: inspecting database schemas, reviewing backend pull request diffs, and pairing with developers until the persistence pipeline is mapped and proven."
                    },
                    {
                        question: "Why verify the database state upfront if the login form is going to reject an invalid account anyway?",
                        answer: "Running an upfront SQL query isolates the root cause immediately. If the query returns zero rows, the issue is identified as an unseeded or corrupted database before touching the UI. Without this check, a login failure leads to wasted time debugging the frontend form, the auth service, or the network layer for a simple data omission."
                    },
                    {
                        question: "How does decoupled data prevent parallel automation runs from colliding?",
                        answer: "Hardcoding static accounts causes parallel runners to log into the same user simultaneously, mutating session tokens and generating false failures. Criteria-driven queries allow runners to fetch any available record matching the criteria (or pull dedicated worker personas from the Data Sheet), isolating test executions completely."
                    },
                    {
                        question: "How should an executor handle third-party platforms like Salesforce or Stripe when direct database access is blocked?",
                        answer: "Document an explicit restricted-access note in the Check Case step and reference the Product Data Sheet for sandbox test entities. The Data Sheet provides the designated Point of Contact (role or queue), escalation protocol, and expected response times, ensuring execution does not halt indefinitely."
                    },
                    {
                        question: "What is the rule for deciding whether data setup steps belong inline or in a Data Sheet?",
                        answer: "The Five-Step Threshold: if setting up the required test state takes under five atomic actions, document it directly in the check sequence. If setup requires more than five steps, touches external third-party consoles, or involves complex multi-department provisioning, offload it to the Product Data Sheet to keep the Check Case lean."
                    }
                ]}
            />
        </>
    );
}

export default memo(CCData);