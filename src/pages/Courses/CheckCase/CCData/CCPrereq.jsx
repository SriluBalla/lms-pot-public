import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import CheckCase from "@components/lms/CheckCaseTemplate";

function CCPrereq() {
    const constructionPillars = [
        {
            title: "1. The Chronological Pipeline",
            colorClass: "blue-c",
            content: (
                <ul>
                    <li>
                        <strong>Natural functional sequence:</strong> Check Cases mirror real user journeys. Registration feeds Login; Login feeds Account Settings.
                    </li>
                    <li>
                        <strong>Yesterday&apos;s pass is today&apos;s setup:</strong> The verified pass of the preceding check provides the starting foundation for the next, removing redundant setup cycles.
                    </li>
                    <li>
                        <strong>Eliminating duplicate paths:</strong> Auth cookies and DB persistence confirmed in check <code>001</code> do not need to be re-verified in check <code>002</code>.
                    </li>
                </ul>
            ),
        },
        {
            title: "2. Autonomous Relational Locators",
            colorClass: "green-c",
            content: (
                <ul>
                    <li>
                        <strong>Isolated check readiness:</strong> Hotfix and isolated branch verification cannot depend on earlier test runs.
                    </li>
                    <li>
                        <strong>Dynamic DB/API queries:</strong> Queries like <code>SELECT user_id FROM accounts WHERE balance &gt; 500.00 LIMIT 1;</code> locate live, qualified state instantly.
                    </li>
                    <li>
                        <strong>Architectural grounding:</strong> Concrete queries teach the executor which tables and constraints back the feature, connecting the UI action directly to persistence.
                    </li>
                </ul>
            ),
        },
        {
            title: "3. Centralized Complexity Offload",
            colorClass: "purple-c",
            content: (
                <ul>
                    <li>
                        <strong>The 5-Step Rule:</strong> If building a precondition takes under 5 atomic steps, it lives directly inside the check sequence.
                    </li>
                    <li>
                        <strong>Beyond 5 steps:</strong> If setup requires multi-tier provisioning, ERP configurations, or external portals, the check links to the central Product Data Sheet.
                    </li>
                    <li>
                        <strong>Zero documentation debt:</strong> The functional check remains lean, immutable, and protected from maintenance rot.
                    </li>
                </ul>
            ),
        },
    ];

    const consolidatedMatrixRows = [
        {
            scenario: "Admin Role Requirement",
            traditionalTrap: (
                <hl-orange>Prerequisite: User is an Admin.</hl-orange>
            ),
            activeConstruction: (
                <>
                    Heading: <strong>Get Admin Role user</strong>
                    <br />
                    Step: Execute SQL locator to identify <hl-blue>a user where role_id = 1</hl-blue> or run state mutation:
                    <br />
                    <hl-green>UPDATE user_roles SET role_id = 1 WHERE user_id = 1042;</hl-green>
                </>
            ),
        },
        {
            scenario: "Cart Volume Boundaries",
            traditionalTrap: (
                <hl-orange>Prerequisite: Cart contains 100 unique items.</hl-orange>
            ),
            activeConstruction: (
                <>
                    Heading: <strong>Bulk Cart State Setup</strong>
                    <br />
                    Step: <hl-green>Inject atomic API payload or batch seed query into user_session_items</hl-green> to construct 100-item state in milliseconds before executing checkout logic.
                </>
            ),
        },
        {
            scenario: "Positive Balance Criteria",
            traditionalTrap: (
                <hl-orange>Prerequisite: Account balance is $100.</hl-orange>
            ),
            activeConstruction: (
                <>
                    Heading: <strong>Positive Balance Criteria</strong>
                    <br />
                    Step: <hl-green>Set up state via UI</hl-green> or SQL locator to identify/set <hl-green>current_balance &gt; 99.00</hl-green>.
                </>
            ),
        },
        {
            scenario: "Expired Credentials State",
            traditionalTrap: (
                <hl-orange>Prerequisite: Password is expired (&gt;90 days).</hl-orange>
            ),
            activeConstruction: (
                <>
                    Heading: <strong>Expired Credentials State</strong>
                    <br />
                    Step: <hl-green>UPDATE auth_credentials SET password_updated_at = NOW() - INTERVAL &apos;91 days&apos; WHERE user_id = 456;</hl-green>
                </>
            ),
        },
        {
            scenario: "Delinquent / Overdue Ledger",
            traditionalTrap: (
                <hl-orange>Prerequisite: Account is inactive/past due.</hl-orange>
            ),
            activeConstruction: (
                <>
                    Heading: <strong>Delinquent Account Status</strong>
                    <br />
                    Step: Locate user with <hl-blue>status_id = &apos;PAST_DUE&apos;</hl-blue> or <hl-green>trigger billing failure via mock gateway API</hl-green>.
                </>
            ),
        },
        {
            scenario: "Unverified Email Registration",
            traditionalTrap: (
                <hl-orange>Prerequisite: User has not verified email.</hl-orange>
            ),
            activeConstruction: (
                <>
                    Heading: <strong>Pending Activation Persona</strong>
                    <br />
                    Step: Query database to assert <hl-blue>email_verified_at IS NULL</hl-blue> or route verification token through the sandbox mail-capture endpoint documented in the Data Sheet.
                </>
            ),
        },
    ];



    const qaActivePrereq = [
        {
            question:
                "If a feature requires an existing database state, why eliminate the prerequisite section?",
            answer:
                "The starting state is real, but the passive assumption is what fails. Writing 'User is an Admin' leaves execution to chance. When accounts expire or staging resets, execution collapses immediately. A Check Case carries the burden of its own operational truth: every necessary condition must be established as an active, verifiable movement within the check itself.",
        },
        {
            question:
                "What is the structural role of a section heading if it is not acting as a prerequisite?",
            answer:
                "Headings establish functional boundary criteria and declare the scope being exercised. A heading such as 'Admin Role User' or 'Delinquent Account Status' is an architectural anchor. The explicit steps and queries directly beneath prove that state via the database or API before verifying the feature logic.",
        },
        {
            question:
                "Does eliminating prerequisites force every single Check Case to repeat registration from scratch?",
            answer:
                "No. Check Cases are organized chronologically, mirroring the user journey so yesterday's verified pass forms today's starting foundation. When Registration passes, that verified record becomes the direct actor for subsequent checks. Standalone checks executed in isolation construct state via direct SQL locators or API batch payloads rather than redundant UI clicking.",
        },
        {
            question:
                "Why use SQL or API commands to construct state instead of walking through the UI?",
            answer:
                "Relying solely on frontend forms to establish state is slow, brittle, and introduces cascading dependencies. Software state is fully malleable. Direct SQL update commands or API payloads construct conditions like expired tokens, bulk carts, or permission tiers deterministically in milliseconds.",
        },
        {
            question:
                "When should a state setup step be kept inline versus moved to a Product Data Sheet?",
            answer:
                "The 5-Step Rule governs the boundary: if constructing the state takes under five atomic steps, it remains directly inside the Check Case flow. If the setup takes more than five steps, touches third-party systems like Salesforce, or requires specialized administrative consoles, it must be extracted out into the centralized Product Data Sheet.",
        },
    ];

    return (
        <>
            {/* 1. Module Anchor Heading */}
            <Heading
                id="active-state-construction"
                heading="Prerequisites Are Part of Check Case Steps"
                headingLevel="h2"
            />

            {/* 2. Narrative Anchor with Visual Asset */}
            <CourseContent
                id="eliminating-passive-prerequisites"
                colorClass="lite-blue-r"
                imageSrc="images/lms/checkcase/data/Data-Sheets.png"
                imagePosition="right"
                imageAlt="Prerequisites in Check Cases are part of the steps"
            >
                <p>
                    In a Check Case, there is <strong>zero room for passive prerequisites</strong>. Traditional testing treats prerequisites as a convenient hand-wave: test cases open with optimistic statements like <em>&quot;User is an Admin&quot;</em> or <em>&quot;Account balance &gt; $500&quot;</em>. When staging environments reset or test passwords rotate, execution halts immediately while teams waste hours hunting for working accounts on Slack.
                </p>
                <p>
                    The standard requires that every condition necessary for execution be established as a <strong>functional requirement</strong> within the check itself. A Check Case carries the responsibility of its own operational truth. Every condition required to execute is an active, verified requirement within the check itself—built through preceding steps, located dynamically through a database query, or fetched from a dedicated Product Data Sheet.
                </p>
            </CourseContent>

            {/* 3. Operational Pillars */}
            <Columns
                id="state-construction-pillars"
                heading="The Three Pillars of Active State Construction"
                headingLevel="h3"
                colorClass="green"
                columns={constructionPillars}
            />

            <CheckCase
                id="cc-retail-auth"
                heading="Retail: Auth: Admin Login: lands on Dashboard"
                rows={[
                    {
                        action: (
                            <>
                                Get Admin User ID <br />
                                Data Sheet link : Environment - Users
                            </>
                        ),
                        expected: (
                            <>
                                Find a user from section <strong>Admin</strong>
                                <br />
                                Also note down the <strong>Password</strong>

                            </>
                        ),
                        data: (
                            <></>
                        ),
                    },
                    {
                        action: (
                            <>
                                SQL Verify Admin User <br />
                                <code>SELECT * FROM users WHERE email = "Username";</code> <br />
                                Look at coulmn role_id
                            </>
                        ),
                        expected: (
                            <>
                                <code>role_id = 1;</code> <br />
                                This user is an Admin
                            </>
                        ),
                        data: (
                            <>
                                <code>SELECT * FROM user_roles;</code>
                            </>
                        ),
                    },
                    {
                        action: (
                            <>
                                Type in Username and Password <br />
                                Click button Sign in

                            </>
                        ),
                        expected: (
                            <>
                                Lands on page:
                                <ul>
                                    <li>URL path: <strong>/admin/dashboard</strong> </li>
                                    <li>Document Title: <strong>Admin Dashboard | Domain Name</strong>. </li>

                                </ul>
                            </>
                        ),
                        data: (
                            <figure style={{ margin: 0 }}>
                                <img
                                    src="images/lms/checkcase/data/AdminDashboardTarget.png"
                                    alt="Invalid Credentials Error State"
                                    style={{ maxWidth: "100%", borderRadius: "4px", border: "1px solid #cbd5e1" }}
                                />
                                <figcaption style={{ fontSize: "0.8rem", color: "#64748b", marginTop: "0.25rem" }}>
                                    Golden State Dashboard Layout
                                </figcaption>
                            </figure>
                        ),
                    },
                ]}
            />
            <Callout type="tip">
                <strong>Check Case Thought Process:</strong> Logging in as an Admin and reaching the Dashboard is the main goal. But before touching a single field, verify two basic things: an Admin account actually exists, and a valid password is ready to use. Passwords in modern databases are hashed, so looking up plain text in a table is impossible; maintaining working passwords in a centralized Data Sheet is mandatory. Checking <code>role_id = 1</code> in the database confirms the account permissions upfront rather than blindly trusting outdated notes or wasting time on a broken login.
            </Callout>

            {/* 4. Headings as Criteria Anchors */}
            <CourseContent
                id="headings-as-criteria-anchors"
                heading="Headings as Boundary Anchors, Not Prerequisites"
                headingLevel="h3"
                colorClass="lite-blue-r"
            >
                <p>
                    Step headings inside a Check Case—such as <code>### Standard User with Expired Session Token</code> or <code>### Enterprise Admin with Past-Due Billing Flag</code>—might resemble traditional prerequisites on the surface.
                </p>
                <p>
                    They are not prerequisites. Headings inside a Check Case exist strictly to <strong>anchor the functional boundary and criteria</strong>. The heading states why a specific persona or state transition is being exercised. The steps, queries, and API mutations directly beneath that heading immediately prove that condition in the database, execute the atomic interaction, and verify the 360° result across the UI, API, and database layers.
                </p>
            </CourseContent>

            {/* 5. The 5-Step Rule Callout */}
            <Callout type="warning">
                <strong>The 5-Step Rule:</strong> If constructing an environment state requires under five atomic steps, it lives directly inside the chronological sequence of the check. If it takes more than five steps, involves complex multi-department staging, or touches third-party systems, it must be extracted out into the centralized Product Data Sheet to protect the Check Case from functional debt.
            </Callout>

            {/* 6. Consolidated High-Contrast Scenario Matrix */}
            <Table
                id="logic-transformation"
                heading="Passive Assumptions vs. Active Functional Logic"
                headingLevel="h3"
                colorClass="course-color"
                headers={[
                    "Functional Scenario",
                    "Traditional TC (Blocked by Assumptions)",
                    "Check Case (Active Functional Criteria)",
                ]}
                accessors={["scenario", "traditionalTrap", "activeConstruction"]}
                rows={consolidatedMatrixRows}
            />

            {/* 7. Inquiry Dialogue */}
            <PrsnUttar
                id="prsn-active-state-construction"
                heading="Active State Construction Dialogue"
                qaPairs={qaActivePrereq}
            />
        </>
    );
}

export default memo(CCPrereq);