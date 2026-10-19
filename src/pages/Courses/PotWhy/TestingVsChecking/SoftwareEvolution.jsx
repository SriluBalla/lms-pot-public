import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function SoftwareEvolution() {
    const evolutionColumns = [
        {
            title: "The Shifting Delivery Frameworks",
            colorClass: "blue-c",
            content: (
                <ul>
                    <li>
                        <strong>Waterfall:</strong> Six-month phase gates, massive Product Requirements Documents (PRDs), and frozen specification sign-offs.
                    </li>
                    <li>
                        <strong>Agile &amp; Scrum:</strong> Two-week timeboxes, user stories, daily standups, backlog refinement, and burndown velocity charts.
                    </li>
                    <li>
                        <strong>DevOps &amp; CI/CD:</strong> Automated pipelines, containerized environments, trunk-based merging, and continuous deployments.
                    </li>
                    <li>
                        <strong>The Result:</strong> Faster build cycles and continuous deployments, while the fundamental approach to verifying software remains untouched.
                    </li>
                </ul>
            ),
        },
        {
            title: "The Static QA Mandate",
            colorClass: "red-c",
            content: (
                <ul>
                    <li>
                        <strong>Passive note-taking:</strong> Sit in grooming and refinement sessions asking how developers plan to build the feature.
                    </li>
                    <li>
                        <strong>Speculative test writing:</strong> Draft test cases in Jira or TestRail against paper assumptions before code even runs.
                    </li>
                    <li>
                        <strong>Downstream execution:</strong> Wait for a card to land in "Ready for QA," run down the checklist, and stamp it PASS.
                    </li>
                    <li>
                        <strong>Zero product exploration:</strong> Confined strictly to the ticket boundary, blind to cross-system integrity and usability.
                    </li>
                </ul>
            ),
        },
    ];

    return (
        <>
            <Heading
                id="software-evolution-intro"
                heading="SDLC QA Evolution Illusion"
                headingLevel="h2"
            />

            <CourseContent
                id="sdlc-evolution-reality"
                colorClass="lite-blue-r"
                imageSrc="images/lms/pot-why/checking/QA-in-SDLC.png"
                imageAlt="Software delivery models constantly evolving while quality assurance expectations remain static"
                // imagePosition="right"
            >
                <p>
                    Over the past four decades, software delivery methods have been continuously rebranded.
                </p>
                <p>
                    Teams abandoned Waterfall because waiting eighteen months to see working software led to project failures. They adopted Agile and Scrum to iterate faster, introduced SAFe to scale across enterprises, and built automated CI/CD pipelines to deploy code multiple times a day.
                </p>
                <p>
                    Yet across every transition, organizational expectations of the testing role remained largely unchanged.
                </p>
                <p>
                    In Waterfall, testers were handed a 200-page PRD and told: <em>"Read these specifications, write your test cases, and wait six months for code freeze."</em> In Scrum, testers are handed a Jira story and told: <em>"Attend refinement, write your test cases, and wait eight days until the card moves to Ready for QA."</em>
                </p>
                <p>
                    The delivery cycles compressed from months into days, but the underlying habit persisted: <strong>treat QA as a downstream verification step running checks against someone else's paper assumptions.</strong>
                </p>
            </CourseContent>

            <CourseContent
                id="the-ceremony-tax"
                heading="The Ceremony: Test Cases for Phantom Software"
                imageSrc="images/lms/pot-why/checking/TC-tax.png"
                imageAlt="Testers writing test cases for software that does not yet exist"
                colorClass="lite-blue-r"
                headingLevel="h3"
            >
                <p>
                    Watch how an average sprint actually plays out for a tester:
                </p>
                <p>
                    Sprint planning begins. The tester spends hours in backlog refinement listening to product managers explain user stories that lack technical details. The tester asks: <em>"What should happen if the user's session times out here?"</em> The team debates it, adds a quick bullet point to the Acceptance Criteria, and assigns the story five points.
                </p>
                <p>
                    During the first week of the sprint, the tester is expected to look busy. Since there is no working software deployed to test, management expects test cases written in advance. The tester opens Jira or TestRail and begins drafting hypothetical test steps for an interface that does not exist.
                </p>
                <p>
                    By day seven, the developer pushes a branch. The real architecture looks nothing like the grooming notes: field names were altered, endpoint paths changed, and the UI layout shifted to work around an unforeseen framework constraint.
                </p>
                <p>
                    The tester scraps half the pre-written steps and scrambles to execute the rest before the sprint closes. The ceremony required writing the documentation, but <strong>none of that activity involved evaluating how the software actually behaves as a system.</strong>
                </p>
            </CourseContent>

            <Table
                heading="The SDLC Evolution vs. The Unchanged QA Trap"
                headingLevel="h3"
                colorClass="blue"
                headers={[
                    "SDLC Era",
                    "What Changed for Development",
                    "What Remained Static for QA",
                    "The Resulting Blind Spot",
                ]}
                accessors={["era", "devChange", "qaStatic", "blindSpot"]}
                rows={[
                    {
                        era: "Waterfall (1970s - 1990s)",
                        devChange:
                            "Monolithic, sequential phases. Comprehensive upfront architectural and requirement designs.",
                        qaStatic:
                            "Waited for code freeze at the end of the line. Wrote test plans against stale PRD documentation.",
                        blindSpot:
                            "Discovered architectural flaws months too late, when fixing database schemas was cost-prohibitive.",
                    },
                    {
                        era: "Agile & Scrum (2000s - 2010s)",
                        devChange:
                            "Two-week iterative sprints. Direct collaboration, user stories, and fast code branching.",
                        qaStatic:
                            "Waited for tickets to hit 'Ready for QA.' Wrote test cases against isolated story Acceptance Criteria.",
                        blindSpot:
                            "The Ticket Trap: Stories passed isolated checks while cross-service integrations and user journeys broke.",
                    },
                    {
                        era: "DevOps & CI/CD (Present)",
                        devChange:
                            "Continuous integration, automated deployments, containerized microservices, and instant PR merges.",
                        qaStatic:
                            "Expected to automate manual ticket scripts into end-to-end UI suites to maintain pipeline runs.",
                        blindSpot:
                            "Flaky tests, high maintenance overhead, and green pipelines masking deep usability failures.",
                    },
                ]}
            />

            <CourseContent
                id="shift-left-and-pyramid-fallacy"
                heading="The 'Shift-Left' Testing Pyramid Mirage"
                colorClass="lite-blue-r"
                imageSrc="images/lms/pot-why/checking/ShiftLeftChecks.png"
                imageAlt="Shift-Left Testing Pyramid"
                headingLevel="h3"
            >
                <p>
                    To solve delivery bottlenecks, modern engineering leadership introduced <strong>"Shift-Left"</strong> and embraced the classic <strong>Testing Pyramid</strong>.
                </p>
                <p>
                    The concept appears logical on paper: invert the traditional testing model. Push testing all the way to the left of the calendar. Developers write extensive suites of fast, deterministic Unit Checks at the base, followed by API and Integration Checks in the middle, leaving only a slim layer of End-to-End checks at the top.
                </p>
                <p>
                    Teams then use these pyramids to chase a misleading target: <strong>100% test coverage</strong>.
                </p>
                <p>
                    Management looks at a dashboard showing thousands of green automated checks and assumes the product is reliable. But automated unit and integration checks share a common constraint: <strong>they only evaluate what the author already knew to assert.</strong>
                </p>
                <ul>
                    <li>
                        <strong>Unit Checks Verify Syntax, Not Usability:</strong> A unit check confirms that a calculation utility function returns the number <code>42</code> given inputs <code>A</code> and <code>B</code>. It cannot tell you that the UI displaying that number causes severe eye strain, clips off on tablet viewports, or confuses the customer into abandoning the cart.
                    </li>
                    <li>
                        <strong>Integration Checks Verify Contracts, Not Intent:</strong> An API check confirms that <code>POST /api/v1/checkout</code> returns an HTTP <code>200 OK</code> payload. It does not check that the database transaction locked the customer's account, or that the payment gateway dropped the billing address entirely.
                    </li>
                    <li>
                        <strong>The Absence of Exploration:</strong> Shifting everything to automated checks leaves minimal room for actual testing. When leadership assumes automated assertions equal complete product verification, human exploration is deprioritized as an inefficient manual chore.
                    </li>
                </ul>
            </CourseContent>

            <Columns
                id="frameworks-vs-mandate-columns"
                heading="The Delivery Paradox"
                headingLevel="h3"
                colorClass="lite-blue"
                columns={evolutionColumns}
            />

            <Callout type="warning">
                <strong>The Coverage Fallacy:</strong> Achieving 100% test coverage across a testing pyramid does not mean the software is thoroughly tested. It means the system passed 100% of the assumptions pre-programmed into the check suites. Checking verifies explicit rules; testing explores the product to discover unstated risks.
            </Callout>

            <PrsnUttar
                id="prsn-software-evolution"
                heading="Software Evolution & QA Expectations"
                qaPairs={[
                    {
                        question:
                            "Why do organizations maintain the same expectations for QA despite changing SDLC models?",
                        answer:
                            "Because organizations continue to view quality as an administrative safety net rather than an empirical exploration discipline. Whether using Waterfall or two-week sprints, management still looks for someone to sign off on requirements. Treating testers as ticket validators preserves a simple governance checklist, even when it fails to prevent production issues.",
                    },
                    {
                        question: "Is 'Shift-Left' fundamentally flawed?",
                        answer:
                            "No. Developers writing unit checks early to catch syntax errors, logic regressions, and contract breaks is sound engineering. The flaw emerges when teams treat Shift-Left as a replacement for human exploration. Automated unit and component checks verify that code matches a developer's explicit assumptions; they cannot evaluate how the integrated system actually behaves in real-world scenarios.",
                    },
                    {
                        question:
                            "What is the primary danger of relying purely on Testing Pyramid metrics for release readiness?",
                        answer:
                            "A suite of unit and integration checks can pass completely while the integrated application fails the user. Automated checks only evaluate pre-formulated questions. Relying solely on green pipeline metrics creates a false sense of security while ignoring layout failures, session dropouts, and subtle data corruption.",
                    },
                    {
                        question:
                            "How does a Product Owner in Test break free from this cycle?",
                        answer:
                            "A POT steps outside the ticket-checking loop. Instead of spending early sprint days drafting speculative test cases for unbuilt features, the POT prepares foundational assets: database query scripts, seed data, and API collections. Once working software is deployed to a testable environment, the POT conducts deep, open-ended exploration across the full stack evaluating UI usability, network payloads, and database persistence directly.",
                    },
                    {
                        question:
                            "If developers write 100% unit and integration checks, why do we still need human exploration?",
                        answer:
                            "Because automated checks only test what the developer already thought of. A unit test verifies that given input X, the function outputs Y. It has zero eyes, zero common sense, and zero human empathy. It cannot tell you that an on-screen keyboard completely covers the submit button on an actual phone, that a form causes severe cognitive confusion, or that an unannounced network timeout discards checkout cart state without warning.",
                    },
                    {
                        question:
                            "What should a tester actually do during sprint planning if they aren't writing speculative test cases?",
                        answer:
                            "Focus on operational readiness instead of drafting phantom test steps for unbuilt screens. Use that time to inspect database schemas, verify lower-environment configurations, update diagnostic SQL queries, set up reusable seed data, and examine API contracts. When code finally lands in the lower environment, you have all the tools ready to explore the system without delay.",
                    },
                    {
                        question:
                            "Why does management push so hard for 100% test automation over human testing?",
                        answer:
                            "Because management loves green dashboards and predictable numbers. A dashboard showing 4,000 automated checks passing in 3 minutes gives executives a comfortable illusion of safety and speed. It looks efficient on paper, but it only checks known parameters. The moment an unexpected state, race condition, or usability flaw appears, the entire green suite fails to sound the alarm.",
                    },
                    {
                        question:
                            "How does treating the ticket as the sole requirement create the 'Ticket Trap'?",
                        answer:
                            "When a team treats a Jira card as the absolute boundary of work, both developer and tester optimize only for the ticket's explicit bullet points. The developer writes code to fulfill those sentences; the tester checks off those sentences. Both declare success, but nobody tests how the feature impacts adjacent pages, corrupts foreign keys in the database, or disrupts the broader customer journey.",
                    },
                ]}
            />
        </>
    );
}

export default memo(SoftwareEvolution);