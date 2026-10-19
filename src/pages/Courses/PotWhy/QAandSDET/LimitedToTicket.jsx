import CourseContent from "@components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function LimitedToTicket() {
  const queueColumns = [
    {
      title: "The Conveyor Belt Bottleneck",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>Position:</strong> Sitting at the terminal end of a two-week sprint pipeline.
          </p>
          <p>
            <strong>The Reality:</strong> Testers wait idly during week one while developers push code. On day nine, ten pull requests merge at once. The tester must check everything in 24 hours to clear sprint burndown.
          </p>
        </>
      ),
    },
    {
      title: "The 'Stick to the Ticket' Silo",
      colorClass: "lite-blue-c",
      content: (
        <>
          <p>
            <strong>Position:</strong> Chained to the literal text inside a Jira card.
          </p>
          <p>
            <strong>The Reality:</strong> When a tester spots clunky UX, conflicting typography, or an unhandled session dropout on an adjacent screen, the immediate pushback from leads and PMs is identical: <em>&quot;That is out of scope. Stick to the ticket.&quot;</em>
          </p>
        </>
      ),
    },
    {
      title: "Learned Helplessness (Brain Switched Off)",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>Position:</strong> A conditioned compliance checker running mechanical steps.
          </p>
          <p>
            <strong>The Reality:</strong> After having dozens of genuine findings dismissed as &quot;not in the Acceptance Criteria,&quot; the tester stops thinking critically. They switch off their brain, verify only the bullet points, and push the card across the board.
          </p>
        </>
      ),
    },
  ];

  const gapsTableRows = [
    [
      "Design System & UI Fragmentation",
      "Check if modal displays 'Save' button and confirmation message.",
      "Button uses wrong border-radius and brand hex; adjacent screens use 'Submit' and 'Apply'. Product feels like five distinct apps glued together.",
    ],
    [
      "UX Friction & Interaction Deadlocks",
      "Allow user to enter 10-digit mobile number for SMS notifications.",
      "Pasting formatted numbers with parentheses breaks validation without warning. Keyboard covers submit button on mobile; no back gesture exists.",
    ],
    [
      "Data & State Blind Spots",
      "Allow valid user to log in and redirect to /dashboard.",
      "Ticket doesn't define what makes an account valid. Unverified, suspended, or multi-tenant accounts pass because tester only checks a generic staging user.",
    ],
    [
      "Cross-Service Integration Seams",
      "Show green success banner when profile updates.",
      "Zombie Pass: UI toast renders, but backend API throws a silent 500 error on webhook dispatch. Database dropped foreign key updates without an alert.",
    ],
  ];

  return (
    <>
      <Heading
        id="trapped-ticket-intro"
        heading="Limited to the Ticket & the Queue"
        headingLevel="h2"
      />

      <CourseContent
        colorClass="lite-blue-r"
        imageAlt="Testers isolated inside downstream sprint ticket queues"
      >
        <p>
          The modern Scrum board was designed to track developer delivery units, not to protect overall product integrity. Quality Assurance sits trapped at the end of the line a column labeled &quot;Ready for QA&quot; that exists only to rubber-stamp story points before the sprint closes.
        </p>
        <p>
          This setup enforces an artificial boundary around the tester. When a QA dares to look beyond the card noticing design inconsistencies, conflicting user journeys, broken data cascades, or inaccessible layouts they are immediately warned: <em>&quot;Don&apos;t open that can of worms. Just verify what&apos;s written on the card.&quot;</em>
        </p>
        <p>
          Over time, this dynamic conditions testers into learned helplessness. Rather than investigating how the application holds together as a cohesive system, QA learns to shut off their critical thinking, follow the text without questioning intent, and check boxes like an assembly-line inspector.
        </p>
      </CourseContent>

      <Columns columns={queueColumns} />

      <Table
        id="ticket-vs-reality-gaps"
        heading="The Blindspot: What the Ticket Sees vs. What Breaks the Product"
        headingLevel="h3"
        headers={["Quality Dimension", "The Acceptance Criteria Check (Pass)", "The System Breakdown Left Behind"]}
        rows={gapsTableRows}
      />

      <Callout type="warning" title="Conditioned Compliance">
        Telling a tester to <strong>stick to the ticket</strong> turns human exploration into passive compliance. When an organization penalizes critical thinking to protect sprint velocity, testers stop just focus on verifying the acceptance criteria - They verify the words on the card, log zero warnings, and let broken user experiences ship straight to production.
      </Callout>

      <PrsnUttar
        id="prsn-ticket-trap"
        heading="The Ticket Prison & The Compliance Mindset"
        qaPairs={[
          {
            question: "Why does management constantly push testers to 'stick to the ticket'?",
            answer:
              "Sprint velocity and burndown charts measure tickets completed, not whole-product quality. When a tester identifies an architectural flaw, an inconsistent navigation pattern, or a confusing UX state that wasn't in the Acceptance Criteria, addressing it threatens the sprint deadline. Managers view those findings as scope creep that delays delivery.",
          },
          {
            question: "How does the ticket trap teach testers to 'turn off their brains'?",
            answer:
              "Conditioning. When a tester raises legitimate product gaps and is repeatedly told 'log a separate ticket for next quarter' or 'that is not what this story is about,' they learn that critical thinking is penalized while passive box-checking is rewarded. They stop evaluating the product and become human script runners.",
          },
          {
            question: "Why can't comprehensive product testing happen inside Jira tickets?",
            answer:
              "Tickets are isolated fragments of intent. A Jira card describes an isolated piece of work, but users never experience software in tickets. Users navigate interconnected workflows across multiple pages, APIs, and persisted database states. Testing only what is written in a card leaves every seam between features completely unverified.",
          },
          {
            question: "How do UI and UX inconsistencies slip through when every ticket passes QA?",
            answer:
              "Because each ticket is tested in a vacuum. Squad A builds a modal that uses 'Cancel' and top-right close icons; Squad B builds a modal that uses 'Dismiss' with bottom buttons. Both meet their Acceptance Criteria, but the application feels like a patchwork of competing components built by strangers.",
          },
          {
            question: "What is the difference between an Acceptance Criteria check and an exploratory finding?",
            answer:
              "An Acceptance Criteria check asks: 'Did the code do the literal task written on this card?' Exploratory testing asks: 'How does this software actually hold together across UI, APIs, and the database, and does it provide a reliable, coherent experience for a real person?'",
          },
        ]}
      />
    </>
  );
}

export default memo(LimitedToTicket);