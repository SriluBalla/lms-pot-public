import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ScalingSDLCGovernance() {
    return (
        <>
            <CourseContent
                heading="Scaling the SDLC: Governance and Funding"
                id="scaling-governance"
            >
                <section aria-labelledby="scaling-governance">
                    <h3>The Agile Concept: Enterprise Coordination</h3>
                    <p>
                        The ultimate test of modern Agile is not whether one small team can adopt Scrum, but whether the <strong>entire enterprise</strong> can coordinate the efforts of hundreds of teams to deliver a unified, high-value product. This requires shifting organizational models beyond the team level.
                    </p>
                    <p>
                        <strong>What Agile Intended:</strong> Scaling requires addressing <strong>governance, portfolio alignment, and organizational funding models</strong>—the primary systemic blockers that cause "Agile-in-name-only" failures in large companies. The focus shifts from managing individual projects to managing persistent capabilities.
                    </p>
                </section>
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/other-topics/agile-stories/CC-FundingModelShift.png`}
                imageAlt="Comparison table showing the shift from Project Funding to Value Stream Funding"
                heading="The Challenge of Enterprise Governance"
                colorClass="purple"
                id="enterprise-governance-shift"
            >
                <section aria-labelledby="enterprise-governance-shift">
                    <h3>A. Portfolio Management: Connecting Strategy to Teams</h3>
                    <p>
                        In a scaled environment, <strong>Portfolio Management</strong> connects high-level organizational strategy (e.g., "Grow market share in Region X") down to the executable work in a team's backlog.
                    </p>
                    <p>
                        <strong>The Traditional Trap:</strong> Historically, executives defined annual budgets and goals, leading to long-term roadmaps based on guesses. This violates the core Agile value of <strong>Responding to Change</strong>.
                    </p>
                    <p>
                        <strong>The Agile Solution:</strong> Portfolio Management focuses on managing <strong>Epics or Initiatives</strong>—large, high-level bodies of work that are constantly reviewed and prioritized based on <strong>economic value and risk</strong>. This ensures work flowing to the teams is always aligned with the company's current strategic priorities.
                    </p>


                </section>
            </CourseContent>

            <HeroTable
                heading="B. The Funding Model Shift"
                id="funding-model-shift"
                dataTestId="funding-model-shift"
                headers={["Funding Model", "Traditional (Waterfall)", "Modern (Agile/Scaled)"]}
                accessors={["funding", "traditional", "modern"]}
                rows={[
                    {
                        funding: <strong>What is Funded?</strong>,
                        traditional: "Projects (Temporary, fixed-scope endeavors)",
                        modern: <><strong>Value Streams or Persistent Teams</strong> (Stable, long-lived organizational capabilities)</>,
                    },
                    {
                        funding: <strong>Focus</strong>,
                        traditional: "Maximizing Resource Utilization (keeping everyone busy).",
                        modern: <><strong>Maximizing Flow</strong> (delivering value continuously).</>,
                    },
                    {
                        funding: <strong>Risk</strong>,
                        traditional: "High risk of funding work that becomes obsolete mid-project.",
                        modern: "Lower risk, as teams can pivot mid-cycle if the business goal changes.",
                    },
                ]}
            />

            <PrsnUttar
                heading="Q&A: Scaling Governance"
                id="scaling-governance-qacontent"
                qaPairs={[
                    {
                        question: "What is the biggest problem with the Traditional Project Funding model?",
                        answer:
                            <>It violates the principle of <strong>Responding to Change</strong>. Since funding is tied to a temporary, fixed project scope defined far in advance, the work continues even if the market reality changes, resulting in massive waste.</>,
                    },
                    {
                        question: "What is a 'Value Stream' in the context of Agile funding?",
                        answer:
                            <>A Value Stream is the series of steps an organization takes to deliver value to the customer. Funding a Value Stream means funding the <strong>persistent teams</strong> required to continuously improve that capability, rather than shutting them down after one project ends.</>,
                    },
                    {
                        question: "What is the primary goal of Agile Portfolio Management?",
                        answer:
                            <>The goal is to ensure that the work flowing to the teams (Epics) is prioritized based on <strong>current economic value and risk</strong>, guaranteeing that the organization is always working on the highest priority strategic items.</>,
                    },
                    {
                        question: "How does funding persistent teams support the principle of Sustainable Pace?",
                        answer:
                            <>It removes the stress of resource reallocation and hiring/firing cycles. The team knows it is stable and can maintain a predictable, constant pace indefinitely, focusing entirely on product quality and delivery.</>,
                    },
                ]}
            />
        </>
    );
}

export default memo(ScalingSDLCGovernance);