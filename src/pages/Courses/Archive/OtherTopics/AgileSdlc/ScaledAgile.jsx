import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ScaledAgile() {
  return (
    <>
      <Heading
        heading="📈 Scaling the SDLC: Governance, Funding, and the Nexus of Teams"
        headingLevel="h1"
        id="scaled-agile-heading"
        dataTestId="scaled-agile-heading"
      />

      <CourseContent
        id="scaled-sdlc-overview"
        dataTestId="scaled-sdlc-overview"
      >
        <p>
          The ultimate test of the modern SDLC is not whether one small team can adopt Agile, but whether the
          entire enterprise can coordinate the efforts of hundreds of teams to deliver a unified, high-value product.
          This requires moving beyond team-level frameworks like Scrum and addressing governance, portfolio alignment,
          and organizational funding models. When done correctly, this creates a responsive, scaled SDLC. When done
          poorly (as is often the case with overly rigid frameworks), it leads to "Agile-in-name-only" failures.
        </p>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile/CC-GovernanceChallenge.png`}
        imageAlt="Enterprise governance and portfolio alignment"
        heading="The Challenge of Enterprise Governance"
        id="scaled-governance-challenge"
        dataTestId="scaled-governance-challenge"
      >
        <p>
          Scaling the SDLC means tackling the complexity of dependency management and strategic alignment across a large organization.
        </p>

        <h4>Portfolio Management: Connecting Strategy to Teams</h4>
        <p>
          In a scaled environment, Portfolio Management is the process that connects high-level organizational strategy (for example,
          "Grow market share in Region X") down to the executable work in a team's backlog.
        </p>
      </CourseContent>

      <HeroTable
        heading="Portfolio Management: Connecting Strategy to Teams"
        id="portfolio-management-table"
        dataTestId="portfolio-management-table"
        headers={["Topic", "Traditional (Waterfall)", "Modern (Agile/Scaled)"]}
        accessors={["topic", "traditional", "modern"]}
        rows={[
          {
            topic: "Purpose",
            traditional: "Disconnected annual planning and budget cycles that translate strategy poorly into team-level work.",
            modern: "Connects high-level organizational strategy to executable Epics and team backlogs so work aligns with current priorities.",
          },
          {
            topic: "Traditional Trap",
            traditional: "Executives defined annual budgets and goals, leading to long-term roadmaps based on guesses — slow to react and violating 'Responding to Change'.",
            modern: "Maximizing Flow (delivering value continuously).",
          },
          {
            topic: "Agile Solution",
            traditional: "High risk of funding work that becomes obsolete mid-project.",
            modern: "Manage Epics/Initiatives that are continuously reviewed and prioritized by economic value and risk, enabling teams to remain aligned and responsive.",
          },
        ]}
      />

      <CourseContent
      imageSrc={`images/lms/other-topics/agileFGovernanceChallenge.png`}
        imageAlt="Enterprise governance and portfolio alignment"
        heading="The Scaling Solution: Introducing Nexus"
        id="nexus-coordination"
        dataTestId="nexus-coordination"
      >
        <p>
          Where frameworks like SAFe attempt to introduce alignment through a highly prescriptive, top-down structure,
          lighter frameworks like Nexus focus purely on coordination, dependencies, and integration across multiple Scrum
          Teams working on a single product.
        </p>

        <p>
          <strong>Goal:</strong> To coordinate the efforts of 3–9 Scrum Teams (each 3–9 people) to deliver a single,
          integrated increment of product.
        </p>

        <p>
          <strong>The Nexus Core:</strong> Nexus introduces three new roles and a few artifacts/events built on top of the
          standard Scrum framework:
        </p>

        <ul>
          <li>
            <strong>The Nexus Integration Team (NIT):</strong> A small, standing team responsible for ensuring a successful
            integrated product increment is delivered at the end of the sprint. It contains the Product Owner (PO), the Scrum
            Master, and one or more Nexus Integration Team Members (who are also members of the Development Teams).
          </li>

          <li>
            <strong>The Nexus Sprint Backlog:</strong> An integrated backlog that represents the combined work of all Scrum Teams in the Nexus.
          </li>

          <li>
            <strong>The Nexus Daily Scrum:</strong> A daily meeting for representatives from each team (and often the NIT members)
            to identify and address cross-team dependencies and integration issues—the primary scaling challenge.
          </li>
        </ul>
        <h3>Nexus: An Enterprise-Friendly Approach
        </h3>
        <p>
          Nexus is valued for addressing the scaling problem with <strong>minimal overhead</strong>. It honors the foundational principles of the SDLC by promoting disciplined, self-managing teams while solving the most critical technical challenge of large-scale development: <strong>ensuring all components integrate successfully into a cohesive, working product increment.</strong>
        </p>
      </CourseContent>

      <CourseContent
     
        heading="📌 Conclusion: Governance that Enables Agile at Scale"
        id="scaled-conclusion"
        dataTestId="scaled-conclusion"
      >
        <p>
          Effective scaling frameworks, like Nexus, succeed because they do not simply add more process; they inject
          focused communication and integrated planning precisely where the traditional SDLC fails: at the points of
          dependency and integration. By shifting governance from funding rigid projects to empowering flexible teams
          and focusing on continuous, valuable delivery, organizations create an environment where the principles of
          the Agile Manifesto can thrive even in the largest corporate structures.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-scaled-sdlc"
        dataTestId="prsn-scaled-sdlc"
        heading="Scaling Q&A"
        qaPairs={[
          {
            question: "Once a few teams are Agile, what is the \"ultimate test\" for the modern Software Development Lifecycle (SDLC)?",
            answer: "Expert: The ultimate test is coordination across the enterprise. It's not enough for one small team to adopt Scrum; the entire organization must coordinate the efforts of hundreds of teams to deliver a unified, high-value product.",
          },
          {
            question: "Why does scaling require moving beyond team-level frameworks like Scrum?",
            answer: "Expert: Scaling requires addressing systemic, organizational issues that Scrum alone cannot fix. This includes fundamental challenges in governance, portfolio alignment, and organizational funding models. If done poorly, this leads to \"Agile-in-name-only\" failures.",
          },
          {
            question: "What is Portfolio Management in a scaled Agile environment?",
            answer: "Expert: Portfolio Management is the process that connects the highest-level organizational goals (like \"Grow market share in Region X\") down to the actual work (Epics or Initiatives) in a team's backlog. Its purpose is to ensure all executable work aligns with the organization’s current strategy.",
          },
          {
            question: "How does the traditional funding model clash with Agile principles?",
            answer: "Expert: The traditional model relies on disconnected annual planning and funding rigid projects with fixed scopes and budgets. This is the Traditional Trap because it makes the system slow to react to changes, directly violating the Agile value of Responding to Change.",
          },
          {
            question: "What is the Agile Solution for funding and governance?",
            answer: "Expert: The solution is to manage Epics or Initiatives that are continuously reviewed and prioritized based on economic value and risk. The organization shifts from funding temporary Projects to funding Value Streams or Persistent Teams to maximize flow and ensure responsiveness.",
          },
          {
            question: "How does the Nexus framework differ from larger scaling frameworks like SAFe?",
            answer: "Expert: Nexus is a lighter, minimalist framework that focuses purely on coordination, dependencies, and integration across multiple Scrum Teams working on a single product. Unlike SAFe's prescriptive, top-down structure, Nexus builds directly on top of standard Scrum.",
          },
          {
            question: "What is the primary goal of using the Nexus framework?",
            answer: "Expert: The goal is to coordinate the efforts of 3–9 individual Scrum Teams (each 3–9 people) to successfully deliver a single, integrated product increment at the end of every sprint.",
          },
          {
            question: "What are the key elements Nexus introduces to Scrum?",
            answer: "Expert: Nexus introduces a few new roles and artifacts: 1. The Nexus Integration Team (NIT), a small, standing team ensuring integration. 2. The Nexus Sprint Backlog, an integrated backlog for all teams in the Nexus. 3. The Nexus Daily Scrum, a meeting for team representatives to address cross-team dependencies.",
          },
          {
            question: "Why is Nexus considered an \"Enterprise-Friendly Approach\"?",
            answer: "Expert: It solves the most critical technical challenge of large-scale development—ensuring all components integrate successfully—with minimal overhead. It honors the foundational principles of Agile by promoting disciplined, self-managing teams while enabling large-scale delivery.",
          },
          {
            question: "What is the ultimate takeaway about successful Agile scaling?",
            answer: "Expert: Effective scaling is about enabling cultural agility, not just adding process. It requires shifting governance from funding rigid projects to empowering flexible teams and injecting focused communication precisely at the points of dependency and integration where traditional methods fail.",
          },
        ]}
      />
    </>
  );
}

export default memo(ScaledAgile);
