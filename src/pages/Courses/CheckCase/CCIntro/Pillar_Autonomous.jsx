import { memo } from "react";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import Callout from "@/components/Course/Callout";

function PillarAutonomous() {
    const prsnUttarPairs = [
        {
            question:
                "Why avoid linking test cases in sequential chains where one test feeds the next?",
            answer:
                "Linked tests build brittle houses of cards. If Test 1 is supposed to create a user account so Test 2 can edit the profile, a network blip or minor validation issue in Test 1 breaks Test 2 immediately. The profile editing functionality might be running fine, but the chained run blinds the team to it. Making every check self-sustaining means any case can run in any sequence, at any time, on any branch.",
        },
        {
            question:
                "Why eliminate words like 'should see' or 'verify' in step instructions?",
            answer:
                "Words like 'should' express a hope, while 'verify' leaves the actual action up to imagination. Stating explicit present-tense actions ('Click button Save') paired directly with observable system outcomes ('Observe banner Notification: Changes saved') removes ambiguity so anyone executing the run reaches the exact same conclusion.",
        },
        {
            question:
                "Doesn't writing explicit SQL queries or API payloads for test prerequisites slow down authoring?",
            answer:
                "Assuming test data exists is what creates real slowdowns. A note saying 'User has a premium account' leads to broken runs the second a test environment refreshes or test data gets wiped. Providing the exact SQL locator or payload to locate or provision that record guarantees the check can be run immediately by anyone without asking around the team for help.",
        },
        {
            question:
                "How are complicated end-to-end user journeys handled if every check must remain independent?",
            answer:
                "Complex paths get partitioned into distinct logic gates using Fixed Pathing. Breadcrumbs handle navigation to the screen, and the check executes its single atomic flow. Breaking large narratives into independent checks pinpoints the exact gate that breaks when a failure occurs.",
        },
        {
            question:
                "What happens when environment configurations differ across local, staging, and production?",
            answer:
                "Check Cases stay decoupled from environment-specific hostnames, ports, and static credentials. Dynamic variables and test accounts live in centralized data sheets, while the Check Case focuses strictly on the functional flow and system state verifications.",
        },
    ];

    return (
        <>
            <Heading
                heading="Pillar: Autonomy"
                headingLevel="h2"
                id="autonomy-heading"
            />


            <CourseContent
                imageSrc="images/lms/checkcase/intro/PillarOfAutonomy.png"
                imageAlt="Autonomy: Self-Sustaining Technical Manuals"
                id="autonomy-foundations"
                colorClass="lite-blue-r"
                heading="Justified Data Foundations"
            >
                <p>
                    An autonomous Check Case never relies on vague prerequisites or magic
                    records that happen to exist in an environment. The case brings its
                    own grounding into the system.
                </p>

                <p>
                    Every prerequisite requires justified setup. Instead of noting{" "}
                    <em>&quot;User has a premium plan,&quot;</em> the Check Case defines the
                    exact SQL locator or API call needed to fetch or generate that user.
                    Proving the environment state before starting the first interaction
                    ensures that failures reflect real product bugs rather than missing
                    test data.
                </p>

                <Callout type="warning" title="The Dependency Trap" compact>
                    Chained test runs break easily. If Case 1 creates a record for Case 2,
                    a failure in Case 1 blinds every downstream check. That is an unstable
                    chain, not an autonomous suite.
                </Callout>

                <Callout type="info" title="The Operational Contract" compact>
                    In the POT framework, documentation functions as a standalone{" "}
                    <strong>Technical Manual</strong>. Product Belonging settles when a Check
                    Case is authored; Autonomy governs how it is built so it stands entirely
                    on its own feet.
                </Callout>

            </CourseContent>

            <CourseContent
                heading="Binary Execution Syntax"
                id="binary-execution-syntax"
            >
                <p>
                    Autonomy demands clear, binary actions. A Check Case mirrors system
                    logic directly, leaving zero room for guesswork during execution.
                </p>
                <ul>
                    <li>
                        <strong>Binary Directives:</strong> Steps are actionable directives.
                        Actions are performed as written or they are not. Vague instructions
                        like <em>&quot;Check login&quot;</em> are replaced with explicit
                        actions: <code>Type in field Email = [Value]</code> and{" "}
                        <code>Observe Path = /dashboard</code>.
                    </li>
                    <li>
                        <strong>Present-Tense Observations:</strong> Check Cases read like a
                        technical shop manual. Speculative phrasing like{" "}
                        <em>&quot;The user should see&quot;</em> gets cut in favor of direct
                        observations: <code>Observe Modal Title = Welcome</code>.
                    </li>
                    <li>
                        <strong>Physical Precision:</strong> Steps document the direct
                        interface truth: <code>Button Save = Enabled</code> and{" "}
                        <code>Table OrderList displays 1 record</code>.
                    </li>
                </ul>
            </CourseContent>

            <CourseContent
                heading="Fixed Pathing & Repeatability"
                id="fixed-pathing-section"
                colorClass="lite-blue-r"
            >
                <p>
                    Software behaves like a sequence of logic gates. An autonomous check
                    traces one defined, repeatable route.
                </p>
                <ul>
                    <li>
                        <strong>Fixed Pathing:</strong> Unplanned detours are eliminated.
                        Every execution follows the exact same navigation breadcrumbs and
                        manipulates the exact same system controls every run.
                    </li>
                    <li>
                        <strong>Pinpointed Breakages:</strong> Removing external
                        dependencies ensures that when a run fails, the root cause is
                        obvious: the break occurred at the specific action and coordinate
                        under execution.
                    </li>
                </ul>
            </CourseContent>

            <Table
                colorClass="lite-blue"
                heading="Procedural Comparison"
                id="procedural-comparison-table"
                headers={[
                    "Dimension",
                    "Traditional Test Case (TC)",
                    "POT Autonomous Check Case (CC)",
                ]}
                accessors={["dimension", "traditional", "pot"]}
                rows={[
                    {
                        dimension: <strong>Data Setup</strong>,
                        traditional: "Assumed: 'Account exists in system'",
                        pot: "Justified SQL queries or API seed payloads",
                    },
                    {
                        dimension: <strong>Instructions</strong>,
                        traditional: "Narrative: 'Verify user profile updates properly'",
                        pot: "Binary: 'Click button Save => Observe Banner: Saved'",
                    },
                    {
                        dimension: <strong>Dependencies</strong>,
                        traditional: "Chained: Relies on previous tests passing",
                        pot: "Autonomous: Fully independent execution",
                    },
                ]}
            />

            <CourseContent heading="The Core Axiom" id="autonomy-axiom" colorClass="lite-blue-r">
                <Callout type="info" title="The Standard" compact>
                    A Check Case is an autonomous manual. It carries the burden of its own
                    truth from the first setup step to the final verification.
                </Callout>
                <p>
                    Eliminating test codependency turns a fragile suite into a reliable
                    fleet of independent checks. Each case executes on its own schedule,
                    giving engineers clean, repeatable diagnostic signals without
                    troubleshooting phantom data failures.
                </p>
            </CourseContent>

            <PrsnUttar
                id="autonomy-prsn"
                heading="Autonomy"
                headingLevel="h3"
                qaPairs={prsnUttarPairs}
            />
        </>
    );
}

export default memo(PillarAutonomous);