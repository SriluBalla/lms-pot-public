// src/pages/CheckCase/sections/ExamplesAPI.jsx
import HeroTable from "@hero/HeroTable";

export default function ExamplesAPI() {
  return (
    <HeroTable
      heading="Example: API — Auth"
      id="examples-api-auth"
      colorClass="lite-blue-r"
      headers={["Step No.", "Action Step", "Expected Result", "Data / Image"]}
      accessors={["step", "action", "expected", "data"]}
      rows={[
        {
          step: "1",
          action:
            'POST /v1/login with body {"email":"user@x","password":"P@ss1"}',
          expected: "HTTP 200; JSON includes non-empty token.",
          data: "Postman screenshot; JSON schema link",
        },
        {
          step: "2",
          action: "Repeat with wrong password.",
          expected: "HTTP 401; code=AUTH_INVALID; no token field.",
          data: "Error catalog link",
        },
      ]}
    />
  );
}
