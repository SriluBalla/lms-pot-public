import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Callout from "@/components/Course/Callout";
import { memo } from "react";

function PillarProductBelonging() {
    return (
        <>

            <CourseContent
                colorClass="head-color"
                heading="Pillar 1: Product Belonging (The When & Where)"
                headingLevel="h1"
                id="pillar-one-product-belonging-heading"
            >

            </CourseContent>

            {/* Pillar 1 Detail Section */}
            <CourseContent
                imageSrc={`images/lms/checkcase/intro/Pillar1.png`}
                imageAlt="Pillar 1: Product Belonging"
                id="pillar-one-product-belonging"
            >
                <p>
                    In the POT methodology, a Check Case is an artifact of the <strong>Product</strong>, not the Project.
                    It belongs to the permanent "As-Built" blueprint of the software, rather than a temporary Jira ticket.
                </p>

                <h3>The Philosophical Shift: From "Wish" to "Fact"</h3>
                <p>
                    Traditional documentation is born from a theoretical "wish list"—the PRD or Figma file describing how software <em>should</em> behave.
                    In the POT world, we recognize that what is planned and what survives the build process are often two different things.
                </p>

                <Callout type="warning" title="The Reality" compact>
                    Requirements are often outdated by the time code is merged. If you write documentation based on a requirement, you are essentially documenting a <strong>"ghost."</strong>
                </Callout>

                <p>
                    <strong>The Action:</strong> We document the "As-Built" reality. A Check Case is an asset of the software itself.
                    It remains as long as the feature exists in the product, documenting the truth of the live system.
                </p>

                <h3>The "Post-Observation" Rule</h3>
                <p>
                    <strong>You cannot weigh a baby before it is born.</strong> In the POT methodology, you do not "predict" the software;
                    you codify its reality. Documentation begins only after the <strong>Settled Threshold</strong> is reached—the
                    point where volatility ends and behavior becomes the standard.
                </p>

                <p>
                    <strong>The Action:</strong> The POT explores the product in its real environment—investigating code, databases,
                    and UI quirks—to understand exactly <em>how</em> a feature works.
                </p>

                <p>
                    <strong>The Efficiency:</strong> We do not waste engineering effort on a version of a feature that might not survive the week.
                    By waiting for the Settled Threshold, we eliminate the need to constantly rewrite documentation during development pivots.
                </p>

                <h3>Reality-Based Documentation (The Living Blueprint)</h3>
                <p>
                    A Check Case is a living entity. To maintain Product Belonging, the documentation must follow the same life cycle
                    as the software itself through two core practices:
                </p>
                <ul>
                    <li><strong>Gardening:</strong> If the "Product Truth" changes, the CC is updated. If a feature is removed from the product, the CC is deleted.</li>
                    <li><strong>The Source of Truth:</strong> Instead of hunting through old Jira tickets for legacy logic, stakeholders consult <strong>The Map</strong>—the only place where software behavior is codified with 100% accuracy.</li>
                </ul>

                <Callout type="info" title="The POT Standard" compact>
                    "If a feature exists in the product, it must have a home in the documentation."
                </Callout>
            </CourseContent>

            <CourseContent
                heading="The POT Axiom"
                id="the-pot-axiom"
            >
                <blockquote>
                    "We don't document ghosts; we document the land as it stands."
                </blockquote>

                <p>
                    This transforms documentation from a chore into a strategic asset that explains exactly how the gears of the product turn.
                    When your documentation is grounded in reality rather than intent, you don't just "report" on the product—you own the knowledge of it.
                </p>

                <p>
                    In the POT methodology, documentation is treated as a <strong>Technical Manual</strong>, not a list of assumptions.
                    If the first pillar defines <em>when</em> a Check Case is born, the Pillar of Autonomy defines how it is built to ensure it stands entirely on its own.
                </p>

                <Callout type="tip" title="The Goal: Zero Dependency" compact>
                    The objective is the elimination of dependency: every Check Case carries the burden of its own truth.
                </Callout>
            </CourseContent >

            <PrsnUttar
                heading="Expert Insights: Pillar 1"
                id="pillar-1-expert-qacontent"
                qaPairs={[
                    {
                        question: "If I'm not using the requirements as my source of truth, aren't I just testing whatever the developer built, even if it's wrong?",
                        answer: "You use the PRD to challenge the build during the exploration phase—that’s where you find bugs! But you don't codify a Check Case until the conflict is resolved. A Check Case is a map of the territory, not a drawing of what we hope the territory looks like."
                    },
                    {
                        question: "My manager expects to see a list of Test Cases in Jira before the sprint starts. How do I explain the delay?",
                        answer: "Explain the cost of rework. Traditional TCs have a high decay rate because requirements shift. Tell them: 'I am using the sprint to explore and stabilize. Once we reach the Settled Threshold, I will deliver a high-precision blueprint that is a permanent asset, not a disposable ticket.'"
                    },
                    {
                        question: "Why 'Zombie TCs'? If they passed once, aren't they still valid?",
                        answer: "A 'Pass' is a snapshot, but code is a river. People run tests written for versions of features that no longer exist. They look alive because the script passes, but they are dead to the actual product state. A Check Case must be 'Gardened' or it becomes a liability."
                    }
                ]}
            />
        </>
    );
}

export default memo(PillarProductBelonging);