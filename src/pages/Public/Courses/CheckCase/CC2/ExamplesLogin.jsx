// src/pages/CheckCase/sections/ExamplesLogin.jsx
import HeroTable from "@hero/HeroTable";

export default function ExamplesLogin() {
  return (
    <>
      <HeroTable
        heading="Example: Web (Login) — Blank Fields"
        id="examples-login-blank"
        colorClass="lite-blue-r"
        headers={["Step No.", "Action Step", "Expected Result", "Data / Image"]}
        accessors={["step", "action", "expected", "data"]}
        rows={[
          {
            step: "1",
            action: "Leave Email and Password blank. Click Sign in.",
            expected: 'Errors in red: “Enter your email”, “Enter your password”.',
            data: "Image: login_errors.png",
          },
        ]}
      />
      <HeroTable
        heading="Example: Web (Login) — Valid Credentials"
        id="examples-login-valid"
        colorClass="lite-blue-r"
        headers={["Step No.", "Action Step", "Expected Result", "Data / Image"]}
        accessors={["step", "action", "expected", "data"]}
        rows={[
          {
            step: "1",
            action: "Type registered email & password. Click Sign in.",
            expected:
              "Page title = “Inbox”; header shows avatar; access tracker records IN timestamp.",
            data: "SQL: SELECT * FROM accessTracker WHERE userID='…'",
          },
        ]}
      />
    </>
  );
}
