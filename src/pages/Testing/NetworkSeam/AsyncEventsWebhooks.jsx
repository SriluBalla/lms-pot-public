import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function AsyncEventsWebhooks() {
  const asyncColumns = [
    {
      title: "Synchronous UI Action (Immediate)",
      colorClass: "blue",
      content: (
        <>
          <p><strong>The Handshake:</strong> Browser dispatches an HTTP request, server executes local logic, and returns a response in 150ms.</p>
          <p><strong>What You Confirm:</strong> HTTP status, immediate validation messages, and immediate screen transitions.</p>
        </>
      ),
    },
    {
      title: "Asynchronous Seam (Decoupled)",
      colorClass: "green-c",
      content: (
        <>
          <p><strong>The Pipeline:</strong> A background message queue (RabbitMQ, Kafka, SQS) picks up a job to dispatch an email or webhook.</p>
          <p><strong>What You Confirm:</strong> Did the webhook deliver? Did the message retry on timeout? Was the signature header verified?</p>
        </>
      ),
    },
  ];

  return (
    <>
      <CourseContent
        heading="Asynchronous Events & Webhooks: Beyond the Immediate Response"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="async-events-webhooks"
        imageSrc="images/why/chimera.png"
        imagePosition="right"
        imageAlt="Asynchronous event pipelines, webhooks, and background queues"
      >
        <p>
          Many critical features do not finish their work inside the single HTTP request triggered by your mouse click. Modern applications offload heavy operations to background queues, third-party payment processors, and event-driven webhooks.
        </p>
        <p>
          When a user resets their password, invites a teammate, or buys a subscription, the web server quickly replies with `202 Accepted` or `200 OK` and hands the real job off to an asynchronous worker.
        </p>
        <p>
          If your testing stops when the browser finishes its loading spinner, you have missed half the transaction. A 360° audit follows the event into the queue, inspecting delivery logs, webhook responses, payload retries, and side effects like transactional email generation.
        </p>
      </CourseContent>

      <Columns columns={asyncColumns} />

      <Callout variant="warning">
        <strong>The Webhook Blind Spot:</strong> Never assume a background event fired just because the main API call succeeded. Third-party integrations fail on firewall drops, expired HMAC keys, and serialization mismatches that never surface on the user&apos;s screen.
      </Callout>

      <PrsnUttar
        heading="Real Talk: Auditing Asynchronous Flows"
        id="prsn-async-webhooks"
        qaPairs={[
          {
            question: "How can I verify transactional emails and webhooks in staging environments?",
            answer:
              "Use virtual SMTP sandboxes (such as Mailtrap or MailHog) to inspect email bodies, headers, and password reset tokens without spamming real inboxes. For webhooks, inspect mock webhook logs (using Webhook.site or internal debug proxies) to verify delivery codes and retry counters.",
          },
          {
            question: "What happens if a background worker fails silently?",
            answer:
              "The customer sees a successful order or invite screen, but nothing happens downstream. The fulfillment team never gets the order, or the newly invited user never receives their setup link. These are silent workflow killers that only full-stack exploration catches.",
          },
        ]}
      />
    </>
  );
}

export default memo(AsyncEventsWebhooks);