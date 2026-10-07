import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryATTNetwork() {
  return (
    <article className="story-module" id="story-att-network">
      <Heading
        heading="AT&T : 4ESS Toll Switching Fleet : Cascading Self-Healing Reboot Storm"
        headingLevel="h2"
        id="att-network-heading"
      />

      <CourseContent
        imageSrc="images/story/ATTNetwork.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Cascading telecommunication switch reboot storm across map"
      >
        <p>
          On January 15, 1990, AT&T's long-distance telephone network ground to a halt. Over nine hours, 
          roughly 75 million calls failed across the United States, paralyzing airline reservations, credit card 
          authorizations, and hotel dispatchers.
        </p>
        <p>
          The breakdown began in New York. A 4ESS toll switch suffered a minor hardware glitch, restarted itself 
          cleanly, and sent out routine signaling packets to let its neighboring switches know it was back online. 
          Neighboring switches received the packet and marked the New York switch as ready to take calls.
        </p>
        <p>
          A month earlier, AT&T had deployed a software patch intended to speed up switch recovery times. 
          Inside a C error-handling routine, a developer placed a <code>break</code> statement inside an 
          <code>if</code> clause instead of keeping it bound to the surrounding <code>switch</code> construct. 
          When a neighboring switch received a second recovery message while still processing the first, the misplaced 
          <code>break</code> corrupted internal memory pointers.
        </p>
        <p>
          The neighboring switch crashed. When it rebooted, it broadcast recovery packets to its own neighbors. 
          Under normal telephone traffic, those neighbors were also flooded with dual recovery packets. 
          The defect cascaded across 114 switches in a self-reinforcing reboot loop, tearing down the entire 
          continental network.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> A misplaced <code>break</code> statement in C error-recovery logic corrupted 
          switch memory pointers when two recovery messages collided under heavy transit traffic.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing error recovery routines only against isolated, single-node 
          switches rather than subjecting a networked mesh to concurrent recovery storms.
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
              <><strong>Isolated Test Rig:</strong> Sent a single recovery packet to a lab switch in a clean state; the switch parsed it, recovered, and passed.</>,
              <><strong>Traffic Vacuum:</strong> Performed functional checks on switchboards without injecting real-time line saturation or duplicate packet races.</>,
              <><strong>Local Scope Bias:</strong> Assumed that if Node A recovers reliably on its own, a network of 114 nodes will scale identically.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Asserts stability only when interconnected switches exchange live signaling contracts under operational line load.</>,
              <><strong>Cascading Storm Audit:</strong> Intentionally drops and restores multiple nodes simultaneously to evaluate self-healing feedback loops.</>,
              <><strong>The Release Demo:</strong> Demonstrates recovery stability under live signaling churn, catching memory pointer corruptions in transit.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-att-network"
        heading=" The Cascading Recovery Trap"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Q: Why are self-healing routines often more dangerous than the original bugs?",
            answer:
              "A: Because recovery routines run under high system stress. When software fails, it tries to reset, broadcast state changes, or reconnect. If the recovery logic itself triggers a failure in neighboring services, the healing process becomes an amplifier that knocks down healthy infrastructure.",
          },
          {
            question: "Q: What does this teach a POT about distributed systems and microservices?",
            answer:
              "A: Individual service unit tests are meaningless if the recovery contract isn't tested in an assembled network. A POT injects synthetic network partitions and service restarts to ensure retry logic, backoff curves, and recovery broadcasts do not trigger a cascading retry storm across the cluster.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryATTNetwork);