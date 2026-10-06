import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function InspectingRealPayloads() {
  const inspectionColumns = [
    {
      title: "Client-Side DOM Form (The Guardrail)",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>Input Masking:</strong> Phone number and credit card fields restrict what can be typed.</li>
          <li><strong>Disabled Buttons:</strong> The submit button remains grayed out until client regex matches.</li>
          <li><strong>Local Validation:</strong> JavaScript alerts fire before an HTTP request ever touches the wire.</li>
          <li><strong>Easily Bypassed:</strong> Any user can open DevTools, remove the `disabled` attribute, or fire a raw fetch request.</li>
        </ul>
      ),
    },
    {
      title: "Raw Network Request (The Gateway Truth)",
      colorClass: "green-c",
      content: (
        <ul>
          <li><strong>Direct Payload Delivery:</strong> cURL, Postman, or script directly sending serialized JSON.</li>
          <li><strong>Server-Side Bounds:</strong> The API must independently sanitize, reject, and validate the body.</li>
          <li><strong>Unscrubbed Fields:</strong> Testing with raw nulls, 10,000-character strings, or injected parameters.</li>
          <li><strong>True Status Return:</strong> Proves whether backend error handling works without frontend masking.</li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <CourseContent
        heading="Inspecting Real Payloads: Bypassing the UI with cURL"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="inspecting-real-payloads"
        imageSrc="images/why/automation.png"
        imagePosition="right"
        imageAlt="Inspecting raw API network requests and bypassing UI validation"
      >
        <p>
          Testing exclusively through the user interface means testing the developer&apos;s frontend guardrails rather than the backend&apos;s actual resilience. If a frontend input restricts text to 20 characters, you haven&apos;t verified that the API rejects 21 characters—you have only verified that the browser input field has a `maxlength` attribute.
        </p>
        <p>
          The network layer is the true contract boundary of modern applications. Every button click, form submission, and tab change boils down to an HTTP transaction: a method, an endpoint, a bundle of headers, and a payload body.
        </p>
        <p>
          A Product Owner in Test learns to take the network call out of the browser and into the terminal using tools like cURL. By replaying requests outside the browser, you inspect raw JSON payloads, manipulate parameter types, test boundary values, and verify how the backend actually behaves when untrusted data hits the gate.
        </p>
      </CourseContent>

      <Columns columns={inspectionColumns} />

      <Callout variant="tip">
        <strong>The cURL Habit:</strong> Whenever an action fails or behaves oddly on screen, right-click the request in your browser&apos;s DevTools Network tab, select <em>Copy as cURL</em>, and paste it into your terminal. Run it directly. If the terminal returns a clean JSON error while the browser showed nothing, the UI is hiding technical truth from you.
      </Callout>

      <PrsnUttar
        heading="Real Talk: Bypassing the UI"
        id="prsn-inspecting-payloads"
        qaPairs={[
          {
            question: "Why should I test an API with cURL if our end users only use the web browser?",
            answer:
              "Because malicious actors, mobile app versions, and third-party integrations do not use your web browser. If your API relies on the browser to validate phone numbers or block negative order quantities, your backend is completely undefended against direct HTTP requests.",
          },
          {
            question: "What is the fastest way to spot payload tampering issues?",
            answer:
              "Copy the network request as cURL, then delete non-required fields or change data types (e.g., send null for an ID, pass a string where an integer is expected, or alter a user_id parameter). If the server responds with a 500 error instead of a clean 400/422 validation response, you found an unhandled edge case.",
          },
        ]}
      />
    </>
  );
}

export default memo(InspectingRealPayloads);