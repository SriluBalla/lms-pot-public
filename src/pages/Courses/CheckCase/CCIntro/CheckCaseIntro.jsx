import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function CheckCaseIntro() {
    return (
        <>
            {/* 1. The Philosophical Foundation */}
            <CourseContent
                imageSrc={`images/lms/checkcase/intro/CheckvsTest.png`}
                imageAlt="Checking vs Testing"
                heading="The Philosophy: Testing vs. Checking"
                id="testing-vs-checking"
            >
                <p>
                    In the POT methodology, we define a strict boundary between two activities:
                    <strong> Anything scripted is a check; only humans can TEST.</strong>
                </p>

                <p>
                    <strong>Testing</strong> is a human-centric investigation into <em>how</em> a system works.
                    It requires intuition and the ability to "inhabit" a feature to uncover real-world behavior.
                    Only a human can challenge assumptions and navigate the "Settled Threshold" to discover how a system truly functions.
                </p>

                <p>
                    Once the human has mapped the system's reality, they identify the most
                    <strong> efficient way to CHECK</strong> that function's state. This is where
                    investigation ends and <strong>preservation</strong> begins.
                </p>

                <Callout type="info" title="Why it's called a 'Check Case'" compact>
                    We move away from "Test Cases" because the <em>test</em> (discovery) has already happened.
                    A <strong>Check Case</strong> is the high-precision artifact left behind to verify that the matured reality remains intact.
                </Callout>

                <Callout type="tip" title="Real-World Application" compact>
                    If you are following a script, you are a "checker." If you are breaking boundaries to
                    define that script, you are a <strong>Tester</strong>.
                </Callout>
            </CourseContent>

            {/* 2. Defining the Artifact */}
            <CourseContent
                heading="The High-Standard Artifact"
                id="check-case-definition"
            >
                <p>
                    While the industry uses "Test Case" as a generic catch-all, that term lacks the resolution
                    required for modern engineering. The POT methodology utilizes the <strong>Check Case (CC)</strong>.
                </p>

                <p>
                    A Check Case is the <strong>preservation of matured system knowledge</strong>. It
                    represents the "As-Built" state of the product—the definitive technical manual
                    for how the software actually behaves in the wild.
                </p>

                <Callout type="info" title="Precision Over Volume" compact>
                    Check Cases are <strong>not</strong> interchangeable with Test Cases. One is for discovery;
                    the other is for <strong>permanence</strong>.
                </Callout>
            </CourseContent>

            <CourseContent
                heading="The Three Pillars of Check Case"
                id="three-pillars-check-case"
            >
                <p>
                    In the POT methodology, we do not settle for "good enough" documentation.
                    A Check Case must meet a rigorous architectural standard. These are the
                    <strong> Three Pillars of Truth</strong>—the non-negotiable requirements
                    that separate a Check Case from a standard test script.
                </p>

                <p>
                    This pillar represents the most significant shift in mindset. We are moving
                    from being <strong>Project workers</strong> (who clear tickets) to
                    <strong>Product governors</strong> (who maintain the system blueprint).
                </p>
            </CourseContent>
            {/* 3. The Comparison Table */}
            <HeroTable
                colorClass="course-color"
                heading="Evolution of Efficiency: Traditional TC vs. POT Life Cycle"
                id="lifecycle-comparison-table"
                headers={["Phase", "Traditional TC Approach", "POT Life Cycle Approach"]}
                accessors={["phase", "traditional", "pot"]}
                data-testid="hero-table--lifecycle-comparison"
                rows={[
                    {
                        phase: <strong>Start</strong>,
                        traditional: "Writing from a Jira ticket—documenting a theoretical 'wish list' before the code even exists.",
                        pot: "Exploring live, settled code—documenting the 'As-Built' reality after the Settled Threshold is reached."
                    },
                    {
                        phase: <strong>Structure</strong>,
                        traditional: "A flat, unorganized list of 'tests' that becomes difficult to navigate as the project grows.",
                        pot: "Designing a categorized architecture where every CC has a logical home within the product hierarchy."
                    },
                    {
                        phase: <strong>Data</strong>,
                        traditional: "'User exists' (Assumption). Relies on 'magic' data being present in the environment.",
                        pot: "Integrating justified setup logic. Every prerequisite is grounded with specific queries and explanations."
                    },
                    {
                        phase: <strong>Maintenance</strong>,
                        traditional: "'If it's not broke, don't touch it.' Results in massive documentation debt and outdated scripts.",
                        pot: "Continuous Gardening. Revising, merging, and pruning to keep the suite lean, honest, and high-speed."
                    },
                    {
                        phase: <strong>Result</strong>,
                        traditional: "A simple Pass/Fail report that tells you what broke, but rarely explains 'why' or 'where' it fits.",
                        pot: "A high-resolution Map of the entire product with immediate diagnostic power for any regression issue."
                    }
                ]}
            />

            {/* 4. The Critique (Consolidated) */}
            <CourseContent
                imageSrc={`images/lms/checkcase/intro/CCIntro.png`}
                imageAlt="Test Case vs Check Case"
                heading="The Critique: Why Traditional TCs Fail"
                colorClass="drawback"
                id="critique-section"
            >
                <p>
                    In most environments, <strong>Test Cases (TCs)</strong> are treated as disposable artifacts—born in a ticket,
                    living for a sprint, and eventually left to rot in a "Regression Suite" that no one trusts.
                    This creates <strong>Documentation Debt</strong>.
                </p>

                <h3>The Requirement Trap</h3>
                <p>
                    Documentation authored against a PRD or Figma file <em>before</em> code exists is a record of
                    <strong> intent</strong>, not reality. When development pivots mid-sprint, legacy documentation
                    becomes an immediate inaccuracy. You end up testing "ghosts."
                </p>
                <Callout type="tip" title="The POT Standard" compact>
                    We do not document intentions. A Check Case is only codified once the software has reached its actual state.
                </Callout>

                <h3>The Release Expiry & "Zombie TCs"</h3>
                <p>
                    Traditional TCs are transactional and tied to a release version. Once deployed, the documentation is
                    considered "done." But features evolve; transactional cases quickly become <strong>"Zombie TCs"</strong>—scripts
                    that pass but no longer reflect the current truth of the product.
                </p>
                <Callout type="tip" title="The POT Standard" compact>
                    Documentation is a permanent asset. If a feature exists in the product, a corresponding Check Case
                    must exist in the suite.
                </Callout>

                <h3>The Gatekeeper Burden</h3>
                <p>
                    Traditional QA is often a "gate," creating a binary Pass/Fail mentality that offers zero insight into overall health.
                    The POT provides <strong>Visibility</strong>. We move from being a hurdle to clear to being providers
                    of a high-resolution map.
                </p>

                <Callout type="danger" title="The Result: Documentation Debt">
                    When documentation is born from a "wish list" and expires at release, it becomes a liability.
                    In POT, documentation is a <strong>continuous loop of knowledge management</strong> to keep the suite lean and honest.
                </Callout>
            </CourseContent>

            <HeroTable
                colorClass="course-color"
                heading="The Requirement Trap vs. The Product Belonging Solution"
                id="requirement-trap-vs-solution"
                headers={["Feature", 'The "Requirement" Trap (TC)', "The Product Belonging Solution (CC)"]}
                accessors={["feature", "trap", "solution"]}
                rows={[
                    {
                        feature: <strong>Focus</strong>,
                        trap: "Documenting Intent: Based on PRDs/Figma. Pivots lead to immediate inaccuracy.",
                        solution: "Documenting Reality: Based on observation. Only what actually landed is recorded."
                    },
                    {
                        feature: <strong>Lifespan</strong>,
                        trap: "Release Expiry: Tied to a sprint. Documentation drifts as soon as the release is out.",
                        solution: "Living Lifecycle: Tied to the product. Merged and pruned to maintain an honest state."
                    },
                    {
                        feature: <strong>Ownership</strong>,
                        trap: "Transactional: Focus is purely on clearing a hurdle (Pass/Fail) for a short-term goal.",
                        solution: "Architectural: Focus is on maintaining the 'As-Built' blueprint as a permanent knowledge asset."
                    }
                ]}
            />

            {/* 5. Expert Insights */}
            <PrsnUttar
                heading="Expert Insights: The Reality Check"
                id="critique-qa"
                qaPairs={[
                    {
                        question: <>If a script can't 'test,' why do we automate so much?</>,
                        answer: (
                            <>
                                We automate <strong>checks</strong> to free up humans to <strong>test</strong>.
                                A machine is perfect for verifying that 1+1 still equals 2. A human is required
                                to find out if 1+1 is what the user actually needs.
                            </>
                        ),
                    },
                    {
                        question: <>If I don't write tests against requirements, how do I find bugs?</>,
                        answer: (
                            <>
                                Use requirements to challenge the build during the <strong>Exploration Phase</strong>.
                                But don't <em>codify</em> the Check Case until behavior is settled.
                                We document the landing, not the flight plan.
                            </>
                        ),
                    },
                    {
                        question: <>Why 'Zombie TCs'? If they passed once, aren't they still valid?</>,
                        answer: (
                            <>
                                A 'Pass' is a snapshot, but code is a river. Many scripts pass for versions of
                                features that no longer exist; they look alive but are dead to the actual product state.
                            </>
                        ),
                    }
                ]}
            />
        </>
    );
}

export default memo(CheckCaseIntro);