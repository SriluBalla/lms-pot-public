import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryStagingLeak() {
  return (
    <article className="story-module" id="story-staging-leak">
      <Heading
        heading="Apex Billing : Subscription Engine : Staging Service Connected to Live Database"
        headingLevel="h2"
        id="staging-leak-heading"
      />

      <CourseContent
        imageSrc="images/story/StagingLeak.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Staging test account updating real customer subscription in live production database"
      >
        <p>
          The sprint deadline was 5:00 PM. The team had to deliver a new billing feature: allowing customers 
          to downgrade from Enterprise to Starter tiers with automated seat reallocations. 
          The ticket was assigned, developed, and deployed to <code>staging.app.com</code>.
        </p>
        <p>
          A tester started checking off the acceptance criteria. They logged in with a staging user account, 
          clicked "Downgrade Plan," verified that the UI showed the "Downgraded to Starter" badge, and confirmed 
          that the seat allocation inputs were locked down. The test looked like a clean pass.
        </p>
        <p>
          Curious about the billing period timestamps, the tester opened their database client to check the raw rows. 
          The staging database had no new record. Shifting over to the read replica of the production database, 
          they saw the live account of an active, paying corporate client modified, downgraded, and stripped 
          of its enterprise licenses in real time.
        </p>
        <p>
          During a recent infrastructure cleanup, the Staging container inherited an unmasked environment variable 
          pointing to the production database cluster for shared billing lookups. When the tester raised the issue, 
          the project manager replied: <em>"We don't have time to fix infrastructure right now; we have sprint commitments. 
          Just don't downgrade any other accounts today."</em>
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Environment variable inheritance drift in Staging containers pointed billing 
          services directly to the production database cluster.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Treating lower environments as black boxes and prioritizing sprint ticket 
          velocity over environmental data boundaries and network isolation.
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
              <><strong>UI Confirmation Trap:</strong> Saw the UI say "Plan Updated," marked the Jira ticket as Verified, and closed the sprint task.</>,
              <><strong>Blind Black-Box:</strong> Assumed staging web frontends automatically and exclusively speak to staging databases.</>,
              <><strong>Management Surrender:</strong> Accepted the PM's pushback that environment wiring is "out of scope for testing."</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Verifies the 360° stack (UI, Network, DB Host, and Persistence) before running product checks.</>,
              <><strong>Data Sanctity Audit:</strong> Probes database host connection strings, connection pools, and network routes as primary test deliverables.</>,
              <><strong>The Release Demo:</strong> Demonstrates persistent row mutation directly on the target test database, halting releases on cross-environment contamination.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-staging-leak"
        heading=" The Environment Illusion"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Q: Why is verifying the database host part of testing if it is managed by DevOps?",
            answer:
              "A: A feature does not exist in isolation from its infrastructure. If a green checkmark on screen modifies a production record behind the scenes, the test did not pass; it contaminated the business. Testing 360° means checking where data lands across UI, API, and the physical database instance.",
          },
          {
            question: "Q: How should a POT respond when management says 'We don't have time to fix infrastructure'?",
            answer:
              "A: A POT does not compromise on system integrity. Pointing Staging to Production is not a minor configuration defect it is an ongoing data breach and an existential business threat. The POT halts the release, presents the live production database logs, and demonstrates that velocity without data boundaries is negligence.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryStagingLeak);