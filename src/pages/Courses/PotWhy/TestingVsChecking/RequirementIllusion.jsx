import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function RequirementIllusion() {
  const forensicRows = [
    {
      dimension: "Visual Usability & Contrast",
      requirement: "Brand colors implemented per design token specifications.",
      checking: "PASS: Submit button matches declared hex token #E2E8F0.",
      reality:
        "Light grey text over pale pastel background. In high ambient glare or on standard office monitors, the button disappears entirely.",
    },
    {
      dimension: "Viewport & Virtual Keyboards",
      requirement: "Form container auto-scales to 100% responsive width.",
      checking: "PASS: Form element width auto-scales on mobile viewport.",
      reality:
        "When the virtual soft keyboard pops open, it shoves the form action bar below the fold with scrolling disabled, blocking submission.",
    },
    {
      dimension: "Accessibility (WCAG AA)",
      requirement: "Input elements include aria-label attributes.",
      checking: "PASS: Labels match accessibility audit attributes.",
      reality:
        "Keyboard tab navigation skips from Username directly to 'Forgot Password', completely bypassing the Password input field.",
    },
    {
      dimension: "Security & Account Takeover",
      requirement: "Allow users to update password without re-entering old password for faster UX.",
      checking: "PASS: Types new password, clicks Save, and confirmation banner appears.",
      reality:
        "Catastrophic vulnerability. Anyone passing an unlocked workstation can hijack the account in five seconds with zero authentication.",
    },
    {
      dimension: "The Zombie Pass (Data Dropped)",
      requirement: "Display green confirmation toast when customer clicks Save Profile.",
      checking: "PASS: Toast pops up saying 'Profile Updated Successfully' within 500ms.",
      reality:
        "Silent 500 error. The client sent malformed JSON, the server threw an unhandled exception, and the database record was never created.",
    },
    {
      dimension: "Session & Multi-Tab Isolation",
      requirement: "Persist session authentication token across browsing.",
      checking: "PASS: Bearer token writes to browser storage.",
      reality:
        "Logging out in Tab A leaves Tab B completely authenticated. Clicking the browser Back button re-renders cached financial statements from disk.",
    },
    {
      dimension: "Concurrency & Race Conditions",
      requirement: "Allow customers to redeem onboarding promo credit code.",
      checking: "PASS: Submitting valid coupon credits $25 to account balance.",
      reality:
        "Opening the checkout page in two browser tabs and clicking 'Redeem' simultaneously bypasses row locking, crediting $50 from a single-use coupon.",
    },
    {
      dimension: "High-Volume Friction",
      requirement: "Require 4-step modal confirmation dialog before deleting audit row.",
      checking: "PASS: All four modal dialogs appear in sequence exactly as specified.",
      reality:
        "Workflow collapse. An admin pruning 50 obsolete rows is forced through 200 modal clicks, turning a 5-minute cleanup into an hour of misery.",
    },
  ];

  return (
    <>
      <Heading
        id="requirement-illusion-intro"
        heading="The Requirement Illusion"
        headingLevel="h2"
      />

      <CourseContent
        id="the-illusion-overview"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/checking/4-RealityGaps.png"
        imageAlt="Requirement compliance masking deep software reality failures"
        imagePosition="right"
      >
        <p>
          A feature can satisfy every single bullet point in a Jira card, turn every automated assertion green, and still fail completely in the hands of a user.
        </p>
        <p>
          Take a standard authentication story: <em>&quot;The application shall provide a dedicated login page. Upon providing valid credentials, the user is authenticated and redirected to /dashboard.&quot;</em>
        </p>
        <p>
          A developer writes the code. You type valid credentials, hit enter, and land on <code>/dashboard</code>. The automated check passes. The ticket Acceptance Criteria are signed off. Under a clerical checking mindset, the card is closed and everyone moves on.
        </p>
        <p>
          Testing begins precisely where this checking ends. A requirement only describes what someone remembered to write down under ideal circumstances. It says nothing about ambient screen glare, soft keyboard traps, unhandled payload boundaries, concurrent tabs, or silent database errors.
        </p>
        <p>
          When you inspect the running software across the full stack (UI, Network calls, and Database persistence), the reality beyond the requirement becomes immediately clear.
        </p>
      </CourseContent>

      <CourseContent
        id="the-four-reality-gaps"
        heading="The Four Reality Gaps Beyond the Requirement"
        headingLevel="h3"
      >
        <p>
          Requirements capture intent on paper, but software operates in a dynamic runtime environment. Features encounter four primary operational gaps that specifications rarely anticipate:
        </p>
        <ul>
          <li>
            <strong>1. Missed Upstream &amp; Network Dependencies:</strong> A ticket says: <em>&quot;Send welcome SMS on registration.&quot;</em> The check mocks the third-party gateway, receives a 200 OK, and stamps PASS. In production, the carrier gateway experiences network latency; the synchronous thread blocks, the worker times out, and the user's browser locks up on an infinite spinner.
          </li>
          <li>
            <strong>2. Infrastructure &amp; Memory Limitations:</strong> A ticket says: <em>&quot;Export customer ledger to CSV.&quot;</em> The check runs with 10 sample records and passes instantly. In production, an enterprise client exports 150,000 records; the unpaginated query consumes container memory and triggers an Out-of-Memory crash that kills the service instance.
          </li>
          <li>
            <strong>3. Unforeseen Real-World Usage:</strong> A ticket says: <em>&quot;Apply discount code to order.&quot;</em> Checking verifies that clicking Apply adds 15% off. A customer opens two browser windows side by side and clicks Apply at the exact same millisecond. Without row-level locking or idempotency keys, both requests process and double-dip the discount.
          </li>
          <li>
            <strong>4. Platform &amp; Environmental Drift:</strong> A feature verified in Chrome breaks silently when an operating system update deprecates cross-origin cookie policies or changes mobile virtual keyboard viewport heights. The code never changed, the ticket remains satisfied, but the product is broken.
          </li>
        </ul>
      </CourseContent>

      <Table
        id="forensic-breakdown-table"
        heading="Forensic Reality: Requirement Met vs. Live System Reality"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={[
          "Quality Dimension",
          "Documented Requirement",
          "The Checking Verdict",
          "The Live System Reality",
        ]}
        accessors={["dimension", "requirement", "checking", "reality"]}
        rows={forensicRows}
      />

      <Callout type="warning">
        <strong>The Requirement Blindfold:</strong> Every single requirement in the table above was 100% satisfied. Every automated check logged a green PASS. Yet the software remained unreadable, insecure, inaccessible, and prone to silent data loss. Requirements capture early business intent on paper; testing audits runtime reality.
      </Callout>

      <CourseContent
        id="auditing-software-reality"
        heading="Testing Software as Software, Not as Paperwork"
        colorClass="lite-blue"
        headingLevel="h3"
      >
        <p>
          When teams treat the ticket as the sole definition of quality, developers optimize only for the ticket's text, and testers check off those same lines. Both succeed at the micro-level, but the integrated product disintegrates at the macro-level.
        </p>
        <p>
          A Product Owner in Test evaluates software as software. We do not ask: <em>&quot;Did this follow the sentence written three weeks ago?&quot;</em> We ask:
        </p>
        <ul>
          <li>Does this screen remain readable and usable under extreme real-world conditions?</li>
          <li>Does clicking Save actually commit durable rows into the relational database, or is the UI swallowing an API exception?</li>
          <li>Does this state survive multiple tabs, rapid clicks, and erratic browser navigation?</li>
        </ul>
        <p>
          Uncovering a disconnect between the requirement and the software's real behavior is not about catching a developer in a mistake. It reveals what the system actually does so the team can harden the architecture.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-requirement-breakdown"
        heading="The Requirement Illusion"
        qaPairs={[
          {
            question: "Why do acceptance criteria routinely fail to capture visual and usability defects?",
            answer:
              "Acceptance criteria are written as functional bullet points, not sensory human experiences. A ticket says 'Display login button.' It does not account for color contrast ratios under sunlight, screen glare on office monitors, virtual keyboards covering input fields on mobile screens, or cognitive confusion.",
          },
          {
            question: "Can code that completely satisfies the written ticket requirement still be a critical bug?",
            answer:
              "Yes. A ticket might explicitly state: 'Allow users to change their password in settings without entering their existing password to streamline the flow.' Meeting that requirement produces code that passes every ticket check, but in production, it creates an immediate account-takeover risk on any unattended workstation. Product truth overrides ticket compliance.",
          },
          {
            question: "What exactly is a 'Zombie Pass'?",
            answer:
              "A Zombie Pass occurs when an automated check confirms that a UI success banner appeared, while remaining completely blind to the fact that the backend API returned a 500 error and the database dropped the record. The requirement on the ticket was met, but the software lied to the user.",
          },
          {
            question: "Who is responsible for checking that the basic ticket requirement was met?",
            answer:
              "The developer who built the feature. Before declaring code ready, engineering verifies that their implementation meets the stated ticket criteria. Automated unit and component checks back that up. The Product Owner in Test explores what happens beyond those paper boundaries—probing edge behaviors, security seams, and data persistence.",
          },
          {
            question: "How should a tester report an issue when the software did exactly what the ticket asked for, but it clearly damages the product?",
            answer:
              "Do not log it as a developer coding error—that triggers defensive arguments. Log it as a product risk or architectural gap. Frame it around system reality: 'The ticket AC was met, but it introduces an open security loophole' or 'it triggers an unhandled database transaction lock.' This keeps the focus on product integrity rather than personal blame.",
          },
        ]}
      />
    </>
  );
}

export default memo(RequirementIllusion);