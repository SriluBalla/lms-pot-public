import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function DemoTheProduct() {
  const contrastColumns = [
    {
      title: "Superficial Sprint Demos",
      colorClass: "rose",
      content: (
        <ul>
          <li>Rehearsing a scripted 'happy path' on a local machine to make features look finished.</li>
          <li>Hiding broken edge cases and skipping integrations to avoid uncomfortable questions.</li>
          <li>Focusing purely on visual UI layout without touching the backend or database.</li>
          <li>Failing to prove whether data persisted or whether third-party services were reached.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Live Full-Stack Demos",
      colorClass: "teal",
      content: (
        <ul>
          <li>Executing live Check Cases end-to-end on integrated lower environments.</li>
          <li>Transparently revealing both what works and what does not work across the system.</li>
          <li>Simultaneously displaying UI state, network payloads, and database table rows.</li>
          <li>Empowering engineering and business leadership to make informed Go/No-Go decisions.</li>
        </ul>
      ),
    },
  ];

  const demoTrackHeaders = [
    "Demonstration Track",
    "Target Audience",
    "Primary Demonstration Method",
    "Decision Enabled",
  ];

  const demoTrackAccessors = ["track", "audience", "method", "decision"];

  const demoTrackRows = [
    {
      track: "Technical Architecture Demo",
      audience: "Lead Architects, Backend Developers, DBAs",
      method: "Dual-monitor execution showing UI triggers alongside DevTools network calls and live SQL record mutations",
      decision: "Code stability, transaction commit safety, and architectural refactoring needs",
    },
    {
      track: "Business & Stakeholder Demo",
      audience: "Business Product Owners, Operations, Executive Leadership",
      method: "Unscripted execution of customer journeys, business rule edge cases, and Check Case coverage passes",
      decision: "Commercial release readiness, user adoption risks, and operational rollout timing",
    },
    {
      track: "Release & Operations Walkthrough",
      audience: "DevOps, Release Engineers, SREs",
      method: "Validation of deployment migration scripts, seed data execution, and environment health checks",
      decision: "Deployment window confidence, rollback necessity, and monitoring alarm thresholds",
    },
  ];

  const qaPairs = [
    {
      question: "Why should the Product Owner in Test lead the product demo instead of the developer who built the feature?",
      answer: "A developer naturally demonstrates the specific path they coded, often avoiding unhandled edge conditions. The POT demonstrates the product as an integrated whole, running live Check Cases that expose how data moves across microservices, how tables are updated, and where system boundaries experience friction.",
    },
    {
      question: "What is the concrete purpose of demonstrating 'how the product does not work' during a release demo?",
      answer: "Concealing known defects leads to emergency production outages and customer mistrust. Demonstrating existing defects, unhandled states, and known gaps provides stakeholders with transparent, empirical facts. This allows the team to make a calculated business decision rather than guessing at readiness.",
    },
    {
      question: "Does leading the product demo mean the POT decides whether a product ships to production?",
      answer: "No. The POT is not a release gatekeeper. The POT provides clear, unvarnished visibility into software reality through the demo. The final Go/No-Go decision remains a collective business choice made by the commercial Product Owner and Engineering leadership.",
    },
  ];

  return (
    <>
      <Heading
        id="demonstrating-the-product"
        heading="Demonstrating the Product: The Full-Stack Walkthrough"
        headingLevel="h2"
      />

      <CourseContent
        id="demonstrating-product-context"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/product-responsibilities/Demo-Product.png"
        imagePosition="right"
        imageAlt="Product Owner in Test conducting a dual-screen full-stack live product demonstration"
      >
        <p>
          Sprint reviews in many organizations have devolved into superficial theater. Teams demonstrate cherry-picked happy paths running on local developer environments, clicking only on approved buttons while avoiding any action that might expose a crash. Stakeholders applaud, the ticket is marked accepted, and the application breaks immediately in staging.
        </p>
        <p>
          The POT conducts a live, transparent demonstration of the product's operational reality. By executing standardized Check Cases on integrated lower environments, the POT shows the engineering and business teams exactly how the software works inside and out. The POT explains how data is stored, processed, and reused—giving leadership an objective assessment of true product health.
        </p>
      </CourseContent>

      <Columns
        id="demonstrating-product-comparison"
        heading="Demo Reality: Scripted Theater vs. Operational Truth"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Demonstration Mandate:</strong> The purpose of a demo is not to seek validation or flatter the engineering team. It is an empirical walkthrough of software truth—revealing what works reliably, what fails under edge conditions, and how data persists across the stack.
      </Callout>

      <Table
        id="demo-tracks-table"
        heading="Dual-Track Demonstration Framework"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={demoTrackHeaders}
        accessors={demoTrackAccessors}
        rows={demoTrackRows}
      />

      <PrsnUttar
        id="prsn-demonstrating-product"
        heading="Inquiries: Demonstrating the Product"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(DemoTheProduct);