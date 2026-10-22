import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function QAPrereqData() {
    const failureDimensions = [
        {
            title: "The Assumption Gap",
            content: (
                <>
                    <p>
                        <strong>The Fiction:</strong> Test cases open with passive preconditions: <em>&quot;User is an Admin&quot;</em>, <em>&quot;Item in stock&quot;</em>, or <em>&quot;Account balance &gt; $500&quot;</em>.
                    </p>
                    <p>
                        <strong>The Breakdown:</strong> The author wrote the case months ago against an ephemeral staging state. When night falls, databases cycle, sessions expire, and test suites hit an unrecoverable dead end before executing step one.
                    </p>
                </>
            ),
        },
        {
            title: "The Tribal Knowledge Tax",
            content: (
                <>
                    <p>
                        <strong>The Fiction:</strong> Generic placeholders like <em>&quot;Use a standard qualifying user&quot;</em> or <em>&quot;Fill in valid tax details&quot;</em>.
                    </p>
                    <p>
                        <strong>The Breakdown:</strong> Engineering momentum evaporates on Slack. Executors spend hours pinging coworkers to ask which magic accounts hold unexpired credentials or which staging records bypass legacy validation rules.
                    </p>
                </>
            ),
        },
        {
            title: "The Hard-Coding Trap",
            content: (
                <>
                    <p>
                        <strong>The Fiction:</strong> Baking concrete test values (<code>admin@company.com</code>, <code>Order #99214</code>, specific GUIDs) directly into test steps.
                    </p>
                    <p>
                        <strong>The Breakdown:</strong> A single password rotation, automated run lockout, or schema migration instantly breaks dozens of test cases across the suite, triggering severe maintenance debt.
                    </p>
                </>
            ),
        },
    ];

    const breakdownRows = [
        [
            "Admin Access & Permissions",
            "Prerequisite: User must be an Admin.",
            "Tester attempts login with an unverified account or gets blocked by multi-tier RBAC (e.g., Tier-1 Support vs. Superadmin).",
            "Half a day lost chasing DevOps or backend engineers on Slack to elevate account permissions.",
        ],
        [
            "Cart Volume Boundaries",
            "Prerequisite: Cart contains 100 unique items.",
            "The tester is expected to click 'Add to Cart' one hundred individual times through the UI before starting the actual checkout check.",
            "Tester burns 30 minutes, gets bored or runs into UI rate limits, adds 5 items instead, and completely invalidates the boundary test.",
        ],
        [
            "Credential Expiration State",
            "Prerequisite: User password is expired (>90 days).",
            "Staging databases undergo frequent rebuilds; no dormant accounts exist untouched for 90 calendar days.",
            "The scenario is marked as 'Blocked' or skipped for entire release cycles, leaving authentication vulnerabilities untested.",
        ],
        [
            "Delinquency & Billing Locks",
            "Prerequisite: Account is past due / billing locked.",
            "Tester has zero visibility into billing engine cron jobs, invoice delinquency intervals, or retry rules.",
            "Tester guesses UI states or fabricates junk ledger rows, corrupting foreign key constraints across the staging database.",
        ],
        [
            "Unverified Email Activation",
            "Prerequisite: User has not clicked activation link.",
            "Tester registers a new account, reflexively clicks the email confirmation out of habit, and burns the throwaway inbox.",
            "Entire setup sequence must restart from scratch with temporary inbox generators, draining testing velocity.",
        ],
        [
            "Positive Credit Balance",
            "Prerequisite: Account balance exceeds $500.",
            "Shared test account had funds depleted by a parallel automation pipeline 10 minutes prior.",
            "False negative logged against the checkout feature when the failure was caused entirely by depleted test balance.",
        ],
    ];

    const hardCodingRows = [
        [
            "Identity & Auth",
            "Type username 'admin_qa@corp.com' and password 'Summer2024!'",
            "A regression runner cycles or locks the account, rendering 50 dependent test cases immediately unexecutable.",
        ],
        [
            "Relational State",
            "Select Order 'ORD-88291' and click Process Refund",
            "The order was refunded during yesterday's test run; database status is already closed, breaking the refund action.",
        ],
        [
            "Environment Routing",
            "Navigate to 'https://staging.internal.app/checkout'",
            "When promoted to UAT, Pre-Prod, or ephemeral preview environments, every hard-coded URL must be manually rewritten.",
        ],
        [
            "Security & PII",
            "Fill Social Security Number '000-12-3456' and DOB '01/01/1980'",
            "Hard-coding synthetic or real identity data into shared tickets introduces data leaks and violates compliance scrubbing.",
        ],
    ];

    return (
        <>
            <Heading
                id="prereq-and-data-traditional-heading"
                heading="Prerequisites and Data in Test Cases"
                headingLevel="h2"
            />

            <CourseContent
                id="traditional-prereq-intro"
                colorClass="lite-blue-r"
                imageSrc="images/lms/checkcase/data/Prereq-DeadEnd.png"
                imagePosition="right"
                imageAlt="Traditional test prerequisites acting as an operational dead end"
            >

                <p>
                    In traditional test case documentation, the <strong>Prerequisites</strong> block is where momentum, velocity, and test suites go to die. Test cases open with passive wishes: <em>&quot;User is an Admin&quot;</em>, <em>&quot;Item is in stock&quot;</em>, or <em>&quot;Balance exceeds $500&quot;</em>.
                </p>
                <p>
                    On paper, these look like organized starting points. In day-to-day office reality, they represent the <strong>Assumption Gap</strong>—passive statements written without actionable instructions explaining how to establish, locate, or verify the required criteria. When staging resets, accounts get demoted, or passwords cycle, execution collapses before the tester touches the feature.
                </p>
                <p>
                    Coupled with passive prerequisites is the <strong>Hard-Coding Trap</strong>: baking static account credentials, fixed primary keys, concrete dates, and raw URLs directly into test steps. Software binaries do not run on wishes, and living suites cannot survive brittle, hard-coded inputs.
                </p>

                <Callout type="warning" title="The Pre-Code Assumption">
                    Traditional test cases were authored directly from paper specifications to prove requirements were met long before working software was built or explored. Authoring verification steps against unbuilt systems relies entirely on speculative assumptions. When documentation precedes empirical observation, the actual runtime behavior—its database persistence, API payloads, and state boundaries—remains completely unknown until running binaries are tested directly.
                </Callout>
            </CourseContent>

            <Columns
                colorClass="red"
                columns={failureDimensions} />

            <Callout type="note" title="Top Real-World Prerequisite Traps">
                Traditional QA leaves preconditions to chance, forcing executors into costly detective work. When a test case assumes state instead of constructing it, teams encounter recurring operational dead ends across core business logic.
            </Callout>

            <Table
                id="traditional-prereq-matrix"
                heading="Top Real-World Prerequisite Traps"
                headingLevel="h3"
                headers={[
                    "Feature Domain",
                    "Passive Prerequisite",
                    "Execution Failure",
                    "Operational Impact",
                ]}
                rows={breakdownRows}
            />

            <Callout type="danger" title="The Prerequisite Trap">
                A prerequisite in a traditional test case is an admission of incomplete work. If software requires a specific state to execute, writing a passive sentence transfers the burden of discovery to the executor. When preconditions rot, testing stalls, false negatives proliferate, and suites are abandoned.
            </Callout>

            <Callout type="warning" title="The Hard-Coding Trap">
                When authors write test cases, literal values from immediate local sessions—explicit customer names, hard-coded database keys, fixed credit card numbers, and static base URLs—are frequently embedded directly into steps. This creates immediate test debt. Steps must define functional behavior and the system logic being verified, not the transient variables used during a single exploratory session.
            </Callout>

            <Table
                id="hardcoding-breakdown-matrix"
                heading="Hard-Coded Anti-Patterns vs. System Breakdowns"
                headingLevel="h3"
                headers={[
                    "Data Dimension",
                    "Hard-Coded in Test Step",
                    "Inevitable System Collapse",
                ]}
                rows={hardCodingRows}
            />

            <Callout type="warning" title="Shared State Contamination in Staging Environments">
                When test suites rely on hard-coded static users like <code>superadmin_test@platform.com</code>, multiple engineers, pipelines, and parallel automation runs compete for the same state. One run changes the role, another cycles the credentials, and a third triggers an unhandled session lockout—destroying test integrity across the entire organization.
            </Callout>

            <CourseContent
                id="cost-of-assumptions-summary"
                heading="⏱️ The Cost of Assumptions"
                colorClass="red"
                headingLevel="h3"
            >
                <p>
                    When traditional QA relies on passive prerequisites and hard-coded values, the organization pays a compounding tax:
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
                    <li><strong>Works on My Machine:</strong> Relying on local cached credentials or cookies that others don't have.</li>
                </ul>
            </CourseContent >

            <PrsnUttar
                id="prsn-traditional-prereq-and-data"
                heading="Prerequisites & Data in Test Cases"
                qaPairs={[
                    {
                        question: "Why do traditional QA teams rely so heavily on prerequisites if they cause this much friction?",
                        answer:
                            "Because writing a passive statement takes five seconds. It shifts the cognitive burden away from the author and dumps it onto whoever executes the test later. Documenting the exact database queries, API setup payloads, or state sequences requires deep technical investigation, which hurried teams skip to hit sprint deadlines.",
                    },
                    {
                        question: "Isn't specifying hard-coded sample data helpful for an executor who doesn't know what to enter?",
                        answer:
                            "Illustrative sample data is useful; binding the test execution to that exact record is destructive. When a test says 'Type John Doe', it must clarify the functional criteria: does the field require arbitrary string input, or must it resolve to an existing active account in the persistence layer? Without criteria, the executor enters raw text blindly.",
                    },
                    {
                        question: "Why does hard-coding staging URLs into test cases create such high maintenance debt?",
                        answer:
                            "Modern software runs across multiple environments: local development hosts, feature branch preview URLs, QA sandboxes, UAT, and staging. Hard-coding a static URL forces teams to either rewrite dozens of test cases when targeting a different environment or limit execution strictly to a single, fragile endpoint.",
                    },
                    {
                        question: "What is the difference between an assumption and an active precondition?",
                        answer:
                            "An assumption hopes the environment is already in the right state ('User must have a verified card'). An active precondition deterministically engineers or locates that state ('Execute SQL locator to fetch an account with payment_method_status = ACTIVE, or trigger mock card endpoint before asserting').",
                    },
                    {
                        question: "How do passive prerequisites contribute to flaky automated test pipelines?",
                        answer:
                            "Automated scripts do not have common sense. If a script opens an assumed admin account that was locked five minutes earlier by a parallel run, the script fails immediately on line one. The dashboard flashes red, engineering time is wasted debugging the failure, and trust in the suite degrades—even though the underlying application feature was working.",
                    },
                    {
                        question: "If a test requires an account with an expired password, how else can it be run without waiting 90 calendar days?",
                        answer:
                            "Software state is malleable. Instead of waiting 90 real days for an account to age naturally or skipping the test case because staging accounts are fresh, the state is actively constructed via direct persistence mutation—executing an SQL UPDATE to shift the credential timestamp back 91 days in milliseconds.",
                    },
                    {
                        question: "Why does using a single shared admin account across a team cause state collision?",
                        answer:
                            "Shared accounts suffer from data collisions. When multiple testers or automated regression runners use the same static credentials concurrently, one process changes permissions, another triggers a session invalidation, and a third alters the profile—causing unpredictable false negative failures across all active runs.",
                    },
                    {
                        question: "Why are requirements specifications inadequate as the primary source for writing test prerequisites?",
                        answer:
                            "Requirements capture human aspirations on paper before software is built or explored. They describe ideal happy paths but fail to define real runtime behavior: database table constraints, session timeout mechanics, RBAC permission tier IDs, or cascade delete rules. Writing preconditions against unbuilt systems produces purely speculative documentation.",
                    },
                    {
                        question: "What makes hard-coding database primary keys or IDs into test steps an anti-pattern?",
                        answer:
                            "Primary keys and GUIDs are transient and environment-specific. Order #99214 or Customer ID 402 may exist in one local database snapshot, but will not exist on a newly seeded QA container or upgraded staging database. Hard-coding the ID ties the test case to an ephemeral state that breaks the moment the environment is refreshed.",
                    },
                    {
                        question: "How does the tribal knowledge tax affect velocity when onboarding new engineers?",
                        answer:
                            "When test suites rely on vague terms like 'standard user' and lack explicit data criteria, new engineers cannot execute independently. Hours are lost waiting for senior team members on Slack to explain which unwritten credentials work, which flags bypass billing locks, and which accounts are safe to touch.",
                    },
                ]}
            />
        </>
    );
}

export default memo(QAPrereqData);