import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryKnightCapital() {
  return (
    <article className="story-module" id="story-knight-capital">
      <Heading
        heading="Knight Capital : SMARS Order Router : Desynchronized Deployment Wakes Dormant Code"
        headingLevel="h2"
        id="knight-capital-heading"
      />

      <CourseContent
        imageSrc="images/story/KnightCapital.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="High frequency trading order routing cluster crashing stock market prices"
      >
        <p>
          On the morning of August 1, 2012, Knight Capital was the largest market maker in US equities, 
          handling roughly 17% of all trading volume on the New York Stock Exchange. Forty-five minutes after 
          the opening bell, the firm had burned $440 million and sat on the verge of bankruptcy.
        </p>
        <p>
          The disaster was triggered by a routine software rollout. Knight was updating its Smart Market Access 
          Routing System (SMARS) to support a new NYSE Retail Liquidity Program. The developer repurposed an 
          old, dormant configuration flag that originally controlled an algorithm called "Power Peg" a test harness 
          routine from 2003 that bought shares at the offer and sold them at the bid without checking market limits.
        </p>
        <p>
          During deployment, an engineer manually copied the new codebase across eight production servers. 
          They updated seven servers and simply missed the eighth. No automated deployment pipeline was in place, 
          and nobody checked whether the cluster was running identical build hashes.
        </p>
        <p>
          At 9:30 AM, market orders poured in. When traffic routed to the eighth un-updated server, the active flag 
          did not activate the new retail liquidity code; it triggered the resurrected 2003 Power Peg routine. 
          The rogue server dumped 4 million executions across 154 stocks in 45 minutes, aggressively buying high 
          and dumping low into the market.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Manual deployment omitted one of eight production cluster nodes, allowing 
          a repurposed configuration flag to trigger dormant, unpurged 2003 execution logic.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Relying on manual server file copies and keeping obsolete, dead 
          test algorithms inside production binaries instead of asserting cluster build parity.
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
              <><strong>Single-Instance Fallacy:</strong> Verified feature flags against a single staging box, assuming all production nodes update uniformly.</>,
              <><strong>Dead Code Blindness:</strong> Checked only active requirements, ignoring hundreds of dormant, untested legacy execution paths.</>,
              <><strong>Ticket Silo:</strong> Passed the ticket because the new order router logic complied with the NYSE retail liquidity spec on paper.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Audits the running product across the full production cluster topology, verifying identical artifact hashes on all nodes.</>,
              <><strong>Dormant Flag Audit:</strong> Refuses the reuse of legacy configuration bits and mandates uncoupling or purging obsolete runtime paths.</>,
              <><strong>The Release Demo:</strong> Simulates live market routing across multi-node canary environments, catching aberrant fills before general market open.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-knight-capital"
        heading=" The Dead-Code Trigger"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Q: Why is repurposing existing configuration flags such an anti-pattern?",
            answer:
              "A: Reusing flags introduces ghost dependencies. If any server, container, or service instance lags behind in a rolling deployment, an old build interprets the flag under its historic rules. If that old flag pointed to obsolete or destructive test code, you accidentally wake up retired bugs.",
          },
          {
            question: "Q: How does a POT protect against cluster deployment drift?",
            answer:
              "A: A POT does not consider software 'tested' until it reaches the Settled Threshold on the live deployment layout. A POT insists on automated deployment receipts, asserts node-level build parity, and demands canary traffic audits across all active nodes rather than trusting a single test box.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryKnightCapital);