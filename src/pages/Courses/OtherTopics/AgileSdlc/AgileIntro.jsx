import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function AgileIntro() {
  return (
    <>
      <Heading
        heading="✨ The Core Tenets of Adaptability: The Agile Manifesto"
        headingLevel="h1"
        id="access-heading"
        dataTestId="sdlc-heading"
      />

      <CourseContent
        id="agile-manifesto"
        dataTestId="agile-manifesto"
      >
        <p>
          The Agile Manifesto is the seminal document that codified the philosophy behind the Agile movement. Created
          in February 2001 by seventeen independent-minded software practitioners, it represented a formal rejection of
          the document-heavy, rigid processes of traditional methods like Waterfall. It is a deceptively simple statement
          of four values and twelve principles that guides how development teams should approach their work.
        </p>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile/CC-AgileValues.png`}
        imageAlt="Four Agile values: Individuals, Working Software, Customer Collaboration, Responding to Change"
        id="agile-values"
        dataTestId="agile-values"
        heading="The Four Foundational Values"
      >
        <p>
          The Manifesto doesn't prescribe specific tools or techniques (like Scrum or Kanban); it defines an overarching
          mindset through four concise value statements. Crucially, it acknowledges value in the items on the right, but
          places a higher value on the items on the left:
        </p>

        <ul>
          <li>
            <strong>Individuals and Interactions over Processes and Tools</strong>
            While process is necessary, it is the collaboration, communication, and skill of the people that ultimately
            deliver value. Rigid processes should not stifle human interaction.

          </li>

          <li>
            <strong>Working Software over Comprehensive Documentation</strong>
            The primary measure of progress is functional, demonstrable software that solves a customer's problem, not
            stacks of papers or detailed specification documents.

          </li>

          <li>
            <strong>Customer Collaboration over Contract Negotiation</strong>
            Success is achieved by working continuously with the customer throughout the project, rather than adhering
            strictly to a static contract defined at the start.

          </li>

          <li>
            <strong>Responding to Change over Following a Plan</strong>
            Change is inevitable and should be welcomed as a competitive advantage. The ability to adapt quickly to new
            information is more valuable than rigid adherence to a long-term, fixed plan.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile/CC-AgilePrinciples.png`}
        imageAlt="Twelve Agile principles grouped by focus"
        id="agile-principles"
        dataTestId="agile-principles"
        heading="The Twelve Supporting Principles"
      >
        <p>
          The four values are supported by twelve detailed principles that provide specific guidance on how to build
          and deliver software in an Agile manner. They emphasize continuous delivery, simplicity, quality, and a
          sustainable pace.
        </p>

        <h5>Customer & Delivery Focus</h5>
        <ol>
          <li>Our highest priority is to satisfy the customer through early and continuous delivery of valuable software.</li>
          <li>Welcome changing requirements, even late in development. Agile processes harness change for the customer's competitive advantage.</li>
          <li>Deliver working software frequently, from a couple of weeks to a couple of months, with a preference to the shorter timescale.</li>
        </ol>

        <h5>Team & Collaboration Focus</h5>
        <ol start={4}>
          <li>Business people and developers must work together daily throughout the project.</li>
          <li>Build projects around motivated individuals. Give them the environment and support they need, and trust them to get the job done.</li>
          <li>The most efficient and effective method of conveying information to and within a development team is face-to-face conversation.</li>
        </ol>

        <h5>Technical Excellence & Sustainability Focus</h5>
        <ol start={7}>
          <li>Working software is the primary measure of progress.</li>
          <li>Agile processes promote sustainable development. The sponsors, developers, and users should be able to maintain a constant pace indefinitely.</li>
          <li>Continuous attention to technical excellence and good design enhances agility.</li>
          <li>Simplicity—the art of maximizing the amount of work not done—is essential.</li>
        </ol>

        <h5>Reflection & Improvement Focus</h5>
        <ol start={11}>
          <li>At regular intervals, the team reflects on how to become more effective, then tunes and adjusts its behavior accordingly.</li>
        </ol>

        <p>
          In summary: The Agile Manifesto serves as the ethical code of modern software development. It shifted the
          industry's mindset from a manufacturing-based process to a knowledge-based, human-centric, and adaptive
          process—favoring small, frequent updates informed by real-world usage.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-agile-manifesto"
        dataTestId="prsn-agile-manifesto"
        heading="Agile Manifesto"
        qaPairs={[
          {
            question: "What exactly is the Agile Manifesto, and what was its original purpose?",
            answer: "The Agile Manifesto is the seminal document that codified the philosophy behind the Agile movement. Created in February 2001 by seventeen software practitioners, it represented a formal rejection of the document-heavy, rigid processes of traditional methods like Waterfall. It is a deceptively simple statement of four values and twelve principles that guides how development teams should approach their work.",
          },
          {
            question: "What are the four Foundational Values of the Manifesto, and what does it mean to value one item \"over\" another?",
            answer: "The Manifesto defines an overarching mindset through four concise value statements. Valuing one item 'over' another means that while the item on the right still holds value, the item on the left is prioritized and weighted more heavily: Individuals and Interactions over Processes and Tools; Working Software over Comprehensive Documentation; Customer Collaboration over Contract Negotiation; Responding to Change over Following a Plan.",
          },
          {
            question: "What is the core insight behind the value: Individuals and Interactions over Processes and Tools?",
            answer: "While process and tools are necessary, the ultimate delivery of value comes from the collaboration, communication, and skill of the people involved. Rigid processes should not stifle human interaction or common sense.",
          },
          {
            question: "How does the value of Working Software over Comprehensive Documentation change how we measure progress?",
            answer: "This value shifts the primary measure of progress from stacks of documents or detailed specification sheets to functional, demonstrable software that is actively solving a customer's problem.",
          },
          {
            question: "What does the value Customer Collaboration over Contract Negotiation imply about a project's relationship with its client?",
            answer: "Success is achieved by working continuously with the customer (the source of truth) throughout the entire project, allowing for continuous feedback and refinement, rather than strictly adhering to a static contract defined only at the very start.",
          },
          {
            question: "Why does Agile value Responding to Change over Following a Plan?",
            answer: "Change is considered inevitable and is welcomed as a competitive advantage. The ability to adapt quickly to new information, market shifts, or revised customer needs is deemed more valuable than rigid adherence to a long-term, fixed plan.",
          },
          {
            question: "What are the three core principles related to Customer and Delivery Focus?",
            answer: "1) Our highest priority is to satisfy the customer through early and continuous delivery of valuable software. 2) Welcome changing requirements, even late in development. 3) Deliver working software frequently, from a couple of weeks to a couple of months, with a preference to the shorter timescale.",
          },
          {
            question: "Which principles emphasize the importance of the team and internal collaboration?",
            answer: "Business people and developers must work together daily throughout the project; Build projects around motivated individuals and trust them; The most efficient and effective method of conveying information to and within a development team is face-to-face conversation.",
          },
          {
            question: "Which principles focus on Technical Excellence and Sustainability?",
            answer: "Working software is the primary measure of progress; Agile processes promote sustainable development so teams can maintain a constant pace; Continuous attention to technical excellence and good design enhances agility; Simplicity—the art of maximizing the amount of work not done—is essential.",
          },
          {
            question: "What is the principle related to continuous improvement and reflection?",
            answer: "At regular intervals, the team reflects on how to become more effective, then tunes and adjusts its behavior accordingly (Retrospective).",
          },
          {
            question: "In summary, what was the major shift the Agile Manifesto created in the software development industry?",
            answer: "It shifted the industry's mindset from a manufacturing-based process (Waterfall) to a knowledge-based, human-centric, and adaptive process. Modern software is delivered through small, frequent updates informed by real-world usage rather than a single monumental release.",
          },
        ]}
      />


    </>
  );
}

export default memo(AgileIntro);
