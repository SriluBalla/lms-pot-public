import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function AnnualPlanningPrison() {
    return (
        <>
            <CourseContent
                heading="The Annual Planning Prison"
                id="annual-planning-prison"
            >
                <section aria-labelledby="annual-planning-prison">
                    <h3>The Agile Concept: Embracing Uncertainty</h3>
                    <p>
                        Agile processes acknowledge that detailed, long-term plans are often wrong because knowledge evolves. Therefore, planning should be done iteratively and incrementally, with high detail for the immediate future and decreasing detail for the far future.
                    </p>
                    <p>
                        <strong>What Agile Intended:</strong> The core value is <strong>Responding to Change over Following a Plan</strong>. This is supported by the principle: <strong>"Welcome changing requirements, even late in development."</strong> This means the organization should prioritize the product's current stability and value over outdated political promises tied to a fixed roadmap.
                    </p>
                </section>
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/other-topics/agile-stories/CC-AnnualPlanningPrison.png`}
                imageAlt="VP angrily pointing at a multi-year roadmap on a calendar that conflicts with a security alert"
                heading="The Anti-Pattern: Treating the Roadmap as Law"
                colorClass="purple"
                id="roadmap-as-law"
            >
                <section aria-labelledby="roadmap-as-law">
                    <h3>The Anti-Pattern: Treating the Roadmap as Law</h3>
                    <p>
                        Despite performing short, adaptive two-week sprints, Rakesh (VP) requires all Product Owners to submit a <strong>detailed feature roadmap for the entire year</strong>, broken down into quarters with firm delivery dates. This roadmap is used by Rakesh to make political promises to the CEO and other executives.
                    </p>
                    <p>
                        In Q3, a major, unscheduled <strong>security flaw</strong> in a third-party library is discovered, demanding immediate, unscheduled work. Rakesh is furious because fixing the security flaw means delaying a "Marketing Initiative" feature he promised to the CEO six months ago.
                    </p>
                    <p>
                        The entire team suffers crushing pressure and forced overtime because Rakesh prioritizes his outdated political promise over the product's current security and stability, refusing to acknowledge the change in reality.
                    </p>

                    <Callout type="warning" title="The Failure and Principles Betrayed">
                        This scenario highlights the tyranny of outdated commitments:
                        <ul>
                            <li>
                                <strong>Principle Betrayed:</strong> The principle <strong>"Welcome changing requirements, even late in development"</strong> is violated.
                            </li>
                            <li>
                                <strong>The Goal Lost:</strong> The long-term, fixed plan is given the <strong>sanctity of law</strong>, effectively preventing the organization from dealing with reality. The team is penalized for finding and fixing critical problems.
                            </li>
                        </ul>
                        When a long-term plan is not treated as a flexible forecast, the organization loses the agility it supposedly adopted.
                    </Callout>
                </section>
            </CourseContent>

            <PrsnUttar
                heading="Q&A: The Annual Planning Prison"
                id="annual-planning-prison-qacontent"
                qaPairs={[
                    {
                        question: "How should a healthy Agile roadmap be treated?",
                        answer: <>
                            "It should be treated as a <strong>flexible forecast or hypothesis</strong>. The short-term view (1-3 sprints) should be firm, while the long-term view should be highly susceptible to change based on new information, like security flaws or market shifts.</>,
                    },
                    {
                        question: "What is the key difference between an Agile security response and a Waterfall one?",
                        answer: <>
                            "In Agile, a security flaw is seen as a necessary, immediate re-prioritization to protect the working product. In a Waterfall/fixed-plan scenario, it is seen as a costly <strong>disruption</strong> to the sacred, pre-defined schedule."
                        </>,
                    },
                    {
                        question: "What is the organizational suffering caused by this anti-pattern?",
                        answer: <>
                            "The team suffers from <strong>crushing pressure and burnout</strong> due to forced overtime. Furthermore, the product itself is unstable because political promises are prioritized over security and engineering integrity."
                        </>,
                    },
                    {
                        question: "Which Agile metric is essential for resisting this pressure?",
                        answer: <>
                            "The use of <strong>Capacity</strong> is essential. The team must reserve a small, fixed percentage of its capacity for unscheduled work, such as fixing major security flaws, to maintain a sustainable pace."
                        </>,
                    },
                ]}
            />
        </>
    );
}

export default memo(AnnualPlanningPrison);