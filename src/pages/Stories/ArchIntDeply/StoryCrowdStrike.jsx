import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryCrowdStrike() {
  return (
    <article className="story-module" id="story-crowdstrike">
      <Heading
        heading="CrowdStrike: Falcon Sensor: Out-of-Bounds Memory Read in Dynamic Channel File"
        headingLevel="h2"
        id="crowdstrike-heading"
      />

      <CourseContent
        imageSrc="images/story/CrowdstrikeBSOD.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Global blue screen of death outages across airline and hospital terminals"
      >
        <p>
          On July 19, 2024, an estimated 8.5 million Windows computers crashed simultaneously into recurring Blue Screens 
          of Death (BSOD). Airlines grounded thousands of flights, 911 dispatch lines went dark, and hospital surgery schedules 
          were paralyzed across the globe.
        </p>
        <p>
          The root was not a sophisticated cyberattack, nor was it an unverified executable binary. CrowdStrike’s core kernel 
          driver, <code>csagent.sys</code>, had undergone strict QA regression testing, digital signature verification, and 
          Microsoft WHQL certification.
        </p>
        <p>
          To maintain real-time threat response without deploying heavy binary patches, CrowdStrike used dynamic configuration 
          payloads called "Channel Files." Because these files were classified internally as "configuration data" rather than 
          executable code, they bypassed the multi-ring staged deployment pipeline used for software releases.
        </p>
        <p>
          When Channel File 291 was pushed to production, it contained an unexpected data structure: the sensor expected 
          20 input parameters, but the newly generated channel file provided only 21. When the kernel-level driver attempted 
          to parse slot 21, it executed an out-of-bounds pointer read to an unmapped memory address (<code>0x9c</code>). 
          In user-space software, an invalid read crashes a single tab or browser app; inside Ring 0 (the OS kernel), it brings down 
          the entire operating system immediately.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> An out-of-bounds pointer read in a Ring 0 kernel driver triggered by an unvalidated 
          dynamic configuration payload containing 21 input values where only 20 were supported.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Treating dynamic configuration files as benign "content updates" rather 
          than executable inputs capable of inducing fatal memory faults in downstream kernel drivers.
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
              <><strong>The Data Fallacy:</strong> Verified the C++ kernel driver binary thoroughly, but treated dynamic configs as passive data.</>,
              <><strong>Pipeline Exemption:</strong> Automated validation checks validated syntax format, but skipped memory bounds validation against live running drivers.</>,
              <><strong>All-at-Once Deploy:</strong> Allowed global configuration pushes without staggered canary rings or soak observation.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Testing evaluates running software when configuration payloads are actively mounted into the host driver.</>,
              <><strong>Negative Schema Stress:</strong> Intentionally pushes malformed, truncated, and out-of-bounds config payloads to verify graceful fallback.</>,
              <><strong>The Release Demo:</strong> Demonstrates real client boot cycles with newly generated channel files prior to regional deployment.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-crowdstrike"
        heading=" The Dynamic Configuration Blind Spot"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Q: Why are configuration updates often more dangerous than standard software releases?",
            answer:
              "A: Organizations routinely subject compiled code to code reviews, unit checks, staging environments, and staged rollouts. Configuration files, feature flags, and rule sets are often pushed straight past these defenses under the false belief that 'it is just data.' When software acts on that data without strict schema defense, bad data triggers code disasters.",
          },
          {
            question: "Q: What does Testing 360° mandate for systems with dynamic rule engines?",
            answer:
              "A: A POT does not separate code from config. If an application alters its runtime behavior or memory operations based on remote JSON, database rows, or binary channel files, those payload variants must be tested against the live consumer at the Settled Threshold before they touch production.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryCrowdStrike);