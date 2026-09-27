import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function WeaponizedVelocity() {
    return (
        <>
            <CourseContent
                heading="The Weaponized Velocity Report"
                id="weaponized-velocity"
                data-testid="weaponized-velocity"
            >
                <section aria-labelledby="weaponized-velocity">
                    <h3>The Agile Concept: Velocity as a Planning Tool</h3>
                    <p>
                        In the Scrum framework, <strong>Velocity</strong> is the total number of Story Points (or measure of work) a team successfully completes and delivers as "Done" within a single Sprint.
                    </p>
                    <p>
                        <strong>What Agile Intended:</strong> Velocity was designed to be a <strong>private, internal metric</strong> used primarily for <strong>forecasting and planning</strong>. It helps the team and Product Owner answer the question: *“Based on our past pace, how much work can we confidently pull into the next Sprint?”* It is a tool for the team to manage its capacity and make reliable commitments, not a measure of individual productivity or efficiency to be compared across departments.
                    </p>

                </section>
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/other-topics/agile-stories/CC-WeaponizedVeolcity.png`}
                imageAlt="Team having a heated discussion about breaking down a complex security story"
                heading="The Anti-Pattern: Weaponized Velocity"
                colorClass="purple"
                id="antipattern-weaponized-velocity"
                data-testid="antipattern-weaponized-velocity"
            >
                <section aria-labelledby="antipattern-weaponized-velocity">

                    <p>
                        Rakesh (VP of Engineering) sends a monthly <strong>Agile Performance Scorecard</strong> to the entire IT department, displaying team-by-team velocity in a competitive leaderboard format. Jeff's team, responsible for the highly regulated and complex payment module, handles intricate security checks and extensive legacy refactoring—critical work that often results in fewer visible "Done" stories per sprint.
                    </p>
                    <p>
                        Jeff’s team consistently ranks lowest. Rakesh publicly questions Jeff’s manager, demanding to know why Jeff's team is <strong>lacking efficiency.</strong> Under this pressure, Jeff recognizes the system is flawed: a complex story point requiring weeks of security work scores the same as a simple marketing story point on Rakesh's chart.
                    </p>
                    <p>
                        To avoid public humiliation and defend her manager, Jeff starts lobbying Annie (PO) to break down difficult, large stories into many smaller, less realistic chunks. The goal is no longer to deliver integrated customer value, but solely to <em>inflate</em> the visible number of <strong>"Done" items</strong> and thus the team's velocity score.
                    </p>

                    <Callout type="warning" title="The Failure and Principles Betrayed">
                        This scenario destroys the human-centric philosophy of Agile:
                        <ul>
                            <li>
                                <strong>Core Value Betrayed:</strong> <strong>Individuals and Interactions</strong> is replaced by a toxic focus on <strong>Processes and Tools</strong> (the scorecard).
                            </li>
                            <li>
                                <strong>Principle Betrayed:</strong> The principle <strong>"Build projects around motivated individuals. Give them the environment and support they need, and trust them to get the job done"</strong> is utterly violated.
                            </li>
                        </ul>
                        Trust is destroyed, forcing top developers to game the system by prioritizing metric maximization over maximizing customer value.
                    </Callout>
                </section>
            </CourseContent>

            <PrsnUttar
                heading="Q&A: Misusing Velocity"
                data-testid="weaponized-velocity-qacontent"
                id="weaponized-velocity-qacontent"
                qaPairs={[
                    {
                        question: "What is the *only* proper use of Velocity?",
                        answer:
                            "Velocity is a planning metric used exclusively by the team and Product Owner to reliably forecast how much work the team can commit to in the next sprint. It is an internal capacity guide.",
                    },
                    {
                        question: "Why is comparing Velocity between teams (like Rakesh did) misleading?",
                        answer:
                            "Because story points are arbitrary. They reflect complexity and effort *relative to that specific team*. Comparing Team A's velocity to Team B's velocity is meaningless and unfair, especially if one team handles complex, regulatory work (like Jeff’s).",
                    },
                    {
                        question: "What is the consequence of 'inflating the visible output'?",
                        answer:
                            "Inflating output leads to superficial velocity gains but destroys the integrity of the estimate. It replaces delivering high-quality, integrated value with delivering fragmented, high-risk work solely for the sake of a management chart.",
                    },
                    {
                        question: "What is the root cause of the team's suffering in this scenario?",
                        answer:
                            "The root cause is a culture of fear and a lack of trust from management. Jeff is forced to spend mental energy protecting her team's reputation rather than focusing on the product's quality or customer needs.",
                    },
                ]}
            />

        </>
    );
}

export default memo(WeaponizedVelocity);