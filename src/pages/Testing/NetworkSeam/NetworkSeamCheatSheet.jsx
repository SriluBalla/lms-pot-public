import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function NetworkSeamCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-network-seam"
        label="🖨 Print Network & API Seam Checklist"
      />

      <article className="pcs-content" id="cheat-network-seam">
        <CourseContent
          heading="📑 The Network & API Seam Cheat Sheet"
          id="network-seam-cheatsheet"
        >
          <p>
            The user interface is only a presentation skin. The true operational contract of your software 
            lives in the <strong>Network &amp; API Seam</strong>. Use this cheat sheet as your operational checklist 
            to isolate network payloads, bypass frontend guardrails, and audit asynchronous background workflows.
          </p>
        </CourseContent>

        <HeroTable
          heading="🔍 API & Network Auditing: Do’s & Don’ts"
          id="cheatsheet-network-dodont"
          colorClass="dont"
          headers={["Do", "Don’t"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Inspect the raw response JSON body for actual entity records and attributes.",
              col2: "Don’t trust HTTP 200 status alone as proof of successful business execution.",
            },
            {
              col1: "Replay requests via cURL or Postman to test backend input boundaries directly.",
              col2: "Don’t rely on browser input masks and disabled buttons to validate data constraints.",
            },
            {
              col1: "Validate that error payloads return consistent, structured JSON across all endpoints.",
              col2: "Don’t let frontend catch blocks swallow 500 errors into calm green toast notifications.",
            },
            {
              col1: "Trace asynchronous operations through mock SMTP sandboxes and webhook endpoint logs.",
              col2: "Don’t assume background jobs or transactional emails fired just because the UI spinner stopped.",
            },
          ]}
        />

        <HeroTable
          heading="⚙️ HTTP Status Code Forensics Matrix"
          id="cheatsheet-http-matrix"
          colorClass="blue"
          headers={["Status Code", "Standard Meaning", "Forensic Audit Focus", "Common Trap"]}
          accessors={["col1", "col2", "col3", "col4"]}
          rows={[
            {
              col1: "200 OK",
              col2: "Standard successful response",
              col3: "Verify response body does not contain hidden failure flags or empty record arrays.",
              col4: "The Zombie 200: Server caught an exception and returned 200 with an error string.",
            },
            {
              col1: "201 Created",
              col2: "Resource successfully created",
              col3: "Verify response body contains the newly generated primary key/ID and default audit values.",
              col4: "Resource created without critical relational IDs, causing subsequent reads or edits to fail.",
            },
            {
              col1: "400 / 422",
              col2: "Bad Request / Unprocessable Entity",
              col3: "Verify the response maps actionable error messages to specific input fields.",
              col4: "Generic, unhelpful responses that give no indication of what validation constraint failed.",
            },
            {
              col1: "401 / 403",
              col2: "Unauthorized / Forbidden",
              col3: "Verify whether the session token expired or if user role permissions were enforced.",
              col4: "Frontend fails to redirect to login, leaving the user trapped on a half-rendered dead screen.",
            },
            {
              col1: "500 Server Error",
              col2: "Unhandled internal server crash",
              col3: "Inspect server logs for stack traces, unhandled exceptions, and unhandled promise rejections.",
              col4: "Frontend catches the crash and displays a generic success notification.",
            },
          ]}
        />

        <Callout type="tip" title="📌 The Network First Rule" compact>
          When investigating an issue, always <strong>inspect the Network tab before looking at the code</strong>. 
          The network payload is unambiguous: it shows the exact data the client sent and the exact response the 
          server returned, eliminating guesswork between frontend and backend teams.
        </Callout>

        <PrsnUttar
          heading="Quick Reference: Network & API Seams"
          headingLevel="h2"
          id="cheatsheet-network-qacontent"
          qaPairs={[
            {
              question: "What is the primary benefit of copying requests as cURL?",
              answer:
                "cURL isolates the backend from the frontend. It allows you to replay the exact request instantly, alter parameters to test boundary values, and confirm whether bugs originate in client-side rendering or backend business logic.",
            },
            {
              question: "What causes contract drift between frontend and backend teams?",
              answer:
                "Contract drift happens when backend APIs change data structures, property names, or types without coordinating with frontend consumers or updating documentation, resulting in silent parsing failures.",
            },
            {
              question: "Why are asynchronous webhooks harder to test than standard REST APIs?",
              answer:
                "Because they decouple execution. The initial HTTP request finishes immediately, while the secondary webhook or background worker executes out of band, requiring log inspection, retry tracking, and signature verification.",
            },
            {
              question: "How does a Check Case document an API verification step?",
              answer:
                "Using Type-First actions and integrated results: 'Click button Submit Order => UI displays Confirmation Modal AND POST /api/orders returns 201 Created with order_id.'",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(NetworkSeamCheatSheet);