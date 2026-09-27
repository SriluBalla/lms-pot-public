import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import HeroTable from "@/components/Course/HeroTable";
import HeroColumn from "@/components/Course/Columns";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function PhaseTwoGrowth() {
    return (
        <>
            <CourseContent
                colorClass="head-none"
                heading="Phase 2: Growth (The Scale)"
                headingLevel="h1"
                id="phase-2-growth-heading"
            >
            </CourseContent>
            
            <CourseContent
                imageSrc={`images/lms/checkcase/productlife/Phase2.png`}
                imageAlt="Product Growth Phase"
                id="phase-2-growth"
            >
                <p>
                    In the Growth phase, the product has achieved market fit and the focus shifts to 
                    rapid expansion. High development velocity is the priority. In this environment, 
                    the POT acts as an <strong>"Optimizer"</strong> and the <strong>"Stability Advocate."</strong>
                </p>

                <p>
                    To maintain quality without stalling momentum, the POT must transition from 
                    conceptual inputs to <strong>operational and technical artifacts</strong>. 
                    The objective is to identify how the system is scaling and where the "Quality Gap" 
                    is widening as new features are integrated.
                </p>

                <Callout type="info" title="The POT Mission" compact>
                    The objective is to implement "Stability at Speed," ensuring that rapid 
                    feature delivery does not compromise the existing "Golden Path" of the product.
                </Callout>

                <h3>Work Management Tools (Jira, Linear, Trello)</h3>
                <p>
                    The digital backlog serves as the heartbeat of the Growth phase. The POT audits 
                    sprint velocity, ticket churn, and the "Definition of Ready" to identify 
                    bottlenecks. By observing the flow of tickets, the POT can pinpoint areas 
                    where requirements are being "thrown over the wall" without sufficient detail.
                </p>

                <h3>API Specifications (Swagger/OpenAPI)</h3>
                <p>
                    As the system grows, the complexity of service interactions increases. API 
                    documentation provides the "System Contracts" that the POT uses to understand 
                    integration points. This input is critical for scoping tests that validate 
                    communication between front-end interfaces and back-end services.
                </p>

                <h3>Product Roadmap (Mid-Term)</h3>
                <p>
                    The roadmap provides foresight into "Upcoming Collisions." By analyzing 
                    scheduled features, the POT can determine if the current test infrastructure 
                    (e.g., existing Puppeteer suites) is robust enough to support future changes 
                    without massive refactoring.
                </p>

                <h3>Automation Suites & CI/CD Pipelines</h3>
                <p>
                    The existing code-based "Safety Net" is a primary input. The POT reviews 
                    current test coverage and pipeline results to differentiate between reliable 
                    guards and "flaky" tests that provide a false sense of security.
                </p>

                <h3>Source Code & README Files</h3>
                <p>
                    Technical documentation within the repository reveals the "Build Instructions" 
                    and local setup requirements. The POT consumes these to ensure that the 
                    project environment is accessible and that the "Design for Testability" 
                    discussed in Phase 1 has been successfully implemented in the code.
                </p>

                <Callout type="info" title="Information" compact>
                    During Growth, the POT relies on live, version-controlled data. These inputs 
                    allow the POT to move away from "What should be" and focus on "What is currently 
                    being built," facilitating real-time feedback loops.
                </Callout>

            </CourseContent>

            

            <HeroColumn
                heading="Operational Focus in the Growth Phase"
                colorClass="course-color"
                notes={<>The POT identifies where the process breaks under the pressure of speed.
                    <Callout type="tip" title="Output Summary" compact>
                        In this phase, the primary outputs are <strong>Stabilized Regression Suites</strong>, 
                        <strong>Automated Smoke Tests</strong>, and <strong>Optimized Feedback Loops</strong>.
                    </Callout></>}
                columns={[
                    {
                        title: "Flow & Execution Audit",
                        colorClass: "blue-c",
                        content: (
                            <>
                                <ul>
                                    <li>
                                        <strong>Feedback Loop Analysis:</strong> Monitoring the 
                                        time elapsed between code completion and quality 
                                        validation to reduce "Lead Time."
                                    </li>
                                    <li>
                                        <strong>Bottleneck Identification:</strong> Intervening 
                                        when manual sign-offs or unstable environments 
                                        unnecessarily delay the release cycle.
                                    </li>
                                </ul>
                            </>
                        ),
                    },
                    {
                        title: "Regression Strategy",
                        colorClass: "green-c",
                        content: (
                            <>
                                <ul>
                                    <li>
                                        <strong>Golden Path Protection:</strong> Identifying 
                                        the 3–5 critical user flows that must never break 
                                        to maintain business continuity.
                                    </li>
                                    <li>
                                        <strong>Continuous Testing:</strong> Shifting from 
                                        "End-of-Sprint" testing to "In-Sprint" validation 
                                        integrated directly into the developer workflow.
                                    </li>
                                </ul>
                            </>
                        ),
                    },
                ]}
            />

            <HeroTable
                colorClass="course-color"
                heading="Input Audit: Assessing Growth Stability"
                id="growth-artifact-table"
                headers={["Artifact", "Relevance to POT", "Audit Focus"]}
                accessors={["artifact", "relevance", "focus"]}
                rows={[
                    {
                        artifact: "Jira / Backlog",
                        relevance: "Shows current team pulse and velocity.",
                        focus: "Identifying 'Ticket Bloat' and missing Acceptance Criteria.",
                    },
                    {
                        artifact: "API Specs",
                        relevance: "Defines contracts between services.",
                        focus: "Ensuring error handling and data formats remain consistent.",
                    },
                    {
                        artifact: "Mid-Term Roadmap",
                        relevance: "Predicts future technical collisions.",
                        focus: "Aligning test environment readiness with upcoming features.",
                    },
                    {
                        artifact: "CI/CD Pipeline",
                        relevance: "The delivery mechanism for the product.",
                        focus: "Verifying that tests run automatically on every Pull Request.",
                    },
                    {
                        artifact: "README / Repo",
                        relevance: "The technical 'how-to' for the product.",
                        focus: "Ensuring the system is easily reproducible for new team members.",
                    },
                ]}
            />

            <PrsnUttar
                heading="Quick Reference: Navigating Growth Inputs"
                id="growth-input-acquisition"
                qaPairs={[
                    {
                        question: "Who are the primary strategic partners for a POT during the Growth phase?",
                        answer:
                            "The Lead Developer (for technical debt awareness), the DevOps Engineer (for pipeline integration), and Customer Support (for real-world 'noise' and early bug reports).",
                    },
                    {
                        question: "How is the 'Golden Path' identified when joining a team in Growth?",
                        answer:
                            "By cross-referencing the Roadmap with Product Management to determine which flows (e.g., Sign-Up, Payment, Core Action) are the primary drivers of user value and revenue.",
                    },
                    {
                        question: "Why is the Work Management Tool (e.g., Jira) considered a quality input?",
                        answer:
                            "It reveals the maturity of the 'Definition of Done.' If tickets move to 'Testing' without linked requirements or design mocks, it signals a process failure that the POT must address.",
                    },
                    {
                        question: "What is the focus of an 'Operational Audit' in Phase 2?",
                        answer:
                            "The focus is on the efficiency of the delivery pipeline. The POT investigates why code stays 'In Review' or 'In Testing' too long and implements automation to remove those human-dependent bottlenecks.",
                    }
                ]}
            />
        </>
    );
}

export default memo(PhaseTwoGrowth);