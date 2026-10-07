import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryCollidingState() {
  return (
    <article className="story-module" id="story-colliding-state">
      <Heading
        heading="NovaBank : Customer Dashboard : 90-Day Password Reset Collides with Delinquent Guard"
        headingLevel="h2"
        id="colliding-state-heading"
      />

      <CourseContent
        imageSrc="images/story/CollidingState.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="User trapped in infinite browser redirect between password reset and past-due warning"
      >
        <p>
          Two different teams built two security features for an online banking portal during the same quarter. 
          Team Alpha built the mandatory 90-day password rotation: if a user's password is older than 90 days, 
          an authentication middleware intercepts every navigation request and redirects the user to <code>/reset-password</code>.
        </p>
        <p>
          Team Beta built a delinquency notice workflow: if an account has a past-due balance, a routing guard 
          intercepts navigation and forces the user to <code>/account-warning</code> to acknowledge the debt before 
          accessing their accounts.
        </p>
        <p>
          Both features were developed in isolated sprint tracks. Both QA testers checked their tickets thoroughly. 
          Team Alpha verified that expired passwords routed to the reset screen. Team Beta verified that delinquent 
          accounts routed to the warning screen. All tickets were signed off and released to production.
        </p>
        <p>
          On day one, a customer with both an expired password and a past-due payment logged in. 
          The password guard intercepted the request and redirected to <code>/reset-password</code>. 
          The delinquency guard intercepted the reset route and bounced the user to <code>/account-warning</code>. 
          The password guard then intercepted the warning page and bounced them back. The browser flashed violently, 
          threw a <code>ERR_TOO_MANY_REDIRECTS</code> exception, and completely locked the customer out.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Two independent routing guards lacked hierarchical priority, redirecting 
          against each other's target landing routes in an infinite browser loop.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing navigation guards inside team silos instead of exploring 
          multi-state user accounts where several compliance flags overlap.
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
              <><strong>Siloed Verification:</strong> Team A tested on a clean user with an expired password; Team B tested on a clean user with a past-due balance.</>,
              <><strong>Ticket Boundary:</strong> Neither team tested accounts with combined states because the Jira tickets didn't explicitly mandate it.</>,
              <><strong>Component Isolation:</strong> Verified redirect hooks in unit isolation without auditing assembled global router middleware precedence.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Explores the product only when all team modules and middleware guards are assembled in the runtime environment.</>,
              <><strong>Combinatorial State Audit:</strong> Seeds multi-variant user states (expired password + past-due + 2FA required) to stress routing precedence.</>,
              <><strong>The Release Demo:</strong> Demonstrates real customer login journeys across colliding account states, exposing infinite redirects immediately.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-colliding-state"
        heading=" The Middleware Deadlock"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Q: Why do modern web apps suffer from redirect loops so frequently?",
            answer:
              "A: In modern micro-frontend and multi-team apps, different teams own different route guards (auth, consent, billing, profiling). When guards redirect without checking if the target URL is also protected by another guard, they bounce the user back and forth until the browser halts with an error.",
          },
          {
            question: "Q: How does a POT seed test data to catch colliding states?",
            answer:
              "A: A POT never tests solely with pristine, single-attribute accounts. At the Settled Threshold, the POT uses direct database scripts to assemble 'dirty accounts': accounts with expired credentials, unverified emails, and delinquent balances simultaneously, ensuring router priorities resolve cleanly.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryCollidingState);