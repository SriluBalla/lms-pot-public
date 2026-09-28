import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import HeroTable from "@/components/Course/Table";
import Callout from "@/components/Course/Callout";
import { memo } from "react";

function PillarAutonomous() {
    return (
        <>
            <Heading
                colorClass="white"
                heading="Pillar 2: The Pillar of Autonomy (The How)"
                headingLevel="h1"
                id="pillar-two-autonomy-heading"
            />

            <Callout type="info" title="The Integrate Phase" compact>
                In the POT methodology, documentation is treated as a <strong>Technical Manual</strong>, not a list of assumptions.
                If the first pillar defines <em>when</em> a Check Case is born, the Pillar of Autonomy defines
                <strong> how it is built</strong> to ensure it stands entirely on its own.
            </Callout>

            <CourseContent
                imageSrc={`images/lms/checkcase/intro/PillarOfAutonomy.png`}
                imageAlt="The Pillar of Autonomy: Independent Technical Manuals"
                id="pillar-of-autonomy-section"
                heading="Justified Data Foundations (The Integrate Phase)"
            >

                <p>
                    An Autonomous Check Case does not rely on vague prerequisites or "magic" data that happens to be in the environment.
                    The documentation is grounded in the environment by the case itself.
                </p>

                <Callout type="warning" title="The Dependency Trap" compact>
                    Traditional tests often fail because "Test A" was supposed to create a user for "Test B."
                    If Test A fails, Test B is blinded. This is a <strong>Chain</strong>, not a suite.
                </Callout>

                <p>
                    <strong>The Action:</strong> Every piece of data required is justified through <strong>Setup Queries</strong>.
                    Instead of a prerequisite like <hl-orange>"User has a premium account,"</hl-orange> the case includes the
                    specific <hl-blue>SQL query</hl-blue> or <hl-blue>API call</hl-blue> used to find or create that specific user.
                </p>
                <p>
                    <strong>The Goal:</strong> To prove the environment is suitable for the path <em>before</em> the first step is taken.
                    This ensures failure reflects product logic, not a data mishap.
                </p>
            </CourseContent>

            <CourseContent
                heading="The Binary Execution"
                id="binary-execution-syntax"
            >
                <p>
                    Autonomy requires binary logic. A Check Case mirrors the logic of the application to ensure zero
                    interpretation by the executor.
                </p>

                <ul>
                    <li>
                        <strong>Binary Commands:</strong> Steps are direct commands. You either performed the action
                        exactly as described, or you did not. We replace <hl-orange>"Verify the login works"</hl-orange> with
                        <hl-blue>"Type in field Email = [Value]"</hl-blue> and <hl-green>"Observe URL Path = /dashboard."</hl-green>
                    </li>
                    <li>
                        <strong>The Present Tense:</strong> Check Cases are written exclusively in the present tense—the
                        language of an <strong>Instruction Manual</strong>. We do not say <hl-orange>"The user should see..."</hl-orange>;
                        we state what is <strong>currently observed</strong>.
                    </li>
                    <li>
                        <strong>Inhabitation:</strong> Steps describe the immediate physical reality:
                        <hl-green>"Page loads with 3 sections (Hero, Description, Contact)."</hl-green>
                    </li>
                </ul>
            </CourseContent>

            <CourseContent
                heading="Fixed Pathing and Repeatability"
                id="fixed-pathing-section"
            >
                <p>
                    Software is a series of logic gates; an autonomous case follows one rigid, self-contained structure.
                </p>
                <ul>
                    <li><strong>The Action:</strong> A single, immutable route is established for each case. <strong>Fixed Pathing</strong> ensures deviations are not permitted. The physical movements and data touched must be identical every time.</li>
                    <li><strong>The Goal:</strong> <strong>High-resolution repeatability.</strong> By isolating the path and removing external dependencies, we ensure the breakage point is immediate and undeniable.</li>
                </ul>

                <p>
                    In the POT methodology, the final output is never a simple report or a spreadsheet;
                    it is a <strong>High-Resolution Diagnostic Map</strong>. If the first two pillars
                    ensure the "What" and the "How," the Pillar of The Map defines the
                    <strong> Architecture of Visibility</strong>.
                </p>
                <p>
                    It is designed to provide the maximum understanding of the product’s health with the
                    minimum amount of waste.
                </p>
            </CourseContent>

            <HeroTable
                colorClass="course-color"
                heading="Procedural Comparison"
                id="procedural-differences-table"
                headers={["Feature", "Traditional Test Case (TC)", "POT Autonomous Case (CC)"]}
                accessors={["feature", "traditional", "pot"]}
                rows={[
                    {
                        feature: <strong>Data Setup</strong>,
                        traditional: "Assumed: 'User exists'",
                        pot: "Justified Logic & Setup Queries"
                    },
                    {
                        feature: <strong>Instructions</strong>,
                        traditional: "Narrative: 'Check the UI'",
                        pot: "Binary: 'Observe Element X'"
                    },
                    {
                        feature: <strong>Execution</strong>,
                        traditional: "Dependent (Linked to other tests)",
                        pot: "Autonomous (Self-Sustaining)"
                    }
                ]}
            />

            <CourseContent
                heading="The POT Axiom"
                id="the-pot-axiom-autonomy"
            >
                <Callout type="info" title="The Standard" compact>
                    "A Check Case is an <strong>Autonomous Manual</strong>; it carries the burden of its own truth."
                </Callout>

                <p>
                    By adhering to the Pillar of Autonomy, we standardize the "Human Element." In the POT world,
                    every case is a fleet of <strong>independent sensors</strong> rather than a fragile chain of events.
                </p>

                <p>
                    This transforms the tester from a subjective observer into a <strong>precision engineer</strong>
                    who produces repeatable, undeniable evidence of the product's state.
                </p>
            </CourseContent>

            <PrsnUttar
                heading="Expert Insights: Pillar 2 (Autonomy)"
                id="pillar-2-expert-qacontent"
                qaPairs={[
                    {
                        question: <>Why go through the trouble of making every case autonomous?</>,
                        answer: <>Because codependency is a trap. If Test A must pass for Test B to run, a single bug in A blinds you to B. An autonomous case brings its own Justified Data, allowing you to run any case, in any order, at any time.</>
                    },
                    {
                        question: <>Does present tense really help with autonomy?</>,
                        answer: <>It grounds instructions in the <strong>now</strong>. 'Will see' implies a future result based on a sequence. 'Observe [Object]' is a command for the current state, treating the case as a standalone manual.</>
                    },
                    {
                        question: <>How do I handle complex flows if every case is autonomous?</>,
                        answer: <>Use <strong>Fixed Pathing</strong>. Instead of one giant narrative, break the flow into discrete logic gates. If a step feels like a story, it isn't autonomous yet—break it down until it's just 'What we Observe.'</>
                    }
                ]}
            />
        </>
    );
}

export default memo(PillarAutonomous);