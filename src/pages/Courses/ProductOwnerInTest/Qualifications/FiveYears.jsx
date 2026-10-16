import { memo } from "react";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import Heading from "@/components/Course/Heading";

function FiveYears() {
    const compHeaders = [
        "Technical Dimension",
        "Ticket Inspector (Novice / Task Verifier)",
        "Product Owner in Test (5+ Yrs System Experience)",
    ];

    const compRows = [
        {
            dimension: "System Inspection Boundary",
            novice: "Surface DOM inspection only; inputs and button states.",
            pot: "360° stack evaluation: UI presentation, network payloads, API response schemas, and direct relational database commits.",
        },
        {
            dimension: "Code Change Assessment",
            novice: "Acceptance criteria focus: 'Which UI field or button was modified on this ticket?'",
            pot: "Pull request inspection: diff analysis tracing downstream data pipelines, foreign key updates, and exposed service endpoints.",
        },
        {
            dimension: "Architectural Comprehension",
            novice: "Backend treated as an unexamined black box; relies on pass/fail ticket assertions.",
            pot: "End-to-end component flow mastery: microservice seams, auth token lifecycles, message queues, and persistent table states.",
        },
        {
            dimension: "Diagnostic Capability",
            novice: "Vague reporting: 'Button fails on step 3.'",
            pot: "Isolates the root failure: 'POST /api/v1/orders returns HTTP 500; violates foreign key constraint fk_customer_id on insert.'",
        },
        {
            dimension: "Handling False Passes",
            novice: "Accepts green UI alerts without verifying backend mutations.",
            pot: "Exposes the 'Zombie Pass': identifies green UI alerts paired with silent HTTP 500 errors or dropped database writes.",
        },
    ];

    const experiencePoints = [
        {
            title: "Five-Year Operational Foundation",
            colorClass: "blue-c",
            content: (
                <ul>
                    <li>
                        <strong>Engineering Background:</strong> A minimum of five years
                        within Quality Assurance or Software Development engineering teams.
                    </li>
                    <li>
                        <strong>SDLC Mechanics:</strong> Practical fluency with version
                        control workflows, git branching, CI/CD pipelines, build tagging, and
                        deployment cadences.
                    </li>
                    <li>
                        <strong>Product Mindset:</strong> Prior exposure as a domain expert
                        or product owner is beneficial, but foundational architectural
                        intuition remains the baseline requirement.
                    </li>
                </ul>
            ),
        },
        {
            title: "Architectural & Data Flow Mastery",
            colorClass: "green-c",
            content: (
                <ul>
                    <li>
                        <strong>Component Interaction:</strong> Deep understanding of
                        service-to-service communication across API gateways, event buses,
                        and synchronous REST interfaces.
                    </li>
                    <li>
                        <strong>System Blast Radius:</strong> Ability to predict how schema
                        or code modifications in one service propagate to reporting, billing,
                        or third-party integrations.
                    </li>
                    <li>
                        <strong>Whole-Product Explorator:</strong> Ability to
                        observe the product as an integrated ecosystem, identifying
                        inconsistencies across features, UI components, data patterns,
                        and coding standards.
                    </li>
                </ul>
            ),
        },
    ];

    const qaPairs = [
        {
            question:
                " Why are candidates with SDET or Software Developer backgrounds considered natural fits for the Product Owner in Test role?",
            answer:
                " SDETs and Software Developers are accustomed to working beneath the surface layer of an application. Their experience with codebase structures, database transactions, API contracts, and runtime logs allows them to evaluate software holistically rather than treating the backend as an unexamined black box. That deep technical fluency enables them to uncover masked failures and speak the same architectural language as engineering teams.",
        },
        {
            question:
                " Why does a commercial Product Owner or Scrum Master background seem like a match on paper, yet fall short in practical execution?",
            answer:
                " Commercial Product Owners focus on business value, customer roadmaps, and feature trade-offs, while Scrum Masters manage sprint ceremonies and burndown metrics. Neither role requires daily inspection of database schemas, network payloads, or code diffs. A Product Owner in Test must uncover empirical software truth through technical exploration, a task that cannot be performed without deep systems literacy.",
        },
        {
            question:
                " What prevents a traditional manual QA tester from transitioning seamlessly into a POT role?",
            answer:
                " Traditional QA is often confined to validating acceptance criteria on sprint tickets and checking UI buttons against written requirements. When testing is restricted to surface-level ticket verification, downstream database mutations, unhandled network exceptions, and architectural regressions remain invisible. Moving into a POT role requires expanding from checking cosmetic inputs to auditing the full 360° technical stack.",
        },
        {
            question:
                " Why is five years of QA or Developer experience treated as an absolute baseline rather than an entry-level expectation?",
            answer:
                " Software systems are complex, distributed, and fragile. Intuition regarding edge cases, database locks, silent network failures, and cascade mutations develops only after years of observing real-world production failures. Novice testers easily fall into the trap of superficial UI clicking. A minimum of five years provides the technical depth required to evaluate the entire system.",
        },
        {
            question:
                " Is domain expertise or formal Product Owner certification mandatory before assuming the POT role?",
            answer:
                " Helpful, but not mandatory. Architectural comprehension and technical diagnostics are universal across systems. An experienced practitioner possessing strong technical literacy can decipher data flows, inspect database tables, read API contracts, and master a new product domain within weeks through hands-on system evaluation.",
        },
        {
            question:
                " Why must a POT possess the ability to read code diffs and pull requests if production coding is not required?",
            answer:
                " Inspecting pull requests reveals the actual architectural changes made to the system before deployment. By reading code changes, affected database columns, modified API routes, and altered logic branches are identified immediately. This allows targeted exploration of downstream dependencies that ticket descriptions often omit.",
        },
    ];

    return (
        <>
            <Heading
                id="five-year-exp"
                heading="Five Years Experience in Software Development"
                headingLevel="h2"
            />

            <CourseContent id="experience-overview"
                colorClass="lite-blue-r"
                imageSrc="images/lms/pot/qualification/FiveYears.png"
                imagePosition="right"
                imageAlt="5 years of experince as Software Developer, SDET"

            >
                <p>
                    Leading a product through to production requires proven technical
                    depth and architectural fluency. The Product Owner in Test is not an
                    entry-level role assigned to check boxes against user stories or
                    rely on Jira ticket acceptance criteria. The role requires an
                    experienced practitioner who comprehends software architecture, system
                    design principles, and end-to-end data flow.
                </p>
                <p>
                    When code modifications occur within a service, evaluation is not
                    delayed until an issue ticket is filed. System architecture is
                    evaluated directly, component interactions are inspected across
                    network boundaries, and affected downstream services and database
                    schemas are identified immediately.
                </p>

            </CourseContent>

            <Columns
                id="experience-columns"
                heading="The Foundational Technical Pillars"
                headingLevel="h3"
                colorClass="lite-blue"
                columns={experiencePoints}
            />

            <Table
                id="architecture-comparison-table"
                heading="Architectural Literacy in Daily Operational Practice"
                headingLevel="h3"
                colorClass="lite-blue-r"
                headers={compHeaders}
                accessors={["dimension", "novice", "pot"]}
                rows={compRows}
            />


            <Callout type="warning">
                <strong>The Architectural Reality:</strong> Restricting evaluation to
                the graphical user interface results in verifying only the cosmetic
                surface layer. Systemic integrity requires inspecting where application
                state is transferred, transformed, and persistently stored.
            </Callout>


            <Columns
                id="candidate-roles-columns"
                heading="Candidate Archetypes: Technical Alignment vs. Surface Roles"
                headingLevel="h3"
                colorClass="lite-blue"
                columns={[
                    {
                        title: "Acceptable & Desirable Roles (Dwells Deep in Technology)",
                        colorClass: "green-c",
                        content: (
                            <ul>
                                <li>
                                    <strong>Software Development Engineer in Test (SDET):</strong>{" "}
                                    Possesses proven fluency with underlying system architecture,
                                    test harness engineering, and direct API and database inspection.
                                </li>
                                <li>
                                    <strong>Software Developer / Backend Engineer:</strong>{" "}
                                    Equipped with code-level literacy, pull request diff comprehension,
                                    and direct exposure to data models, transactions, and system boundaries.
                                </li>
                                <li>
                                    <strong>Systems Architect / Platform Engineer:</strong>{" "}
                                    Understands distributed service interactions, event streams,
                                    infrastructure constraints, and end-to-end data pipelines.
                                </li>
                            </ul>
                        ),
                    },
                    {
                        title: "Roles That Appear to Fit But Do Not (Surface-Level Only)",
                        colorClass: "red-c",
                        content: (
                            <ul>
                                <li>
                                    <strong>Traditional Manual QA Tester:</strong> Habituated to
                                    superficial ticket verification, UI-only button checking, and
                                    isolated acceptance criteria validation without backend visibility.
                                </li>
                                <li>
                                    <strong>Agile Product Owner (PO):</strong> Driven by business
                                    roadmaps, stakeholder prioritization, and commercial feature scope;
                                    lacks technical codebase depth and data-layer diagnostic skill.
                                </li>
                                <li>
                                    <strong>Scrum Master / Agile Project Manager:</strong> Focused on
                                    sprint burndown mechanics, velocity, and process ceremonies rather
                                    than runtime binaries, network seams, or database state mutations.
                                </li>
                            </ul>
                        ),
                    },
                ]}
            />

            <PrsnUttar
                id="prsn-experience"
                heading="FIVE Year Experience"
                qaPairs={qaPairs}
            />
        </>
    );
}

export default memo(FiveYears);