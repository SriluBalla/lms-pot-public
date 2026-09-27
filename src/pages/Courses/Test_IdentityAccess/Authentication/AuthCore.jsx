import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import IssueExample from "@/components/Course/IssueExample";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;


function AuthCore() {
  return (
    <>

      <CourseContent
        heading="Core Access Verification (The Accept Logic)"
        headingLevel="h1"
        id="auth-core-heading"
        colorClass="head-color"
      >
        </CourseContent>
        
          {/* --- Section 1: Intro & Theory --- */}
          <CourseContent
            imageSrc={`images/lms/auth/gatekeeper_concept.png`}
            imagePosition="right"
            imageAlt="Authentication Logic Gates"
            id="auth-core-verification"
          >
            <p>
              <strong>The Mathematical Gate.</strong>
            </p>
            <p>
              The primary function of the "Gatekeeper" is identifying valid users.
              In this phase, the <strong>Acceptance Criteria</strong> of the
              authentication logic are verified. The system must grant access{" "}
              <em>if and only if</em> the mathematical conditions (
              <code>Identity + Credential = True</code>) are met.
            </p>
            <p>
              This extends beyond simple login functionality. The validation ensures
              the system correctly processes the handshake, issues the correct
              "Wristband" (Session Token), and redirects the user to the correct
              location.
            </p>

            <Callout type="info" title="The POT Mindset" compact>
              The focus must be on the <strong>Token</strong>, not just the
              Dashboard. A successful login is defined by the creation of a session,
              not merely a UI redirect.
            </Callout>

            <Callout type="warning" title="Common Pitfall: The False 200 OK" compact>
              Some legacy apps return an HTTP <code>200 OK</code> status even when
              login fails, containing an error message in the JSON body. Inspection
              of the <strong>Response Body</strong> is required during verification.
            </Callout>
          </CourseContent>

          {/* --- Section 2: The Scenarios (HeroTable) --- */}
          <HeroTable
            heading="🧪 Execution Guide: Core Scenarios"
            id="auth-core-scenarios"
            colorClass="lite-blue-r"
            headers={["Scenario & Action", "System Verification / Validation"]}
            accessors={["scenario", "validation"]}
            rows={[
              {
                scenario: (
                  <>
                    <strong>Scenario 1: Standard Login</strong>
                    <ul>
                      <li>
                        Enter valid <code>Username</code> and valid{" "}
                        <code>Password</code>.
                      </li>
                      <li>
                        Click <strong>Login</strong>.
                      </li>
                    </ul>
                  </>
                ),
                validation: (
                  <ul>
                    <li>
                      <strong>Browser Validation:</strong> Redirection to the
                      Dashboard/Landing page occurs.
                    </li>
                    <li>
                      <strong>Network Validation:</strong> Observation of{" "}
                      <code>POST /login</code> with Status <code>200 OK</code>.
                    </li>
                    <li>
                      <strong>Asset Validation:</strong> Inspection of{" "}
                      <strong>Cookies/Storage</strong> reveals a{" "}
                      <code>JSESSIONID</code> or <code>JWT Token</code>.
                    </li>
                  </ul>
                ),
              },
              {
                scenario: (
                  <>
                    <strong>Scenario 2: Case Sensitivity Check</strong>
                    <ul>
                      <li>
                        <strong>Step A:</strong> Enter username in mixed case (e.g.,{" "}
                        <code>jOhnDoE</code>).
                      </li>
                      <li>
                        <strong>Step B:</strong> Enter password in mixed case (e.g.,{" "}
                        <code>pAsS123</code>).
                      </li>
                    </ul>
                  </>
                ),
                validation: (
                  <ul>
                    <li>
                      <strong>Step A Result:</strong> Login <strong>Success</strong>.
                      (Usernames identify the human entity regardless of
                      capitalization).
                    </li>
                    <li>
                      <strong>Step B Result:</strong> Login <strong>Failure</strong>.
                      (Passwords are cryptographic keys; 'A' is not 'a').
                    </li>
                  </ul>
                ),
              },
            ]}
          />

          {/* --- Section 3: Defect Reporting Example (IssueExample) --- */}
          <IssueExample
            heading="Example Finding: The 'False 200' Trap"
            HeadingTag="h3"
            className="issue-list"
            issueTitle="Login fails silently with HTTP 200 OK"
            symptom="User clicks login, button spins, then resets. No error message displayed."
            evidence="Network tab shows 'POST /login' returned Status 200, but Response Body contained { 'error': 'Invalid Credential' }."
            impact="Monitoring tools will miss this failure because they only alert on 4xx/5xx errors."
            why="Backend API is misconfigured to swallow exceptions and return success codes."
            attach="network_log_200_fail.png"
            expected={`Server should return HTTP 401 Unauthorized for invalid credentials.`}
            actual={`Server returns HTTP 200 OK with error details hidden in the JSON body.`}
          />

          {/* --- Section 4: Deep Technical Insight (Q&A) --- */}
          <PrsnUttar
            heading="🕵️ Investigator's FAQ"
            id="auth-core-faq"
            qaPairs={[
              {
                question:
                  "Why is the Network tab checked if the UI loads successfully?",
                answer:
                  "The UI can display misleading states. A frontend might cache a previous session and display the dashboard even if the server rejected the login. Verification via the 'Network' tab confirms the server actively accepted the request.",
              },
              {
                question:
                  "What is the distinction between Case Insensitivity and Weakness?",
                answer:
                  "Allowing 'User1' and 'user1' to match is a Usability feature (Case Insensitivity). Allowing 'Pass1' and 'pass1' to match is a Security Vulnerability (Weak Encryption). The system must be validated to ensure this distinction exists.",
              },
            ]}
          />

          {/* --- Section 5: Philosophy Comparison --- */}
          <HeroColumn
            colorClass="blue"
            heading="The Evolution of Testing: QA vs. POT"
            qa={
              <>
                <b>Traditional QA (The Checklist):</b>
                Focuses on the surface behavior.
                <ul>
                  <li>
                    <strong>Action:</strong> Type User/Pass, Click Login.
                  </li>
                  <li>
                    <strong>Check:</strong> "Is the Home Page visible?"
                  </li>
                  <li>
                    <strong>Result:</strong> Pass.
                  </li>
                </ul>
              </>
            }
            pot={
              <>
                <b>Product Owner in Test (The Architect):</b>
                Focuses on the data exchange.
                <ul>
                  <li>
                    <strong>Action:</strong> Type User/Pass, Monitor Network.
                  </li>
                  <li>
                    <strong>Check:</strong> "Did the server return a 200 OK? Is the
                    JWT payload correct? Is the Cookie HTTPOnly?"
                  </li>
                  <li>
                    <strong>Result:</strong> Verified System Integrity.
                  </li>
                </ul>
              </>
            }
          />
    </>
  );
}

export default memo(AuthCore);
