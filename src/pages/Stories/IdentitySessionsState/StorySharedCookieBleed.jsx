import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StorySharedCookieBleed() {
  return (
    <article className="story-module" id="story-shared-cookie-bleed">
      <Heading
        heading="Apex Wealth: Client Portal: Permissive Cookie Scope Leaks Staging Session to Production"
        headingLevel="h2"
        id="shared-cookie-heading"
      />

      <CourseContent
        imageSrc="images/story/SharedCookie.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Browser cookie stamped with parent domain scope sharing authentication token across staging and production origins"
      >
        <p>
          A financial wealth platform implemented a modernized single sign-on (SSO) gateway. 
          The infrastructure specification was straightforward: <em>&quot;Ensure persistent authentication sessions 
          across all company portals and internal subdomains without forcing repeated logins.&quot;</em>
        </p>
        <p>
          Automated integration tests validated the authentication flow across isolated staging environments. 
          The suite confirmed that logging into <code>auth.staging.apexwealth.com</code> issued a cryptographically 
          signed session cookie, routed the user to <code>dashboard.staging.apexwealth.com</code>, and successfully 
          retrieved mock financial portfolios. The ticket was signed off and deployed.
        </p>
        <p>
          During a routine pre-release verification, a tester had both environments open in the same browser profile.
        </p>
        <p>
          The tester authenticated into a staging QA account with user ID <code>4102</code> to verify an account 
          statement redesign. In an adjacent tab of the same browser profile, the tester opened 
          <code>app.apexwealth.com</code> to compare the baseline layout. Because the SSO gateway stamped session 
          cookies with a permissive wildcard parent domain—<code>Domain=.apexwealth.com</code>—the browser sent 
          the staging session cookie along with the request to the live production server.
        </p>
        <p>
          The production backend parsed the valid cryptographic signature, trusted the token, and mapped user ID 
          <code>4102</code> to its live database. In production, that numeric identifier belonged to an active, 
          high-net-worth VIP client. The tester was suddenly staring at a real stranger&apos;s live investment holdings, 
          wire transfer limits, and tax identification numbers with complete administrative write privileges.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Authentication cookies configured with wildcard parent domain scopes (<code>.apexwealth.com</code>) 
          permitted lower-environment session tokens to bridge into production hostnames.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing environments in isolated browser contexts instead of evaluating 
          session hygiene and cross-environment cookie isolation within shared browser profiles.
        </p>
      </Callout>

      <Columns
        heading="The Forensic Divergence"
        headingLevel="h3"
        columns={[
          {
            title: "QA Checking",
            colorClass: "red-c",
            itemsAs: "ul",
            items: [
              <><strong>Subdomain Isolation Assumption:</strong> Assumed staging and production were separated because their fully qualified domain names differed.</>,
              <><strong>Clean-Profile Execution:</strong> Ran automation scripts in ephemeral, isolated headless containers that never handled cross-environment requests.</>,
              <><strong>Boundary Passivity:</strong> Verified that the SSO cookie held a valid HMAC signature without auditing its Domain and SameSite attributes.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates identity infrastructure when running alongside live hostnames and shared client storage profiles.</>,
              <><strong>Origin Scope Auditing:</strong> Inspects cookie flags, asserting that sandbox and staging credentials are restricted to explicit host-only attributes.</>,
              <><strong>The Release Demo:</strong> Demonstrates concurrent navigation across staging and production hostnames, proving that tokens cannot cross boundaries.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-shared-cookie-bleed"
        heading="The Cross-Subdomain Session Breach"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why does setting Domain=.domain.com create a security vulnerability across environments?",
            answer:
              "When a cookie specifies a leading wildcard parent domain, the browser transmits that cookie to every single subdomain under that root, including staging, QA, and production. If lower environments share that root, a test or compromised token from a sandbox server is automatically delivered to production endpoints, bypassing environment isolation.",
          },
          {
            question: "How should modern web architectures isolate cookies across staging and production?",
            answer:
              "Staging and production environments should operate on completely distinct root domains, such as apexwealth.com and apexwealth-staging.net. If subdomains must be used, identity services should omit the Domain attribute entirely to produce Host-Only cookies, ensuring only the exact issuing host can read the cookie.",
          },
          {
            question: "How does the POT approach detect cookie scoping flaws before release?",
            answer:
              "Rather than trusting that a login succeeded in an isolated test runner, a POT inspects the exact network response headers. By querying the Set-Cookie payload, analyzing Domain and Path directives, and testing concurrent navigation across sister environments, the POT exposes cross-environment contamination early.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StorySharedCookieBleed);