// src/pages/CheckCase/sections/PilotSteps.jsx
import CourseContent from "@hero/CourseContent";

const BASE = import.meta.env.BASE_URL;

export default function PilotSteps() {
  return (
    <CourseContent
      imageSrc={`${BASE}images/lms/other-topics/pilot.png`}
      imageAlt="Pilot steps for navigation"
      imagePosition="right"
      colorClass="lite-blue-r"
      heading="Pilot Steps: Navigation Only"
      headingLevel="h2"
      id="pilot-steps"
    >
      <p>
        <strong>Pilot steps</strong> move you into the correct state for checks.
        They are not checks. Minimal verification (e.g., page title or role
        badge) is okay to confirm you’re in the right place.
      </p>
      <ul>
        <li>Login → verify page title = “Inbox”.</li>
        <li>Impersonate role → verify role badge shows “Admin”.</li>
        <li>Seed DB rows → verify the row exists before proceeding.</li>
      </ul>
    </CourseContent>
  );
}
