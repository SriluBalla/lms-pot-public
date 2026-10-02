import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function RetrospectiveGraveyard() {
    return (
        <>
            <CourseContent
                heading="The Retrospective Graveyard"
                id="retrospective-graveyard"
            >
                <section aria-labelledby="retrospective-graveyard">
                    <h3>The Agile Concept: The Retrospective</h3>
                    <p>
                        The <strong>Retrospective</strong> is the final event in a Sprint. It is a dedicated, safe space for the Scrum Team to inspect itself and create a plan for improvements to be enacted during the next Sprint.
                    </p>
                    <p>
                        <strong>What Agile Intended:</strong> The fundamental purpose of the Retrospective is <strong>empirical process control</strong> and <strong>continuous improvement</strong>. It embodies the principle: *At regular intervals, the team reflects on how to become more effective, then tunes and adjusts its behavior accordingly.* It requires that the team has the <strong>authority and autonomy</strong> to implement the changes they identify.
                    </p>
                </section>
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/other-topics/agile-stories/CC-RetrospectiveGraveyard.png`}
                imageAlt="Team sitting around a whiteboard with many old, unresolved action items"
                heading="The Anti-Pattern: The Futile Retrospective"
                colorClass="purple"
                id="futile-retrospective"
            >
                <section aria-labelledby="futile-retrospective">
                    <h3>The Anti-Pattern: The Futile Retrospective</h3>
                    <p>
                        Srivani (QA Lead) passionately presents data in a Retrospective showing that <strong>60% of released bugs stem from skipping performance testing</strong> because the team "never allocates time for it." The team agrees this must be the top priority action item for the next sprint.
                    </p>
                    <p>
                        However, because the fix requires reallocating capacity, the action item is sent to Rakesh (VP) for approval. Rakesh immediately vetoes it, stating it would "cut into feature delivery capacity" for the next quarter.
                    </p>
                    <p>
                        The team repeats this cycle for six months: they hold the same retrospective, identify the same performance testing problem, and see the same critical action item stall due to management fiat. Srivani and the team lose faith, realizing their voices are valued only for identifying problems, not for solving them.
                    </p>

                    <Callout type="warning" title="The Failure and Principles Betrayed">
                        This scenario renders the core principle of self-improvement useless:
                        <ul>
                            <li>
                                <strong>Principle Betrayed:</strong> The principle "At regular intervals, the team reflects on how to become more effective, then tunes and adjusts its behavior accordingly" is abandoned.
                            </li>
                            <li>
                                <strong>The Goal Lost:</strong> Continuous improvement stops. The team is allowed to identify problems but is systematically denied the authority to fix them, creating an environment of <strong>deep cynicism</strong> about the entire Agile initiative.
                            </li>
                        </ul>
                        Management’s focus on short-term feature output overruled the long-term need for technical quality and sustainable development.
                    </Callout>
                </section>
            </CourseContent>

            <PrsnUttar
                heading="Q&A: The Retrospective Graveyard"
                id="retrospective-graveyard-qacontent"
                qaPairs={[
                    {
                        question: "What is the key element missing that makes this Retrospective a 'Graveyard'?",
                        answer: <>
                            "The missing element is <strong>autonomy and authority</strong>. A Retrospective is only effective if the team has the power to implement the agreed-upon improvement actions in the subsequent sprint."
                        </>,
                    },
                    {
                        question: "How does Rakesh's decision violate the principle of Sustainable Pace?",
                        answer:
                            "By vetoing the fix for performance testing, Rakesh forces the team to maintain an unsustainable, quick pace that sacrifices quality. This guarantees future problems (more bugs) that will eventually slow the team down far more severely.",
                    },
                    {
                        question: "What is the primary negative impact on the team (Srivani's suffering)?",
                        answer:
                            "The team suffers a complete loss of faith and cynicism. When their voices are repeatedly ignored, they stop investing cognitive energy in identifying solutions, leading to organizational apathy.",
                    },
                    {
                        question: "What should the Retrospective action item have been tied to?",
                        answer: <>
                            "The improvement should have been an item on the <strong>Sprint Backlog</strong> for the next sprint, treated with the same commitment as a feature, thereby defending the time needed to fix the systemic issue.</>,
                    },
                ]}
            />
        </>
    );
}

export default memo(RetrospectiveGraveyard);