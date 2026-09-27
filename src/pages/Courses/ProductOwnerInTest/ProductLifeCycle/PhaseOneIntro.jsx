import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import HeroTable from "@/components/Course/HeroTable";
import HeroColumn from "@/components/Course/Columns";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function PhaseOneIntro() {
    return (
        <>
            <CourseContent
                colorClass="head-none"
                heading="Phase 1: Introduction (The Greenfield)"
                headingLevel="h1"
                id="phase-1-introduction-heading"
            >
            </CourseContent>
            <CourseContent
                imageSrc={`images/lms/checkcase/productlife/Phase1.png`}
                imageAlt="Product Introduction Phase"
                id="phase-1-introduction"
            >
                <p>
                    At this stage, the product is a hypothesis. Teams work to prove that
                    a proposed solution addresses a validated market problem. In this
                    pre-code environment, the POT acts as the <strong>"First User"</strong>
                    and the <strong>"Logic Gatekeeper."</strong>
                </p>

                <p>
                    To operate effectively during the Introduction phase, the POT must consume specific
                    high-level artifacts. The objective is not to "pass or fail" these documents,
                    but to identify <strong>ambiguity</strong> and logical gaps that could lead to
                    development friction.
                </p>

                <Callout type="info" title="The POT Mission" compact>
                    The objective is to synthesize scattered ideas into a testable reality,
                    ensuring that the first line of code is written against clear,
                    objective Success Criteria.
                </Callout>

                <h3>Project Charter and Vision</h3>
                <p>
                    The Project Charter defines the "North Star" of the product. The POT audits this
                    to ensure the proposed technical scope remains aligned with the core business goals.
                    The primary focus is to determine if the team is over-engineering a solution (e.g.,
                    building a "Ferrari" when the Charter calls for a "Bicycle").
                </p>

                <h3>Lean Canvas</h3>
                <p>
                    The Lean Canvas provides the problem-to-solution mapping. By analyzing this, the
                    POT confirms that the testing focus remains on the actual problem being solved
                    rather than just the peripheral features. This ensures that quality efforts
                    are applied to the areas of highest business value.
                </p>



                <h3>User Story Maps</h3>
                <p>
                    Story maps visualize the "skeleton" of the product journey. The POT reviews
                    these to identify missing steps or "holes" in the user path. For example, a
                    map might detail the Sign-Up process but overlook the critical "Forgot Password"
                    or "Account Recovery" logic required for a complete system.
                </p>

                <h3>Figma and High-Fidelity Mocks</h3>
                <p>
                    Visual prototypes demonstrate the intended interface and user flow. The POT
                    interrogates these mocks to ensure the UI supports the underlying business rules.
                    The goal is to verify that if a user clicks a "Submit" button, the system’s
                    next state is clearly defined and logically consistent.
                </p>

                <h3>Tech Spikes and Architecture Decision Records (ADRs)</h3>
                <p>
                    These documents detail the technical foundation, such as the choice to use
                    Supabase for authentication. The POT analyzes these to assess "Design for
                    Testability." This involves determining if the chosen architecture allows
                    for necessary testing capabilities, such as easy data seeding or mocking
                    of third-party services.
                </p>

                <Callout type="info" title="Information" compact>
                    The POT does not consume these artifacts for documentation's sake. They are
                    used as primary inputs to build a mental model of the system before it exists
                    in code, allowing for the prevention of defects at the most cost-effective stage.
                </Callout>

            </CourseContent>



            <HeroColumn
                heading="Operational Focus in the Introduction Phase"
                colorClass="course-color"
                notes={<>The POT focuses on auditing the communication of intent rather than verifying code execution.
                    <Callout type="tip" title="Output Summary" compact>
                        In this phase, the primary outputs are <strong>Refined User Stories</strong>,
                        <strong>Edge Case Documentation</strong>, and <strong>Unified Success
                            Criteria</strong>.
                    </Callout></>}
                columns={[
                    {
                        title: "Observation & Intervention",
                        colorClass: "blue-c",
                        content: (
                            <>
                                <ul>
                                    <li>
                                        <strong>Observation:</strong> Attendance in "Three Amigos"
                                        sessions to monitor the transfer of requirements between
                                        Product and Engineering.
                                    </li>
                                    <li>
                                        <strong>Intervention:</strong> Identifying "What about...?"
                                        scenarios (e.g., unverified email flows) to define edge-case
                                        logic before development begins.
                                    </li>
                                </ul>
                            </>
                        ),
                    },
                    {
                        title: "Process Improvement",
                        colorClass: "green-c",
                        content: (
                            <>
                                <ul>
                                    <li>
                                        <strong>Definition of Ready:</strong> Establishing
                                        standards to prevent stories from entering development
                                        without testable criteria.
                                    </li>
                                    <li>
                                        <strong>Success Modeling:</strong> Aligning stakeholders
                                        on a shared understanding of what constitutes a "finished"
                                        feature.
                                    </li>
                                </ul>
                            </>
                        ),
                    },
                ]}
            />

            <HeroTable
                colorClass="course-color"
                heading="Artifact Audit: Reducing Ambiguity"
                id="intro-artifact-table"
                headers={["Artifact", "Relevance to POT", "Audit Focus"]}
                accessors={["artifact", "relevance", "focus"]}
                rows={[
                    {
                        artifact: "Project Charter / Vision",
                        relevance: "Defines the high-level goal.",
                        focus: "Ensuring the scope matches the stated business objective.",
                    },
                    {
                        artifact: "Lean Canvas",
                        relevance: "Defines the problem/solution fit.",
                        focus: "Confirming tests focus on solving the actual problem.",
                    },
                    {
                        artifact: "User Story Maps",
                        relevance: "Maps the intended user journey.",
                        focus: "Identifying missing steps (e.g., Forgot Password flows).",
                    },
                    {
                        artifact: "Figma / Mocks",
                        relevance: "Visualizes the interface logic.",
                        focus: "Verifying the UI supports the underlying business rules.",
                    },
                    {
                        artifact: "Tech Spikes / ADRs",
                        relevance: "Details the technical foundation.",
                        focus: "Assessing system 'Testability' (e.g., Data Seeding capability).",
                    },
                ]}
            />

            <PrsnUttar
                heading="Quick Reference: Acquiring Product Knowledge and Inputs"
                id="pot-input-acquisition"
                qaPairs={[
                    {
                        question: "If joining during the 'Introduction' phase, where can the initial product logic be found?",
                        answer:
                            "The primary inputs are conceptual artifacts. One should request the Project Charter, the Lean Canvas, and high-fidelity Figma mocks. These reveal the intended problem-solution fit and the 'Invisible Scope' that has not yet been codified.",
                    },
                    {
                        question: "In a 'Growth' phase environment, how does a POT identify the current priority and velocity?",
                        answer:
                            "One must audit the Work Management Tool (such as Jira or Linear). By reviewing the Backlog and the 'Definition of Ready' for active Epics, the POT identifies what is currently being built and where the team’s delivery bottlenecks exist.",
                    },
                    {
                        question: "What technical inputs are essential for understanding the system architecture in the 'Growth' or 'Maturity' phases?",
                        answer:
                            "Access to API Specifications (Swagger/OpenAPI), Entity Relationship Diagrams (ERDs) for database schema, and existing README files in the source code repository provides the 'Technical Truth' of how services interact.",
                    },
                    {
                        question: "When a product is in 'Maturity,' how is actual user behavior identified to inform testing scope?",
                        answer:
                            "The POT should request access to Production Telemetry. This includes Error Logs (Sentry/Loggly) to see what is failing for users, and Analytics (Amplitude/Mixpanel) to identify the 'High Traffic' paths that require the most rigorous regression testing.",
                    },
                    {
                        question: "During the 'Decline' or 'Sunset' phase, where is the most critical information regarding legacy risks found?",
                        answer:
                            "The focus shifts to the Legacy Bug Backlog and Third-Party Integration Contracts. One must also identify the 'Knowledge Anchors'—Subject Matter Experts (SMEs) who retain the tribal knowledge of system quirks not documented in current files.",
                    },
                    {
                        question: "What is the best way to extract 'Invisible Scope' from a team during any phase?",
                        answer:
                            "By facilitating or observing 'Three Amigos' sessions. This allows the POT to hear the verbal exchange between Product, Design, and Engineering, which often reveals assumptions that are missing from written tickets or documents.",
                    }
                ]}
            />


        </>
    );
}

export default memo(PhaseOneIntro);