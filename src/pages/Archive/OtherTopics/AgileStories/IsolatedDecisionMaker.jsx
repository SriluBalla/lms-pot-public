import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IsolatedDecisionMaker() {
    return (
        <>
            <CourseContent
                heading="The Isolated Decision-Maker (The HIPPO Trap)"
                id="isolated-decision-maker-trap"
            >
                <section aria-labelledby="isolated-decision-maker-trap">
                    <h3>The Agile Concept: Product Ownership and Value Maximization</h3>
                    <p>
                        The <strong>Product Owner (PO)</strong> is singularly responsible for maximizing the value resulting from the work of the Development Team. This requires the PO to maintain a transparent, prioritized Product Backlog based on objective data, risk, and validated business value.
                    </p>
                    <p>
                        <strong>What Agile Intended:</strong> The team should constantly deliver the <strong>Working Software</strong> that provides the highest current value. The PO must have the authority to defend the backlog's prioritization from arbitrary changes and ensure the team is always working on the most valuable items for the customer.
                    </p>
                </section>
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/other-topics/agile-stories/CC-IsolatedDecisionMaker.png`}
                imageAlt="A senior executive leaning over a Product Owner's desk to make a snap decision"
                heading="The Anti-Pattern: Backlog Driven by Fear"
                colorClass="purple"
                id="backlog-driven-by-fear"
            >
                <section aria-labelledby="backlog-driven-by-fear">
                    <h3>The Anti-Pattern: Backlog Driven by Fear</h3>
                    <p>
                        Annie (PO) works hard with the team, using data and user feedback to groom and prioritize the backlog for the next sprint. Just before planning, a highly opinionated Senior Stakeholder, <strong>Mr. Johnson</strong>, walks past Annie’s desk and casually says, "That 'search optimization' thing is a waste of time. My team needs that 'bulk data upload' done next. <strong>Make it happen.</strong>"
                    </p>
                    <p>
                        Annie, terrified of Mr. Johnson's influence (who is known as the <strong>HIPPO</strong>—Highest Paid Person's Opinion), immediately scrambles to reprioritize the entire backlog. This decision is made without any supporting data or consultation with the Developers, instantly wasting the team's refinement efforts from the previous days.
                    </p>

                    <Callout type="warning" title="The Failure and Principles Betrayed">
                        This scenario undermines the transparency and stability of the backlog:
                        <ul>
                            <li>
                                <strong>Principle Betrayed:</strong> The principle of <strong>Working Software</strong> (delivering highest validated value first) is subverted by organizational politics and insecurity.
                            </li>
                            <li>
                                <strong>The Goal Lost:</strong> The Product Backlog, which should be driven by economic value, is instead driven by <strong>fear</strong>. This leads the Development Team to distrust the PO and the overall product strategy.
                            </li>
                        </ul>
                        When the loudest voice, rather than the most valuable data, dictates the work, the team loses motivation and the product loses strategic coherence.
                    </Callout>
                </section>
            </CourseContent>

            <PrsnUttar
                heading="Q&A: The Isolated Decision-Maker"
                id="isolated-decision-maker-qacontent"
                qaPairs={[
                    {
                        question: "What is the primary Agile role that Mr. Johnson is undermining?",
                        answer: <>"He is undermining the <strong>Product Owner (Annie)</strong>. The PO is the single voice of the customer and the final authority on backlog prioritization. Undermining the PO destroys their ability to lead."</>
                    },
                    {
                        question: "What does the acronym HIPPO stand for in an Agile context?",
                        answer: <>
                            "It stands for the <strong>Highest Paid Person's Opinion</strong>. It's an anti-pattern where organizational hierarchy and power are used to overrule data-driven decisions.</>
                    },
                    {
                        question: "How should Annie (PO) have handled the abrupt request from Mr. Johnson?",
                        answer:
                            "Annie should have listened respectfully and then followed the process: 'Thank you for the input, Mr. Johnson. I need to bring this to the team for estimation and compare it against our current top priorities based on validated metrics. I will update you by the end of the day.'",
                    },
                    {
                        question: "What is the primary suffering of the Development Team in this scenario?",
                        answer:
                            "The team's efforts in refinement are wasted. They lose faith that the backlog is reliable, leading them to disengage from planning and refinement activities, viewing the work as arbitrary.",
                    },
                ]}
            />
        </>
    );
}

export default memo(IsolatedDecisionMaker);