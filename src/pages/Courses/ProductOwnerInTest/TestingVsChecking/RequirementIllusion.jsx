import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function RequirementIllusion() {
  const forensicRows = [
    {
      dimension: "Visual Usability & Colors",
      requirement: "Brand colors implemented per design token specifications.",
      checking: "PASS: Submit button background matches the declared hex token #E2E8F0.",
      reality: "Light grey text over a pale pastel background. In high ambient glare or on standard office monitors, the button disappears entirely, leaving users unable to locate the submission trigger.",
    },
    {
      dimension: "Layout & Viewport Shift",
      requirement: "Login container scales on responsive mobile resolutions.",
      checking: "PASS: Form element width auto-scales to 100% viewport width.",
      reality: "When the virtual keyboard opens, the password input drops below the fold and obscures the primary submit action, forcing users into frustrating manual viewport panning.",
    },
    {
      dimension: "Accessibility (WCAG AA)",
      requirement: "Accessible input elements for assistive devices.",
      checking: "PASS: Input elements include aria-label attributes.",
      reality: "Keyboard tab progression jumps from Username directly to 'Forgot Password', skipping Password completely. Screen readers fail to announce dynamic error toasts.",
    },
    {
      dimension: "Security & Account Takeover",
      requirement: "Allow users to update password from profile settings without re-entering existing password for faster UX.",
      checking: "PASS: User inputs new password, clicks Update, and banner confirms update.",
      reality: "Catastrophic security loophole. Anyone walking past an unattended unlocked laptop can take over an account in five seconds without entering the current password.",
    },
    {
      dimension: "Payload Boundaries & Leaks",
      requirement: "Authenticate valid credentials and redirect.",
      checking: "PASS: Valid credentials return status 200 and redirect to /dashboard.",
      reality: "Form submission dispatches credentials via unmasked query parameters. Entering a 5,000-character payload returns an unhandled 500 error exposing internal database table names and stack traces.",
    },
    {
      dimension: "Silent Server Failure (Zombie Pass)",
      requirement: "Display green confirmation toast when customer clicks Save Profile.",
      checking: "PASS: Green toast displays 'Profile Updated Successfully' within 500ms.",
      reality: "The client dispatched malformed JSON. The backend API secretly returned a 500 Internal Server Error and dropped the payload. Nothing changed in the database, but the UI lied to the user.",
    },
    {
      dimension: "Session & Multi-Tab Isolation",
      requirement: "Persist session authentication token across browsing.",
      checking: "PASS: Authenticated bearer token writes to browser storage.",
      reality: "Authenticating in Tab A leaves Tab B in an unauthenticated state. Logging out and clicking the browser Back button re-renders cached sensitive financial statements directly from disk history.",
    },
    {
      dimension: "High-Volume Workflow Friction",
      requirement: "Require 4-step modal confirmation dialog before allowing an admin to delete an audit log row.",
      checking: "PASS: All four modal dialogs appear in sequence exactly as specified.",
      reality: "Workflow collapse. An admin pruning 50 obsolete rows is forced through 200 modal clicks, turning a 5-minute cleanup chore into an hour of pure user frustration.",
    },
    {
      dimension: "Race Conditions & Rapid Edits",
      requirement: "Allow customers to redeem an onboarding promotional credit code.",
      checking: "PASS: Submitting valid promo code credits $25 to the account balance.",
      reality: "Opening the checkout page in two browser tabs and clicking 'Redeem' at the exact same millisecond bypasses database row locking, crediting $50 from a single-use coupon.",
    },
    {
      dimension: "Integration Latency & Seams",
      requirement: "When a customer signs up, send a confirmation SMS via third-party gateway.",
      checking: "PASS: The mock SMS gateway service responds with 200 OK.",
      reality: "Live carrier route experiences upstream network latency. The synchronous thread blocks the worker process, locking the entire frontend on an infinite loading spinner.",
    },
  ];

  return (
    <>
      <Heading
        id="login-requirement-breakdown"
        heading="The Checkbox Fallacy"
        headingLevel="h2"
      />

      <CourseContent
        id="requirement-vs-reality-overview"
        heading="PASS on Paper, Broken in Reality"
        colorClass="lite-blue-r"
        headingLevel="h3"
      >
        <p>
          In modern software delivery, a dangerous assumption persists: if code satisfies the explicit bullet points of a Jira ticket, the feature is tested and complete.
        </p>
        <p>
          Consider a typical authentication specification: <em>"The application shall provide a dedicated login page for users. Upon providing valid credentials, the user is authenticated and redirected to the dashboard."</em>
        </p>
        <p>
          Engineering ships the code. Entering valid credentials redirects to <code>/dashboard</code>. The automated assertion turns green. The Acceptance Criteria are checked off. Under a checking mindset, the story is closed, points are tallied, and delivery proceeds.
        </p>
        <p>
          Testing begins precisely where this checking ends. A requirement only describes what someone had the foresight to write down under ideal circumstances. It says nothing about ambient screen glare, keyboard focus traps, unhandled payload sizes, race conditions, or silent database failures. When working software is explored across the full stack (UI, API, and Database), the reality beyond the requirement collapses into view.
        </p>
      </CourseContent>

      <Table
        id="forensic-breakdown-table"
        heading="Requirement Met vs. Live System Reality"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={[
          "Quality Dimension",
          "Documented Requirement",
          "The Checking Verdict",
          "The Live System Reality",
        ]}
        accessors={["dimension", "requirement", "checking", "reality"]}
        rows={forensicRows}
      />

      <Callout variant="warning">
        <strong>The Requirement Blindfold:</strong> Every requirement in the table above was 100% satisfied. Every automated check logged a green PASS. Yet the application remained unreadable, insecure, inaccessible, and prone to silent data loss. Requirements capture early business intent on paper; testing audits runtime reality.
      </Callout>

      <PrsnUttar
        id="prsn-requirement-breakdown"
        heading="The Requirement Illusion"
        qaPairs={[
          {
            question: "Q: Why do acceptance criteria routinely fail to capture visual and usability defects?",
            answer:
              "A: Acceptance criteria are written as functional bullet points, not sensory human experiences. A ticket specifies 'Display login button.' It does not account for contrast ratios under sunlight, screen glare on budget monitors, virtual keyboards covering input fields on mobile screens, or cognitive confusion.",
          },
          {
            question: "Q: Can something that completely satisfies the written ticket requirement still be a critical bug?",
            answer:
              "A: Yes. A ticket might explicitly request: 'Allow users to change their password in settings without entering their existing password.' Meeting that requirement produces code that passes every ticket check, but in production, it creates an immediate account-takeover risk on any unattended laptop. Product truth overrides ticket compliance.",
          },
          {
            question: "Q: What is a 'Zombie Pass'?",
            answer:
              "A: A Zombie Pass occurs when an automated check or ticket inspector confirms that a UI success banner appeared, while remaining completely blind to the fact that the backend API returned a 500 error and the database dropped the record. The requirement on the ticket was met, but the software lied to the user.",
          },
          {
            question: "Q: Who is responsible for checking that the basic ticket requirement was met?",
            answer:
              "A: The developer who wrote the feature. Before declaring code ready, engineering verifies that their implementation meets the stated ticket criteria. The Product Owner in Test explores what happens beyond those paper boundaries—probing edge behaviors, security seams, and data persistence.",
          },
        ]}
      />
    </>
  );
}

export default memo(RequirementIllusion);