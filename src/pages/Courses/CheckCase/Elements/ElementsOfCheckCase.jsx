import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import HeroColumn from "@/components/Course/Columns";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ElementsOfCheckCase() {
  return (
    <>
      <HeroColumn
        heading="Check Case Architecture: The Elements"
        id="cc-elements-hero"
        notes="A professional Check Case is not a set of instructions; it is a Functional Contract."
        columns={[
          {
            title: "Core Elements (Required)",
            colorClass: "green-c", // Triggers the 'Elevated Standard' look
            itemsAs: "ul",
            marker: "check",
            items: [
              <><strong>Name</strong> – The "Address" of the check; strictly functional and environment-agnostic.</>,
              <><strong>Order of Execution</strong> – Logical sequencing to ensure repeatability and clarity.</>,
              <><strong>Navigation Steps + Expected Result</strong> – The bulleted path used to reach the test point safely.</>,
              <><strong>Action Steps + Expected Result</strong> – The numbered, atomic movements that define the Product Truth.</>,
            ],
          },
          {
            title: "Supporting Elements (Optional)",
            colorClass: "lite-blue", // Triggers a cleaner, secondary look
            itemsAs: "ul",
            marker: "dash",
            items: [
              <><strong>Screenshots / UI References</strong> – Visual "Target State" reference for the executor.</>,
              <><strong>Master Data Document</strong> – Decoupled inputs (URLs, Users, IDs) linked for execution.</>,
              <><strong>Setup / SQL Setup / Preset Data</strong> – The logic required to establish the structural state.</>,
            ],
          },
        ]}
      />


      <CourseContent
        heading="The Core Pillars of a Check Case"
        headingLevel="h1"
        id="core-pillars-head"
        colorClass="head-color"
      >
      </CourseContent>

      <CourseContent
        id="core-pillars-body"
      >
        <p>
          In the <strong>Product Owner in Test</strong> architecture, we move away from
          traditional "test cases" and toward <strong>Functional Contracts</strong>.
          A Check Case is built on these four pillars, ensuring that the
          <strong>Product Truth</strong> is documented with zero ambiguity.
        </p>
      </CourseContent>

      <CourseContent
        heading="1. Name: The 'Address' of the Check"
        headingLevel="h3"
        id="pillar-name"
      >
        <p>
          The name is the primary identifier. It establishes the "Where" and the
          "What" before the executor even opens the file.
        </p>
        <ul className="bullet-no">
          <li>
            <strong>The Pattern:</strong> <code>Product: Part / Feature: Scenario: Verification</code>
          </li>
          <li>
            <strong>The POT Gem:</strong> Exclude all non-functional variables
            (Browsers/Devices). Keep the name strictly focused on the
            <strong>Functionality</strong> so it remains an immortal record.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="2. Order of Execution: The 'Journey' Sequence"
        headingLevel="h3"
        id="pillar-order"
      >
        <p>
          The <strong>Order</strong> defines where this check sits in the
          Product Journey. It is an essential element because it establishes
          the <strong>System State</strong> before a single click happens.
        </p>

        <ul className="bullet-no">
          <li>
            <strong>The Logic:</strong> By following a prescribed order,
            "Yesterday's Pass" becomes "Today's Setup," significantly
            increasing execution speed and data continuity.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="3. Navigation Steps + Expected Result: The 'Validated Path'"
        headingLevel="h3"
        id="pillar-navigation"
      >
        <p>
          Instead of just "getting there," we verify the path. We use lightweight
          bullet points for movement, integrating checkpoints to ensure the
          application is in the correct state to proceed.
        </p>
        <ul className="bullet-no">
          <li>
            <strong>Format:</strong> Bulleted breadcrumbs with intermediate expectations.
          </li>
          <li>
            <strong>The Logic:</strong> If the navigation fails, the test is
            marked as <strong>"Blocked,"</strong> not "Failed"—this distinguishes
            environmental pathing issues from actual feature defects.
          </li>
          <li>
            <strong>Example:</strong>
            <br />• Navigate to <strong>Settings &gt; Profile</strong> =&gt; <em>page</em> <strong>Profile Settings</strong> loads.
            <br />• Click <em>link</em> <strong>Security</strong> =&gt; <em>Section</em> <strong>Password Management</strong> is visible.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="4. Action Steps + Expected Result: The 'Atomic Truth'"
        headingLevel="h3"
        id="pillar-actions"
      >
        <p>
          This is the heart of the check. These are numbered, atomic movements
          where every action is immediately followed by its observable consequence.
          This is the definitive contract of the feature's behavior.
        </p>

        <ul className="bullet-no">
          <li>
            <strong>Format:</strong> Numbered interactions using <strong>Type First</strong> nomenclature.
          </li>
          <li>
            <strong>The Integrated Truth:</strong>
            <ol>
              <li>Type in <em>input field</em> <strong>New Password</strong> = <code>[Master_Data:Secure_Pass]</code>.</li>
              <li>Click <em>button</em> <strong>Update</strong> =&gt; <strong>confirmation banner</strong> <strong>"Success"</strong> appears.</li>
              <li>Look in <strong>BD</strong> =&gt; <strong>Database record</strong> for <code>user_status</code> = 1.</li>
            </ol>
          </li>
        </ul>
      </CourseContent>

      <HeroTable
        heading="The Core Elements Summary"
        id="core-elements-summary"
        colorClass="course-color"
        headers={["Element", "Purpose", "POT Gem"]}
        accessors={["element", "purpose", "gem"]}
        rows={[
          {
            element: "Name",
            purpose: "The Address.",
            gem: "Environment-agnostic; purely functional.",
          },
          {
            element: "Order",
            purpose: "The Journey.",
            gem: "Establishes system state dependency.",
          },
          {
            element: "Navigation",
            purpose: "The Path.",
            gem: "Bulleted breadcrumbs with 'Blocked' logic.",
          },
          {
            element: "Action",
            purpose: "The Truth.",
            gem: "Integrated results (UI, API, and DB).",
          },
        ]}
      />
      <CourseContent
        heading="The Core Four: The Blueprint of Truth"
        id="core-four-elements"
      >
        <p>
          A professional Check Case is not a set of instructions; it is a <strong>Functional Contract</strong>.
          To serve as a reliable Source of Truth, every check must be built upon these
          four non-negotiable pillars:
        </p>

        <HeroTable
          heading="The Required Core Elements"
          id="core-elements-table"
          colorClass="blue-c"
          headers={["Pillar", "The Product Owner in Test Purpose"]}
          accessors={["pillar", "purpose"]}
          rows={[
            {
              pillar: "1. Name (The Address)",
              purpose: "Identifies the exact functional scope. It is environment-agnostic and strictly hierarchical.",
            },
            {
              pillar: "2. Order (The Sequence)",
              purpose: "Defines where this check sits in the Product Journey. It establishes the System State before a single click happens.",
            },
            {
              pillar: "3. Navigation + Expected Result",
              purpose: "The 'Bulleted Breadcrumbs' that move the executor to the Test Point while validating the path is stable.",
            },
            {
              pillar: "4. Action + Expected Result",
              purpose: "The 'Heartbeat' of the check. Atomic, numbered movements that manifest and verify the Product Truth simultaneously.",
            },
          ]}
        />

        <Callout type="warning" title="The Integration Rule" compact>
          <strong>Expected Results</strong> are no longer a separate section at the end.
          In the POT framework, they are integrated into <strong>every</strong> Navigation and Action step.
          If a step doesn't have a result, it’s a guess—not a check.
        </Callout>

        <p>
          Without these four pillars, a Check Case is merely a <strong>'reproduction script'</strong> for an issue.
          With them, it becomes a <strong>'functional blueprint'</strong> that can be
          handed to an automation engineer, a stakeholder, or a new developer with
          zero ambiguity.
        </p>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/checkcase/elements/CCPurpose.png`}
        imageAlt="The POT Purpose"
        heading="The Purpose: Documenting the Product Truth"
        id="check-case-purpose-refined"
      >
        <section id="check-case-purpose-content">
          <p>
            A Check Case is the <strong>ultimate technical contract</strong> of a feature.
            It is not a blind reflection of a requirement document; it is a
            documented reality captured after thorough exploration of the code,
            the APIs, and the database.
          </p>

          <ul className="bullet-no">
            <li>
              <strong>Define the Source of Truth:</strong> Establish the definitive,
              repeatable path for how a feature functions in reality. We don't
              document what we <i>hope</i> happens; we document the
              <strong>Product Truth</strong>.
            </li>
            <li>
              <strong>Maximize Execution Speed:</strong> By using a decoupled
              architecture (Master Data + Pre-requisites), we eliminate setup
              bloat. This allows for rapid verification without sacrificing
              depth.
            </li>
            <li>
              <strong>Build Deep Product Knowledge:</strong> The act of creating
              a Check Case forces the POT to understand the <strong>full stack</strong>.
              Execution is an opportunity to learn the data flows, API
              responses, and DB triggers—not just the UI buttons.
            </li>
            <li>
              <strong>Document the Full Integration:</strong> A check is
              incomplete if it only stays on the surface. We document the
              <strong>360-degree Truth</strong>, including the Network
              calls (API) and the persistent state changes (Database).
            </li>
            <li>
              <strong>Guard Against Regressions:</strong> Build a living
              library that protects the product's core logic. If a refactor
              breaks a DB trigger, the Check Case catches it because the
              <strong>Expected Result</strong> includes the DB verification.
            </li>
          </ul>



          <Callout type="info" title="The POT Mindset" compact>
            Stop relying blindly on requirements. Explore the feature, find
            how it <strong>actually</strong> works, and document that truth
            as the standard for everyone else to follow.
          </Callout>
        </section>
      </CourseContent>
    </>
  );
}

export default memo(ElementsOfCheckCase);