import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function MultiHomingDeveloper() {
    return (
        <>
            <CourseContent
                heading="The Multi-Homing Developer (Context-Switching Cost)"
                id="multi-homing-developer"
            >
                <section aria-labelledby="multi-homing-developer">
                    <h3>The Agile Concept: Dedicated and Focused Teams</h3>
                    <p>
                        Agile teams should be <strong>dedicated, cross-functional, and stable</strong> to maximize flow and foster collective ownership. A key principle is that the whole team commits to one single <strong>Sprint Goal</strong> at a time.
                    </p>
                    <p>
                        <strong>What Agile Intended:</strong> The entire team should focus on delivering the highest value in that short timebox. The organization should prioritize <strong>flow</strong> (delivering value continuously) over <strong>resource utilization</strong> (making sure every person is 100% busy). Dividing a person's time introduces high context-switching costs, which destroy productivity.
                    </p>
                </section>
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/other-topics/agile-stories/CC-MultiHomingDeveloper.png`}
                imageAlt="Developer juggling multiple computers, phones, and task lists, showing high context-switching"
                heading="The Anti-Pattern: Resource Utilization Over Focus"
                colorClass="purple"
                id="resource-utilization-over-focus"
            >
                <section aria-labelledby="resource-utilization-over-focus">
                    <h3>The Anti-Pattern: Resource Utilization Over Focus</h3>
                    <p>
                        Jeff (Developer) is officially part of <strong>Team Alpha</strong> but his manager, seeking to maximize the use of his specialized algorithm knowledge, assigns him to spend <strong>50% of his time</strong> helping a struggling legacy project.
                    </p>
                    <p>
                        In every Daily Stand-up for Team Alpha, Jeff reports on two different backlogs, attends two different stand-ups, and is constantly <strong>context-switching</strong> between complex, unrelated tasks. He finds himself unable to concentrate deeply enough to achieve Team Alpha's Sprint Goal or the goals of the legacy project.
                    </p>
                    <p>
                        Jeff’s overall quality of work drops, and he feels perpetually stressed because he is always failing to deliver on at least one of his commitments, even though he is working 100% of the time.
                    </p>

                    <Callout type="warning" title="The Failure and Principles Betrayed">
                        This scenario prioritizes busyness over output:
                        <ul>
                            <li>
                                <strong>Principle Betrayed:</strong> The principle of <strong>Focus</strong> is destroyed. It also violates the principle of <strong>Sustainable Pace</strong>.
                            </li>
                            <li>
                                <strong>The Goal Lost:</strong> The organization views people as interchangeable resources to be utilized rather than as dedicated members of a unified team. This leads to massive <strong>transaction cost</strong> in the form of constant context-switching.
                            </li>
                        </ul>
                        Splitting a single developer across multiple, unrelated priorities significantly reduces overall system throughput, making the organization slower, not faster.
                    </Callout>
                </section>
            </CourseContent>

            <PrsnUttar
                heading="Q&A: The Multi-Homing Developer"
                id="multi-homing-developer-qacontent"
                qaPairs={[
                    {
                        question: "What is the economic cost of 'multi-homing' developers?",
                        answer:
                            <>The cost is <strong>reduced flow and massive context-switching overhead</strong>. Every time a developer switches tasks, they lose up to 20% of their focus time simply re-orienting their mental model and toolset for the new project.</>,
                    },
                    {
                        question: "How should a healthy Agile organization handle the need for specialized knowledge like Jeff's?",
                        answer:
                            <>The organization should prioritize the highest value work. If the legacy project is truly critical, Jeff should be <strong>100% assigned</strong> to that team for a fixed period. Splitting her time should be avoided.</>,
                    },
                    {
                        question: "Why does this failure cause Jeff to feel constantly stressed?",
                        answer:
                            <>The lack of focus and dedicated time ensures she cannot deliver integrated, finished work in either project. She is constantly pulled in different directions, leading to a feeling of <strong>perpetual failure</strong> and burnout.</>,
                    },
                    {
                        question: "What is the key difference between prioritizing 'Resource Utilization' versus 'Flow'?",
                        answer: <>
                            Resource Utilization focuses on keeping individuals 100% busy; <strong>Flow</strong> focuses on moving valuable work through the system as quickly as possible. Agile prioritizes flow.</>,
                    },
                ]}
            />
        </>
    );
}

export default memo(MultiHomingDeveloper);