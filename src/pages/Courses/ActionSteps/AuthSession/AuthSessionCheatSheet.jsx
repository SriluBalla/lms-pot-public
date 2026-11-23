import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function AuthSessionCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-auth-session"
        label="🖨 Print Chapter Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-auth-session">
        <Heading
          id="auth-session-cheatsheet-heading"
          heading="Authentication & Session Contracts: Executive Reference"
          headingLevel="h2"
        />

        <Callout type="tip" id="auth-cheatsheet-summary">
          <strong>Practitioner Reference:</strong> Summary of Check Case
          coordinates, Type-First Action Steps, and 360° verification anchors
          for authentication and session lifecycles.
        </Callout>

        <Table
          id="auth-cheatsheet-matrix"
          heading="Authentication Check Case Blueprint Matrix"
          headingLevel="h3"
          colorClass="lite-blue-r"
          headers={[
            "Check Case Coordinate",
            "Primary Action Trigger",
            "360° Verification Anchor (UI / API / DB)",
          ]}
          accessors={["coordinate", "trigger", "anchor"]}
          rows={[
            {
              coordinate:
                "Auth: Login: Initial Page Load: renders core authentication elements",
              trigger: "Navigate to [Master_Data:Auth_Login_URL] in incognito",
              anchor:
                "UI: Sign In title & enabled controls | API: 200 OK | Storage: Zero active tokens",
            },
            {
              coordinate:
                "Auth: Login: Blank Fields: displays inline validation errors",
              trigger: "Click button Sign In with empty Email and Password",
              anchor:
                "UI: Verbatim red inline errors | API: Zero POST /login requests dispatched",
            },
            {
              coordinate:
                "Auth: Login: Invalid Credentials: blocks access and logs failed attempt",
              trigger:
                "Type active email + wrong password, click button Sign In",
              anchor:
                "UI: Generic rejection alert | API: 401 Unauthorized | DB: auth_audit_log = LOGIN_FAILED",
            },
            {
              coordinate:
                "Auth: Login: Valid Credentials: lands on Dashboard and records active session",
              trigger:
                "Type [Master_Data] credentials, click button Sign In",
              anchor:
                "UI: /dashboard title & profile badge | API: 200 OK + token | DB: user_sessions = ACTIVE",
            },
            {
              coordinate:
                "Auth: Session: Log Out: invalidates token and redirects to Sign In",
              trigger: "Click menu User Profile > link Sign Out, then Back",
              anchor:
                "UI: Redirect to /login & Back blocked | API: 204 No Content | DB: session_status = REVOKED",
            },
          ]}
        />

        <PrsnUttar
          id="prsn-auth-cheatsheet"
          heading="Authentication & Session Contracts: Executive Reference"
          qaPairs={[
            {
              question:
                "How does the Order of Execution reduce setup overhead across these five Check Cases?",
              answer:
                "Each Check Case builds naturally on the state left by the previous one: Page Load establishes the clean entry route, Blank Fields and Invalid Credentials verify error handling and reset state, Valid Credentials creates the active session, and Log Out tears down that exact session.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(AuthSessionCheatSheet);