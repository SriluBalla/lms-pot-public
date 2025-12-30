import PrintButton from "@components/LMS/PrintButton";
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function AuthIntro() {
  return (
    <>

      <CourseContent
        imageSrc={`images/lms/qc/Manufacturing_QC.png`}
        imageAlt="Sample image"
        id="manufacturing-qc"
        heading="The Lock, The Key, and The Bouncer."
      >

        <p>Authentication is the perimeter defense of your application. It is the first line of code that interacts with the outside world, responsible for distinguishing between valid users, confused customers, and malicious bots.</p>

        <p>In this module, we abandon the simplistic view of "Happy Path" testing. Instead, we analyze the authentication mechanism as a complete system of logic gates and parsers. We will not just verify that a user <em>can</em> log in; we will certify that the system is resilient enough to handle whatever knocks on the door.</p>

        <p><strong>What we will cover:</strong></p>
        <ul>
          <li><strong>Core Access Verification:</strong> Validating the mathematical "Accept Criteria" that grants entry (Standard Login, SSO, MFA).</li>
          <li><strong>Security Enforcement:</strong> Testing the "Reject Criteria" to ensure the system blocks unauthorized access and throttles abuse without leaking intelligence.</li>
          <li><strong>Input Resilience:</strong> Stress-testing the input parsers with injection payloads, buffer overflows, and encoding edge cases.</li>
          <li><strong>State Synchronization:</strong> Ensuring the user's identity is consistent across tabs, windows, and caches.</li>
          <li><strong>Interface Hygiene:</strong> Verifying the privacy and usability standards of the login UI (masking, clipboard security).</li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="Core Access Verification (The Accept Logic)"
        headingLevel="h1"
        id="auth-core-heading"
        colorClass="head-color"
      >
        </CourseContent><CourseContent
        imageSrc={`images/lms/auth/gatekeeper_concept.png`}
        imagePosition="right"
        imageAlt="Authentication Logic Gates"
        id="auth-core-verification"
      >
        <p>
          <strong>The Mathematical Gate.</strong>
        </p>
        <p>
          We start with the primary function of the "Gatekeeper": identifying valid users.
          In this phase, we verify the <strong>Acceptance Criteria</strong> of the authentication logic.
          The system must grant access <em>if and only if</em> the mathematical conditions
          (<code>Identity + Credential = True</code>) are met.
        </p>
        <p>
          This goes beyond "can I log in?" We are validating that the system correctly
          processes the handshake, issues the correct "Wristband" (Session Token), and
          redirects the user to the correct location.
        </p>

        <Callout type="info" title="The POT Mindset" compact>
          Don't just look for the Dashboard. Look for the <strong>Token</strong>.
          A successful login is defined by the creation of a session, not just a UI redirect.
        </Callout>

        <Callout type="warning" title="Common Pitfall: The False 200 OK" compact>
          Some legacy apps return an HTTP <code>200 OK</code> status even when login fails,
          containing an error message in the JSON body. Always inspect the <strong>Response Body</strong>
          verification steps.
        </Callout>
      </CourseContent>

      {/* --- Section 2: The Scenarios (Action vs Verification) --- */}
      <HeroTable
        heading="🧪 Execution Guide: Core Scenarios"
        id="auth-core-scenarios"
        colorClass="lite-blue-r"
        headers={["User Action (The Trigger)", "System Verification (The Detective Work)"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1:
              "<strong>Scenario 1: Standard Login</strong><br/>" +
              "Enter valid <code>Username</code> and valid <code>Password</code>.<br/>" +
              "Click <strong>Login</strong>.",
            col2:
              "<strong>1. Browser Check:</strong> User is redirected to the Dashboard/Landing page.<br/>" +
              "<strong>2. Network Check:</strong> Look for <code>POST /login</code>. Status must be <code>200 OK</code>.<br/>" +
              "<strong>3. Asset Check:</strong> Inspect <strong>Cookies/Storage</strong>. Confirm a <code>JSESSIONID</code> or <code>JWT Token</code> was created.",
          },
          {
            col1:
              "<strong>Scenario 2: Case Sensitivity Check</strong><br/>" +
              "<strong>Step A:</strong> Enter username in mixed case (e.g., <code>jOhnDoE</code>).<br/>" +
              "<strong>Step B:</strong> Enter password in mixed case (e.g., <code>pAsS123</code>).",
            col2:
              "<strong>Step A Result:</strong> Login <strong>Success</strong>. (Usernames should identify the human regardless of shift key).<br/>" +
              "<strong>Step B Result:</strong> Login <strong>Failure</strong>. (Passwords are cryptographic keys; 'A' is not 'a').",
          },
        ]}
      />

      {/* --- Section 3: Deep Technical Insight (Q&A) --- */}
      <PrsnUttar
        heading="🕵️ Investigator's FAQ"
        id="auth-core-faq"
        qaPairs={[
          {
            question: "Why do we check the Network tab if the UI works?",
            answer:
              "Because the UI can lie. A frontend might cache a previous session and show you the dashboard even if the server rejected your login. Checking the 'Network' tab confirms the server actually said 'Yes'.",
          },
          {
            question: "What is the difference between Case Insensitivity and Weakness?",
            answer:
              "Allowing 'User1' and 'user1' to be the same person is a Usability feature (Case Insensitivity). Allowing 'Pass1' and 'pass1' to be the same key is a Security Vulnerability (Weak Encryption). We verify the system knows the difference.",
          },
        ]}
      />

      {/* --- Section 4: Philosophy Comparison --- */}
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
                <strong>Check:</strong> "Did I see the Home Page?"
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
                <strong>Check:</strong> "Did the server return a 200 OK? Is the JWT payload correct? Is the Cookie HTTPOnly?"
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

export default memo(AuthIntro);
