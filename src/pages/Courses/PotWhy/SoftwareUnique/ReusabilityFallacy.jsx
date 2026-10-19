import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function ReusabilityFallacy() {
  return (
    <>
      <Heading
        heading="The Reusability Fallacy"
        headingLevel="h2"
      />
      <CourseContent
        heading="Proven Parts, Unproven Systems"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="reusability-fallacy"
        imageSrc="images/lms/pot-why/softwareUnique/Screw.png"
        imagePosition="right"
        imageAlt="Static mechanical bolt versus dynamic software component mutating across runtimes"
      >
        <p>
          Industrial management relies on interchangeable parts. In 1801, Eli Whitney popularized interchangeable musket locks; in the 1910s, Ford perfected the standardized 10mm steel bolt.
        </p>
        <p>
          A 10mm bolt behaves identically whether tightened into a truck frame, an industrial generator, or a suspension arm. The bolt remains indifferent to the machine around it because steel obeys static, predictable laws of metallurgy and friction. The fastener holds its shape, bears its load, and stays inert.
        </p>
        <p>
          Software theorists attempted to mirror this mechanical predictability by promoting &quot;reusable components,&quot; &quot;shared microservices,&quot; and &quot;open-source packages&quot; like modular Lego blocks. Code does not obey physical invariance. Dropping a battle-tested component into a new application produces an unproven, living experiment rather than a predictable assembly.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Dynamic Mutation of Software Code"
        headingLevel="h3"
        id="dynamic-mutation"
      >
        <p>
          Unlike an inert steel fastener, an imported software library or UI component mutates behavior based on the ecosystem wrapping it:
        </p>
        <ul>
          <li>
            <strong>Execution Environment:</strong> The exact same date-picker widget behaves differently across Chromium, WebKit, and mobile viewports, shifting its layout or misinterpreting local system timezone boundaries.
          </li>
          <li>
            <strong>Network &amp; Asynchrony:</strong> A component that passed unit tests in an isolated local sandbox suddenly faces 300ms network latency, dropped packets, and out-of-order asynchronous responses in a live browser.
          </li>
          <li>
            <strong>Shared State &amp; Storage:</strong> Placing an authentication component or payment modal inside an existing application exposes it to shared state stores, local storage remnants, and database locking deadlocks never encountered in isolation.
          </li>
        </ul>
        <p>
          Reusing proven code gives proven logic in isolation; it provides zero guarantees about the integrated product.
        </p>
      </CourseContent>

      <Table
        heading="Component Forensic Scenarios: The Naive Check vs. Integrated Reality"
        colorClass="lite-blue"
        headers={[
          "Component in the Wild",
          "The Isolated Unit Check (Pass)",
          "The Integrated Runtime Reality (Breakdown)",
          "Systemic Consequence",
        ]}
        accessors={["component", "check", "reality", "consequence"]}
        rows={[
          {
            component: "Date Picker & Localization",
            check:
              "Types '06/05/2026' into input field, asserts field displays '06/05/2026'. Status: PASS.",
            reality:
              "An end-user in London selects June 5. The component emits ISO strings without UTC normalization. An East Coast server interprets it, applies midnight timezone offset, and books the slot for June 4 at 11:00 PM.",
            consequence:
              "The acceptance criteria passed and locator assertions stayed green, but the customer arrived on the wrong day.",
          },
          {
            component: "Auto-Saving Debounced Field",
            check:
              "Types '123 Main St', waits 500ms, asserts green 'Draft Saved' checkmark renders. Status: PASS.",
            reality:
              "The user types '123 Main St', spots a typo, quickly types 'Apt 4B', and clicks 'Next'. Due to network latency, the slower '123 Main St' payload arrives last, overwriting the database with stale data.",
            consequence:
              "The UI displayed 'Saved', but the physical delivery dispatched to an incomplete address.",
          },
          {
            component: "Auth Modal & Split-Brain State",
            check:
              "Clicks 'Log Out', asserts URL redirects to '/login'. Status: PASS.",
            reality:
              "The modern React modal purges its local token but leaves the legacy backend session cookie intact. When User B logs in on that browser, the header shows User B, but the body displays User A's financial statements.",
            consequence:
              "The card met 100% of Acceptance Criteria while triggering a catastrophic PII data leak.",
          },
        ]}
      />

      <Callout type="warning">
        <strong>Integration Reveals, It Never Confirms:</strong> Unit tests and isolated component checks verify how code behaves in a sterile laboratory. They reveal nothing about how code reacts when connected to live database connections, asynchronous event loops, and external webhooks. Quality cannot be assumed from component pedigrees; it must be uncovered through hands-on empirical exploration.
      </Callout>

      <PrsnUttar
        heading="The Reusability Fallacy"
        id="prsn-reusability-fallacy"
        qaPairs={[
          {
            question:
              "If a component library has 100% unit test coverage, why do checkout flows still fail in staging and production?",
            answer:
              "Unit tests evaluate isolated code in a vacuum with external dependencies mocked out. Mocked dependencies cannot simulate real network lag, database transaction rollbacks, stale browser memory, or state collisions with adjacent scripts. 100% component coverage only proves the component functions when isolated from the rest of the application.",
          },
          {
            question:
              "Does software reusability have any real value, or is it entirely an illusion?",
            answer:
              "Reusability is valuable for developer productivity and visual consistency it prevents teams from rewriting basic buttons, date formats, and math helpers from scratch. The fallacy lies in assuming that reusing a component guarantees predictable system behavior. The code is reused; the runtime interaction is brand new every single time.",
          },
          {
            question:
              "Why is physical manufacturing reusability reliable compared to software reusability?",
            answer:
              "Physical parts interact through static physical forces like gravity, friction, and torque. A steel bracket maintains its dimensions regardless of what engine it supports. Software components interact through dynamic logic gates, shared RAM, network timing, and mutable data states. The operational context changes constantly, creating unpredictable combinations.",
          },
          {
            question:
              "How does a Product Owner in Test (POT) evaluate reused components?",
            answer:
              "A POT never takes a component's pedigree for granted. Instead of assuming an authentication widget or payment SDK works because another squad verified it, the POT probes behavior across the full 360° stack: observing DOM hydration, inspecting outgoing network payloads, verifying database locks, and stress-testing state handshakes during user navigation.",
          },
        ]}
      />
    </>
  );
}

export default memo(ReusabilityFallacy);