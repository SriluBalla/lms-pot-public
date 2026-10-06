import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IdentitySessionCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-identity-session"
        label="🖨 Print Identity, Auth & Session Checklist"
      />

      <article className="pcs-content" id="cheat-identity-session">
        <CourseContent
          heading="📑 Identity, Auth & Session Seams Cheat Sheet"
          id="identity-session-cheatsheet"
        >
          <p>
            Authentication verifies who knocked at the door; session management determines if the door 
            actually locks when they leave; authorization (RBAC) ensures they cannot open drawers they 
            do not own. Use this cheat sheet as your operational guide for auditing identity seams across 
            the 360° stack.
          </p>
        </CourseContent>

        <HeroTable
          heading="🔍 Identity & Session Auditing: Do’s & Don’ts"
          id="cheatsheet-auth-dodont"
          colorClass="dont"
          headers={["Do", "Don’t"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Inspect session cookies in DevTools for mandatory HttpOnly, Secure, and SameSite flags.",
              col2: "Don’t store raw authentication tokens or secrets in browser LocalStorage.",
            },
            {
              col1: "Test the 'Zombie Back Button' after logout to ensure cached pages do not leak private data.",
              col2: "Don’t assume a visual redirect to the login page proves the session was destroyed on the server.",
            },
            {
              col1: "Directly trigger restricted API endpoints using cURL to verify 403 Forbidden enforcement.",
              col2: "Don’t rely on hidden UI buttons or disabled links as proof of role-based security.",
            },
            {
              col1: "Audit multi-tab concurrency: logging out in Tab A must invalidate active actions in Tab B.",
              col2: "Don’t test user sessions exclusively in a single, isolated browser window.",
            },
          ]}
        />

        <HeroTable
          heading="⚙️ Session Integrity Forensic Matrix"
          id="cheatsheet-session-matrix"
          colorClass="blue"
          headers={["Audit Scenario", "Action to Execute", "What DevTools Must Show", "Failure Risk"]}
          accessors={["col1", "col2", "col3", "col4"]}
          rows={[
            {
              col1: "Cookie Flag Audit",
              col2: "Log in => Open DevTools Application tab => Select Cookies",
              col3: "Session ID has checkmarks under HttpOnly and Secure columns",
              col4: "Session hijacking via Cross-Site Scripting (XSS) if HttpOnly is absent",
            },
            {
              col1: "The Back Button Probe",
              col2: "Log in => View account dashboard => Log out => Click Browser Back button",
              col3: "Immediate redirect to /login; Network returns 401 or pulls zero cached data",
              col4: "Zombie session: subsequent users on public workstations view previous user's data",
            },
            {
              col1: "The Two-Tab Tango",
              col2: "Open Tab 1 & Tab 2 => Log out in Tab 1 => Click 'Submit' in Tab 2",
              col3: "Tab 2 network request fails with HTTP 401 Unauthorized; redirects to Login",
              col4: "Split-brain state: client assumes it is authenticated while server rejected the write",
            },
            {
              col1: "RBAC Direct Deep-Link",
              col2: "Log in as Standard Viewer => Paste deep Admin URL into address bar",
              col3: "HTTP 403 Forbidden status code returned by the gateway router",
              col4: "Privilege escalation: unauthorized users accessing administrative interfaces",
            },
          ]}
        />

        <Callout type="tip" title="📌 The Identity Cardinal Rule" compact>
          A user interface logout button that redirects to the home screen is{" "}
          <strong>not proof of a terminated session</strong>. A session is dead only when the server invalidates 
          the token, wipes the cookie, and rejects subsequent requests with an unambiguous <code>401 Unauthorized</code>.
        </Callout>

        <PrsnUttar
          heading="Quick Reference: Identity & Sessions"
          headingLevel="h2"
          id="cheatsheet-auth-qacontent"
          qaPairs={[
            {
              question: "What is the fastest way to confirm that a logout truly invalidated the session?",
              answer:
                "After logging out in the UI, copy the session cookie or authorization header from your earlier network request. Use cURL to replay a protected API call with that token. If the server responds with 200 OK instead of 401 Unauthorized, the session remains active on the server.",
            },
            {
              question: "Why must every Check Case verify endpoint RBAC rather than UI visibility?",
              answer:
                "Because UI elements are easily bypassed by direct API calls, browser DevTools inspection, or URL manipulation. Endpoint-level verification guarantees that the backend rejects unauthorized actions regardless of client modifications.",
            },
            {
              question: "What is the 'Split-Brain' state in modern web applications?",
              answer:
                "A condition where the client-side JavaScript believes the user is logged in (because local state is intact), but the backend has expired or revoked the session, leading to erratic UI failures, silent errors, and masked 500s.",
            },
            {
              question: "How should a POT document an authentication Check Case?",
              answer:
                "Format using Type-First actions and integrated results: 'Click button Logout => UI redirects to Login URL AND Session Cookies are deleted AND subsequent GET /api/user returns 401 Unauthorized.'",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(IdentitySessionCheatSheet);