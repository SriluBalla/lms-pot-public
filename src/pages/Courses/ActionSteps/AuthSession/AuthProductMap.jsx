import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function AuthProductMap() {
  const productMap = [
    {
      id: "cc-auth-login-page-load",
      name: "Auth: Login: Initial Page Load: renders core authentication elements",
    },
    {
      id: "cc-auth-login-blank-fields",
      name: "Auth: Login: Blank Fields: displays inline validation errors",
    },
    {
      id: "cc-auth-login-invalid-creds",
      name: "Auth: Login: Invalid Credentials: blocks access and logs failed attempt",
    },
    {
      id: "cc-auth-login-valid-creds",
      name: "Auth: Login: Valid Credentials: lands on Dashboard and records active session",
    },
    {
      id: "cc-auth-session-logout",
      name: "Auth: Session: Log Out: invalidates token and redirects to Sign In",
    },
  ];

  return (
    <>
      <Heading
        id="auth-product-map-heading"
        heading="Mapping the Identity Gatekeeper"
        headingLevel="h2"
      />

      <CourseContent id="auth-product-map-intro" colorClass="lite-blue-r">
        <p>
          Authentication serves as the primary security perimeter of an
          application. Rather than authoring isolated, ticket-bound scripts, the{" "}
          <strong>Product Owner in Test™</strong> maps the entire identity
          surface area as a chronological sequence of{" "}
          <strong>Check Cases</strong>.
        </p>
        <p>
          Each Check Case Name functions as an exact coordinate on the{" "}
          <strong>Product Map</strong>. Inspecting the index below reveals the
          complete functional boundary of the Login and Session module before
          reading a single execution step.
        </p>
      </CourseContent>

      <CourseContent
        id="auth-product-map-index"
        heading="Product Map Index: Authentication & Session"
        headingLevel="h3"
        colorClass="lite-blue"
      >
        <p>
          Select any Check Case coordinate below to jump directly to its
          Action Steps, Expected Results, and Data/Visual references:
        </p>
        <ul>
          {productMap.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>
                <code>{item.name}</code>
              </a>
            </li>
          ))}
        </ul>
      </CourseContent>

      <Callout type="tip">
        <strong>Reading the Map:</strong> The index progresses chronologically
        from unauthenticated page rendering to validation boundaries, invalid
        access rejection, valid authentication, and session teardown. A
        verified pass in one module establishes the execution state for the next.
      </Callout>

      <PrsnUttar
        id="prsn-auth-product-map"
        heading="Mapping the Identity Gatekeeper"
        qaPairs={[
          {
            question:
              "Why list all Check Case Names in a Product Map index at the top of the chapter?",
            answer:
              "Check Case Names follow a strict Product: Module: Scenario: Verification hierarchy. Listing them together exposes the entire functional footprint of the feature at a glance. Any missing edge case or untested boundary immediately stands out as an uncovered gap on the map.",
          },
          {
            question:
              "Why not combine blank fields, invalid credentials, and valid login into a single mega Check Case?",
            answer:
              "Each Check Case isolates one specific functional contract. Separating negative guardrails from valid session creation ensures that a failure in audit logging or error banner rendering is pinpointed immediately without blocking verification of valid login and logout flows.",
          },
        ]}
      />
    </>
  );
}

export default memo(AuthProductMap);