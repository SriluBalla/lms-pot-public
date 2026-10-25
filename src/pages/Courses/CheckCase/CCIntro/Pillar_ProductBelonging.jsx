import { memo } from "react";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Callout from "@/components/Course/Callout";

function PillarProductBelonging() {
    const prsnUttarPairs = [
        {
            question:
                "If acceptance criteria and user stories aren't the final source of truth, what prevents testing from simply accepting whatever the developer wrote, even when the build is broken?",
            answer:
                "Requirements and user stories serve as the flight plan during initial exploration. When code lands, differences between the initial flight plan and actual software behavior are where defects get surfaced and challenged. But authoring a permanent Check Case happens only after those design collisions get sorted out and the behavior stabilizes. A Check Case maps the real territory that landed, not the wish list drawn up weeks earlier in sprint planning.",
        },
        {
            question:
                "Schedules often push for test cases to be written and approved before the sprint even starts. How is holding off until code lands justified?",
            answer:
                "The cost of rework eats up delivery schedules. When test scripts are written against unsettled requirements or Figma mockups, half the sprint gets burned rewriting steps every time a developer tweaks an API payload or changes a button workflow mid-sprint. Exploring while the code churns and locking down the Check Case once functionality settles leaves behind a permanent product asset instead of disposable ticket paperwork.",
        },
        {
            question:
                "If a test script passed in the previous release, why would anyone question whether it is still valid?",
            answer:
                "Passing runs can easily turn into Blind Passes. Software changes constantly—APIs get refactored, validation rules adjust, and workflows shift. If a script passes simply because the selector exists, while the underlying business logic it was meant to guard has completely evolved, that test provides false confidence. Without active gardening, suites collect Blind Cases that pass every morning without guarding live functionality.",
        },
        {
            question:
                "What happens when a legacy feature gets deprecated or completely removed from the product?",
            answer:
                "The corresponding Check Case gets deleted immediately. Keeping old test cases around for features that no longer exist clutters the suite, wastes maintenance time, and confuses incoming engineers. If a feature is dead in the code, its documentation must die with it.",
        },
        {
            question:
                "What is the practical difference between a project-owned test case and a product-owned check case?",
            answer:
                "A project-owned test case is created for a ticket, lives inside a sprint task, and usually gets abandoned the moment the story moves to 'Done.' A product-owned Check Case belongs to the living application architecture. It gets filed under the exact functional module in the Product Map and stays maintained for as long as that feature runs in production.",
        },
    ];

    return (
        <>
            <Heading
                heading="Pillar: Product Belonging"
                headingLevel="h2"
                id="product-belonging-heading"
            />

            <CourseContent
                imageSrc="images/lms/checkcase/intro/Pillar1.png"
                imageAlt="Product Belonging: Living Product Blueprints"
                colorClass="lite-blue-r"
                id="product-belonging-section"
            >
                <p>
                    A Check Case belongs to the running <strong>Product</strong>, not an
                    ephemeral Jira ticket. It serves as a permanent, as-built blueprint of
                    the live software rather than disposable documentation that expires
                    the minute a release goes out the door.
                </p>

                <h3>From Theoretical Wish to Verified Reality</h3>
                <p>
                    Conventional test plans start from a theoretical wish list—Figma
                    mockups, user stories, and acceptance criteria describing how software
                    ought to behave. But during active builds, initial intentions run into
                    database realities, third-party limits, and architecture constraints.
                    What gets planned and what actually survives the build process are
                    rarely identical.
                </p>

                <Callout type="warning" title="The Specification Trap" compact>
                    Requirements go stale fast. Authoring documentation against a ticket
                    before the code runs creates checks against nonexistent systems.
                    Testing must document the living build, not an imagined one.
                </Callout>

                <p>
                    Check Cases document the as-built reality. When a feature runs in the
                    live environment, the Check Case records that ground truth and stays
                    active as long as the feature remains in production.
                </p>

                <h3>The Settled Threshold</h3>
                <p>
                    A baby cannot be weighed before birth. Testing does not guess how
                    code will behave before it exists. Real documentation begins only after
                    reaching the <strong>Settled Threshold</strong>—the point where code
                    churn stops, components integrate, and functionality settles into a
                    reliable baseline.
                </p>
                <p>
                    During exploration, the full stack gets examined: interface controls,
                    API payloads, and database records. Engineering effort stays focused
                    on discovering how the system behaves, avoiding wasted cycles
                    rewriting steps for transient branches that might get scrapped by
                    tomorrow morning.
                </p>

                <h3>Keeping the Suite Lean Through Gardening</h3>
                <p>
                    Software changes continuously; static documentation rots. Keeping
                    documentation tied to the live product requires steady maintenance:
                </p>
                <ul>
                    <li>
                        <strong>Gardening:</strong> When product behaviors change, Check
                        Cases get updated, consolidated, or retired. If a feature gets
                        pulled from production, its Check Case is deleted on the spot.
                    </li>
                    <li>
                        <strong>The Living Map:</strong> Instead of digging through closed
                        sprint tickets to figure out how legacy logic behaves, teams
                        consult the Product Map—the single definitive record of live
                        software behavior.
                    </li>
                </ul>

                <Callout type="info" title="The Standard" compact>
                    Every live production feature needs an explicit home in the Product
                    Map. When a feature cannot find a clear coordinate, the product map
                    itself is incomplete.
                </Callout>
            </CourseContent>

            <CourseContent heading="The Core Axiom" id="the-belonging-axiom"
            colorClass="lite-blue">
                <p>
                    Documentation captures software as it runs on bare metal, not as
                    sketched in sprint backlogs. Grounding verifications in empirical
                    reality turns documentation into an authoritative manual that teams can
                    rely on without second-guessing.
                </p>
                <Callout type="tip" title="Self-Sustaining Standard" compact>
                    Every Check Case stands entirely on its own operational footing,
                    carrying its own verification criteria without leaning on adjacent
                    tests.
                </Callout>
            </CourseContent>

            <PrsnUttar
                id="product-belonging-prsn"
                heading="Product Belonging"
                headingLevel="h3"
                qaPairs={prsnUttarPairs}
            />
        </>
    );
}

export default memo(PillarProductBelonging);