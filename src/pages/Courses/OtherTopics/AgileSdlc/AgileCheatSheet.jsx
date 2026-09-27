import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function AgileCheatsheet() {
  return (
    <>
      <hr />

      <PrintButton
        target="#cheat-agile-final"
        label="🖨 Print Agile Manifesto & Scaling Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-agile-final">
        <CourseContent
          heading="🚀 Agile Manifesto & Scaling Cheat Sheet"
          id="agile-cheatsheet"
        >
          <p>
            The <strong>Agile Manifesto</strong> is the philosophical code of modern software development, prioritizing **adaptability, empirical process control, and human interaction** over rigid, plan-driven methods (Waterfall).
          </p>
        </CourseContent>


        <HeroTable
          heading="🎯 The Four Foundational Values (The Core Mindset)"
          id="cheatsheet-agile-values"
          headers={["Agile Focus (Value)", "Traditional Focus (Valued Less)", "Core Insight"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "Individuals and Interactions",
              col2: "Processes and Tools",
              col3: "Collaboration and trust between people deliver value; process should enable, not stifle, interaction.",
            },
            {
              col1: "Working Software",
              col2: "Comprehensive Documentation",
              col3: "Functional, demonstrable code is the *only* true measure of progress and customer value.",
            },
            {
              col1: "Customer Collaboration",
              col2: "Contract Negotiation",
              col3: "Success requires continuous, proactive engagement with the customer (partnering) rather than rigid contractual adherence.",
            },
            {
              col1: "Responding to Change",
              col2: "Following a Plan",
              col3: "Change is inevitable and an advantage. The ability to pivot quickly is more valuable than adhering to an outdated roadmap.",
            },
          ]}
        />

        <HeroTable
          heading="🛠 The Twelve Principles (Actionable Guidance)"
          id="cheatsheet-agile-principles"
          headers={["Focus Area", "Key Principles (Summary)", "Anti-Pattern Betrayed (Apex Solutions)"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "Delivery & Feedback",
              col2: "Satisfy the customer through early & continuous delivery. Welcome change. Deliver working software frequently.",
              col3: "The 'Hardening Sprint' Death Trap / The Absent Stakeholder (Delayed feedback is the most expensive rework).",
            },
            {
              col1: "Team & Trust",
              col2: "Build projects around motivated individuals and trust them. Business people and developers must work together daily.",
              col3: "The Weaponized Velocity Report / The Forced Estimates (Destroying trust by prioritizing score over value).",
            },
            {
              col1: "Quality & Pace",
              col2: "Continuous attention to technical excellence. Promote sustainable development (constant pace indefinitely).",
              col3: "The Unchecked Scope Creep / The Phantom DoD (Sacrificing quality or team health for short-term deadlines).",
            },
            {
              col1: "Flow & Simplicity",
              col2: "Simplicity is essential (maximizing work not done). Working software is the primary measure of progress.",
              col3: "The Time-Boxed Decision Vacuum (Rigid process over sensible problem-solving).",
            },
            {
              col1: "Improvement",
              col2: "Reflect at regular intervals, then tune and adjust behavior accordingly (Retrospective).",
              col3: "The Retrospective Graveyard (Identifying problems but denying the team authority to fix them).",
            },
          ]}
        />

        <Callout type="warning" title="🚨 The Greatest Challenge: Agile Theater" compact>
          The biggest failure today is <strong>cultural misapplication</strong>. This occurs when rigid management forces the linear thinking of Waterfall onto the flexible structure of Agile, leading to anti-patterns where the **process is followed without delivering the intended adaptive value.** (e.g., The Silent Stand-up).
        </Callout>

        <HeroTable
          heading="📈 Scaling Agile: SAFe vs. Nexus"
          id="cheatsheet-scaling-models"
          headers={["Aspect", "Scaled Agile Framework (SAFe)", "Nexus (Lightweight Scrum Scaling)"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "Core Philosophy",
              col2: "Prescriptive, Top-Down. Focuses on organizing the entire enterprise and managing control.",
              col3: "Minimalist, Integration-Focused. Focuses solely on solving cross-team dependencies for one product.",
            },
            {
              col1: "Key Ritual",
              col2: "Program Increment (PI) Planning: Locks 100+ people into a fixed 8-12 week plan.",
              col3: "Nexus Integration Team (NIT) & Nexus Daily Scrum: Coordinates dependencies and ensures continuous integration every sprint.",
            },
            {
              col1: "Anti-Pattern Risk",
              col2: "Water-Scrum-Fall: The lock-in makes the system slow to react to changes during the PI.",
              col3: "Requires high team maturity; not suitable for organizations needing high managerial structure.",
            },
          ]}
        />

        <PrsnUttar
          heading="Quick Reference: Governance & Funding"
          id="cheatsheet-governance-qacontent"
          qaPairs={[
            {
              question: "What is the primary function of Portfolio Management in Agile?",
              answer:
                "It connects high-level organizational strategy to executable Epics, ensuring work is continuously prioritized by **economic value** and risk, not fixed annual guesses.",
            },
            {
              question: "What is the Agile change to the Funding Model?",
              answer:
                "Shift from funding temporary **Projects** to funding **Value Streams or Persistent Teams** (stable organizational capabilities). This prioritizes flow over maximizing resource utilization.",
            },
            {
              question: "What is the 'HIPPO Trap' (Scenario 7)?",
              answer:
                "When the **Highest Paid Person's Opinion** overrules the Product Owner's data-driven backlog prioritization, destroying the integrity of the plan and team motivation.",
            },
            {
              question: "Why is Technical Debt (Scenario 4) an Agile anti-pattern?",
              answer:
                "It violates the principle of **Continuous Attention to Technical Excellence**. Deferring quality for speed ultimately results in a velocity drop to zero during catastrophic recovery.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(AgileCheatsheet);