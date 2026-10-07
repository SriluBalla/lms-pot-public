import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryWebhookCascade() {
  return (
    <article className="story-module" id="story-webhook-cascade">
      <Heading
        heading="CloudCRM : Webhook Dispatcher : Network Timeout Flap Triggers Infinite Duplicate Storm"
        headingLevel="h2"
        id="webhook-cascade-heading"
      />

      <CourseContent
        imageSrc="images/story/WebhookCascade.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Webhook worker flooding partner gateway with duplicate requests"
      >
        <p>
          A SaaS CRM introduced outbound webhooks so enterprise partners could receive instant event notifications 
          whenever a sales deal closed. The team added an asynchronous queue worker to dispatch payloads to client-provided 
          URLs.
        </p>
        <p>
          In staging, the feature passed every check. An automated test triggered an event, an in-memory HTTP mock 
          server received the payload, verified the schema, and returned a crisp <code>200 OK</code> in 12 milliseconds. 
          The build was approved and deployed.
        </p>
        <p>
          In production, an enterprise partner’s receiver gateway experienced a brief 3-second network hiccup. 
          The dispatcher timed out after 2 seconds, logged a network error, and dropped the event right back onto 
          the retry queue.
        </p>
        <p>
          The dispatcher had no idempotency keys, no exponential backoff, and no circuit-breaker threshold. 
          Because the partner gateway remained slow to respond, the queue worker retried continuously at full throttle. 
          Within ten minutes, the single closed deal generated 42,000 duplicate HTTP POST requests, flooding 
          the partner's gateway until their automated security firewall blacklisted the CRM’s entire IP range.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Asynchronous message dispatchers omitted idempotency keys, exponential backoff, 
          and maximum retry caps, turning transit network timeouts into infinite duplicate storms.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Relying on clean, zero-latency local HTTP mocks instead of testing 
          asynchronous queue consumers against transit timeouts, dropped sockets, and slow responses.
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
              <><strong>Happy-Path Mocking:</strong> Tested against local test mocks that always return 200 OK instantly.</>,
              <><strong>Payload-Only Verification:</strong> Confirmed the JSON payload contained the right fields, ignoring retry mechanics and headers.</>,
              <><strong>Transient Blindness:</strong> Never simulated dropped packets, 504 gateway timeouts, or slow downstream consumers.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates the message worker and queue broker under real-world transport conditions.</>,
              <><strong>Failure Seam Stress:</strong> Injects proxy delays, socket drops, and 500 errors to verify idempotency keys and exponential backoff curves.</>,
              <><strong>The Release Demo:</strong> Demonstrates graceful dead-letter queuing and partner rate-limiting when external endpoints hang.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-webhook-cascade"
        heading=" The Idempotency Imperative"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Q: Why do automated checks miss asynchronous queue bugs so consistently?",
            answer:
              "A: Automated integration suites run in sterile environments with mock servers that reply instantly. In production, networks flap, packets drop, and servers take 5 seconds to reply. Without chaos testing, automated checks only verify that your software works when the entire internet behaves perfectly.",
          },
          {
            question: "Q: What is the fundamental POT requirement for any outbound integration?",
            answer:
              "A: Every outbound request must be idempotent. If network transport fails, the system must include an Idempotency-Key header, enforce exponential backoff with jitter, and route unrecoverable messages to a Dead-Letter Queue (DLQ) after a fixed number of attempts.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryWebhookCascade);