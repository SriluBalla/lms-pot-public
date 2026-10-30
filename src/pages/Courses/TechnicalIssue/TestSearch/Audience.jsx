import { memo } from "react";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function Audience() {
  const roleRows = [
    {
      col1: "Developers / Engineers",
      col2: "Precise details on how the software works and where it fails. Steps and data to reproduce the issue so they can locate and fix it.",
    },
    {
      col1: "QA / Testers",
      col2: "Clear steps, expected vs actual results, and working vs failing data to reproduce, verify, and retest the issue and fix.",
    },
    {
      col1: "Product Owners / Managers",
      col2: "Which functionality is broken, how it impacts customers, and why it matters for prioritization and business decisions.",
    },
    {
      col1: "Project Managers / Scrum Masters",
      col2: "Progress, dependencies, and timelines for coordination. Less focus on technical detail, more on tracking resolution.",
    },
    {
      col1: "UX / UI Designers",
      col2: "Implications for usability, accessibility, and design standards. They assess whether the issue disrupts the user experience.",
    },
    {
      col1: "Business Analysts",
      col2: "How the issue reveals requirement gaps or process misalignments between intended and actual product behavior.",
    },
    {
      col1: "Technical Leads / Architects",
      col2: "System-level or design impacts. Patterns and root causes that may suggest larger architectural improvements.",
    },
    {
      col1: "Support / Customer Service",
      col2: "Simple, clear language to explain the issue to users, reassure them, and handle support cases.",
    },
    {
      col1: "Operations / DevOps Engineers",
      col2: "Logs, configurations, and environment details to check if deployment or infrastructure caused the issue.",
    },
    {
      col1: "Security Engineers",
      col2: "Whether the issue introduces vulnerabilities, exposes sensitive data, or creates security risks.",
    },
    {
      col1: "Compliance / Legal",
      col2: "Potential regulatory, contractual, or audit implications. They need traceability and assurance of proper handling.",
    },
    {
      col1: "Data Analysts",
      col2: "Impacts on data quality, analytics, and reporting accuracy. They check if insights are skewed.",
    },
    {
      col1: "Marketing / Communications",
      col2: "Awareness of customer-facing impact so messaging, campaigns, or trust communications can be adjusted.",
    },
    {
      col1: "Executives (VP, CTO, CEO)",
      col2: "High-level summary of business impact, risk, and cost. No technical steps — just the implications.",
    },
    {
      col1: "Founders / Owners",
      col2: "Holistic understanding of both technical and business implications, especially in small or hands-on organizations.",
    },
    {
      col1: "External Stakeholders / Clients",
      col2: "Transparent updates on issues in contracted or partner deliveries without unnecessary technical overload.",
    },
    {
      col1: "Auditors (Regulated Industries)",
      col2: "Detailed evidence, timelines, and resolution steps to satisfy compliance and regulatory requirements.",
    },
  ];

  const qaPairs = [
    {
      question:
        "Why is it important to consider a broad audience when writing an issue ticket?",
      answer:
        "Because tickets aren’t only read by developers. Product owners, managers, executives, and even clients may see them. Clear, jargon-free language ensures everyone can understand the impact and take the right action.",
    },
    {
      question: "How do I balance technical depth with accessibility?",
      answer:
        "Lead with a plain-language summary of the symptom and impact, then provide technical details and reproduction steps. This layered approach makes the ticket approachable for non-technical readers while still useful for engineers.",
    },
    {
      question: "What role does empathy play in writing tickets?",
      answer:
        "Empathy means anticipating what different readers need. For example, support teams need simple explanations, while engineers need precise reproduction steps. Writing with empathy ensures the ticket serves all stakeholders.",
    },
    {
      question:
        "What’s the risk of writing tickets only for the dev team?",
      answer:
        "You lose trust and alignment with the broader organization. Non-technical stakeholders may misunderstand the severity or business impact, leading to misprioritization and slower resolution.",
    },
    {
      question:
        "How should an issue report handle customer privacy and PII when security or compliance teams are reading?",
      answer:
        "Mask or redact sensitive production identifiers (passwords, auth tokens, full credit card numbers, or real user emails). Replace them with deterministic synthetic markers or tokens from your shared test data wiki so engineers can still reproduce the issue without violating compliance mandates.",
    },
    {
      question:
        "What is the best way to summarize an issue when executives demand an immediate status update?",
      answer:
        "Use the two-sentence rule: state the observable user symptom and the exact commercial or release risk (e.g., 'Checkout fails on currency conversion; prevents European customers from completing payments'). Keep technical stack traces in the body for engineering triage.",
    },
    {
      question:
        "How can you prevent customer support teams from misinterpreting raw technical stack traces?",
      answer:
        "Provide a dedicated 'Workaround / User Facing Guidance' line right under the summary. When support staff can read whether an alternative button, page refresh, or temporary step unblocks the customer, they can communicate with users immediately without waiting for a patch.",
    },
    {
      question:
        "Why should acronyms and internal team nicknames be expanded on first use?",
      answer:
        "Because project nicknames and internal acronyms alienate external stakeholders, client partners, and cross-functional teams like Legal or Compliance. Writing the full module name avoids confusion and ensures auditability across the entire organization.",
    },
  ];

  return (
    <>
      {/* Module Title */}
      <Heading
        heading="Audience for the Issue Ticket"
        headingLevel="h2"
        id="audience-for-issue"
        data-testid="heading--audience-for-issue"
      />

      {/* Main Narrative Card */}
      <CourseContent
        imageSrc="images/lms/issue/search/Audience.png"
        imageAlt="Write tickets for an entire array of audience"
        colorClass="lite-blue-r"
        id="audience-for-issue-ticket"
        heading="Write for Everyone Who Might Read It"
        headingLevel="h3"
        data-testid="course-content--audience-for-issue-ticket"
        imagePosition="right"
      >
        <section
          aria-labelledby="audience-for-issue-ticket"
          data-testid="section--audience-for-issue-ticket"
        >
          <p>
            The issue report isn’t just for the development team — it’s for{" "}
            <strong>everyone</strong> who may need to understand the problem.
            While developers, product managers, and QA colleagues are common
            readers, the audience can also include managers, executives, and
            even the CEO, owner, or founder.
          </p>

          <p>
            That’s why every report should be written so <strong>anyone</strong>
            , regardless of technical background, can quickly grasp what’s
            wrong, why it matters, and how to reproduce it.
          </p>

          <p>
            Assume some readers won’t have project access or the ability to
            follow the steps exactly. Your report should stand on its own,
            clearly describing:
          </p>

          <ul data-testid="list--audience-essentials">
            <li>What’s wrong (symptom)</li>
            <li>Why it matters (impact)</li>
            <li>How to reproduce it (clear steps)</li>
          </ul>

          <Callout
            type="tip"
            title="Write for the widest audience 🌎"
            compact
            data-testid="callout--audience-tip"
          >
            Lead with a one-line summary (symptom ➜ impact), then provide clear
            steps and evidence. Explain acronyms on first use.
          </Callout>

          <Heading
            heading="📋 Quick Checklist"
            headingLevel="h4"
            id="audience-checklist-head"
          />
          <ul data-testid="list--audience-checklist">
            <li>✅ Language is clear and avoids heavy jargon.</li>
            <li>✅ Symptom, impact, and reproduction steps are documented.</li>
            <li>
              ✅ Understandable to both technical and non-technical readers.
            </li>
            <li>
              ✅ Role-specific needs (devs, QA, managers, executives) are
              covered.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Role & Requirements Table */}
      <Table
        heading="Who Uses an Issue Ticket & What They Need"
        headingLevel="h3"
        id="issue-ticket-roles"
        colorClass="lite-blue"
        headers={["Role", "Focus / What They Need"]}
        accessors={["col1", "col2"]}
        data-testid="table--issue-ticket-roles"
        rows={roleRows}
      />

      {/* Conclusion Card */}
      <CourseContent
        colorClass="blue"
        heading="🔑 Conclusion"
        headingLevel="h3"
        id="audience-conclusion"
        data-testid="course-content--audience-conclusion"
      >
        <section
          aria-labelledby="audience-conclusion"
          data-testid="section--audience-conclusion"
        >
          <p>
            An issue ticket is more than a technical note — it is a record, a
            communication tool, and a source of truth for everyone involved in
            product delivery. Writing tickets with the full audience in mind
            creates clarity, speeds up resolution, and preserves valuable
            history for future reference.
          </p>
        </section>
      </CourseContent>

      {/* Learning Dialogue */}
      <PrsnUttar
        heading="Audience for the Ticket"
        id="audience-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(Audience);