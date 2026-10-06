import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryCollidingRouteGuards() {
  return (
    <article className="story-module" id="story-colliding-route-guards">
      <Heading
        heading="Beacon Home-Loans: Borrower Portal: Route Guards: Infinite Redirect Loop"
        headingLevel="h2"
        id="colliding-route-heading"
      />

      <CourseContent
        imageSrc="images/story/RedirectLoop.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Single Page Application routing engine bouncing between conflicting middleware checks in an infinite loop"
      >
        <p>
          A mortgage servicing platform rolled out a compliance feature alongside a collections portal enhancement. 
          Two independent product teams owned the specifications: <em>&quot;Accounts with credentials older than 90 days 
          must be forced to /reset-password upon login,&quot;</em> and <em>&quot;Borrowers with delinquent accounts must bypass 
          the dashboard and land directly on /payment-warning.&quot;</em>
        </p>
        <p>
          Both tickets were tested independently in separate sprints. Team A verified that users with expired credentials 
          were routed to the password reset form. Team B verified that delinquent borrowers were directed to the payment warning 
          screen. Both suites passed with 100% test coverage, and the changes merged into the main deployment branch.
        </p>
        <p>
          In production, borrowers with dormant, overdue accounts hit a complete deadlock.
        </p>
        <p>
          When a delinquent borrower with a 90-day-old password logged in, the application router encountered both conditions 
          simultaneously. The authentication guard evaluated the session, saw the expired password flag, and initiated an HTTP 302 
          redirect to <code>/reset-password</code>.
        </p>
        <p>
          Before the password view could mount, the global account status guard intercepted the route, detected the delinquency flag, 
          and forced a redirect to <code>/payment-warning</code>. The payment guard then examined the incoming request, recognized 
          that the user&apos;s password was unverified, and threw the user right back to <code>/reset-password</code>. 
          The browser spun out in an infinite redirect cascade until it crashed with an <code>ERR_TOO_MANY_REDIRECTS</code> screen.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Decentralized, un-orchestrated client route guards and server middleware intercepting navigation 
          without a unified priority hierarchy or state-machine resolution.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing individual user states in chronological isolation instead of probing multi-state 
          condition intersections where compliance, billing, and authentication policies overlap.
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
              <><strong>Siloed Verification:</strong> Tested the expired password flow using an active account, and tested delinquency using a fresh password.</>,
              <><strong>Linear Route Assertions:</strong> Asserted URL redirects on individual isolated steps without evaluating compound middleware hooks.</>,
              <><strong>Sprint Boundary Blindness:</strong> Validated each ticket independently across separate sprints without integration stress testing.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Tests the runtime when all organizational route guards, security policies, and feature flags converge.</>,
              <><strong>Compound State Matrix:</strong> Probes boundary intersections: delinquent status + expired credentials + unverified MFA.</>,
              <><strong>The Release Demo:</strong> Demonstrates multi-conditional user accounts navigating through entry gates live, validating priority routing.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-colliding-route-guards"
        heading="The Middleware Deadlock"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why do automated acceptance tests frequently miss redirect loops caused by route guards?",
            answer:
              "Automated checks are written to validate one Jira ticket at a time using pristine, newly seeded test accounts. These fixtures satisfy single conditions rather than the messy, multi-flag realities of production databases where accounts can be simultaneously expired, delinquent, and unverified.",
          },
          {
            question: "How should applications architect route guards to prevent conflicting redirects?",
            answer:
              "Routing logic requires a centralized, finite state machine or prioritized pipeline rather than autonomous, competing route interceptors. Essential security checks (credential resets) must take absolute precedence over business logic warnings (delinquency banners), ensuring a deterministic navigation path.",
          },
          {
            question: "How does the POT approach uncover route guard deadlocks before deployment?",
            answer:
              "A POT designs test scenarios around complex persona states rather than single-ticket acceptance criteria. By querying the database and seeding accounts with overlapping flags, the POT forces the routing pipeline to resolve conflicting rules before real customers encounter broken flows.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryCollidingRouteGuards);