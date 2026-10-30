import { memo } from "react";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";

function IssueName() {
  const qaPairs = [
    {
      question: "Why should the issue name start with the product name?",
      answer:
        "Starting with the product name establishes immediate context. It tells everyone — testers, developers, support staff, or new team members — exactly which application or product the issue concerns.",
    },
    {
      question:
        "Isn’t that redundant if the team already knows the product?",
      answer:
        "It may feel redundant, but products usually outlive teams and projects. People come and go, but the product continues to need support. By including the product name, the issue log stays consistent over time. If redundancy is a concern, an abbreviated name is fine — but never omit it entirely.",
    },
    {
      question:
        "How does starting with the product name help in the long run?",
      answer:
        "It provides a stable reference point and documents the product’s evolution. Even when issues are exported to Word, Excel, or other formats, the product name preserves context and clarity.",
    },
    {
      question: "Does it really make searching easier?",
      answer:
        "Yes. Including the product name allows faster filtering and searching in large issue trackers, especially when multiple products are supported. It saves time when retrieving past issues.",
    },
    {
      question: "How does this practice support future teams?",
      answer:
        "It future-proofs issue logs. New teams or support staff can immediately see which product each issue applies to, reducing confusion and preserving clarity throughout the product’s lifecycle.",
    },
    {
      question:
        "Why should separators like colons or slashes be standardized across all issue titles?",
      answer:
        "Standardized delimiters allow search filters and automated scrapers to parse product hierarchy cleanly. When every ticket follows 'Product: Module: Scenario: Correction', team members can scan fifty backlog cards in seconds without reading full prose sentences.",
    },
    {
      question:
        "How should an issue name be structured when a failure spans multiple microservices?",
      answer:
        "Anchor the title to the primary user-facing entry point and append the failing backend service in parentheses (e.g., 'Checkout: Payment Gateway (AuthService): 504 Gateway Timeout on Submit'). This gives both frontend and platform engineers immediate routing context.",
    },
    {
      question:
        "What is the danger of writing an issue title as a full narrative sentence?",
      answer:
        "Full sentences bury the product location and the exact broken function in conversational fluff. On compact Kanban boards and sprint backlogs, long sentences get truncated, forcing readers to open every card individually just to see where the failure occurred.",
    },
    {
      question:
        "Is it acceptable to rename an issue title after triage or during investigation?",
      answer:
        "Yes. If initial testing identified a superficial symptom but deeper network or database inspection uncovers the true architectural failure, updating the title to reflect the specific subsystem makes the ticket far more valuable for long-term searchability.",
    },
  ];

  return (
    <>
      {/* Module Title */}
      <Heading
        heading="Name, Title, Summary"
        headingLevel="h2"
        id="name-title-head"
        data-testid="name-title-head"
      />

      {/* Intro Narrative */}
      <CourseContent
        id="name-title-summary"
        data-testid="name-title-summary"
        colorClass="lite-blue"
      >
        <section aria-labelledby="name-title-head">
          <p>
            A name gives identity — whether to a person, place, or thing. For an
            issue, it’s the unique identifier that sets the stage for the entire
            report. A well-chosen name acts as the headline, clearly signaling
            the nature of the problem and making the report an accessible,
            reliable reference for the whole team.
          </p>
        </section>
      </CourseContent>

      {/* Examples of Poor Issue Names */}
      <CourseContent
        imageSrc="images/lms/issue/elements/BadBug.png"
        imageAlt="Examples of poorly written issue titles shown on a screen"
        colorClass="lite-blue-r"
        imagePosition="right"
        heading="Examples of Poor Issue Names"
        headingLevel="h3"
        id="bad-issue-names"
        data-testid="bad-issue-names"
      >
        <section aria-labelledby="bad-issue-names">
          <p>
            First, let’s examine some real-world issue names to understand why
            these naming styles don’t help identify the product or the issue.
          </p>

          <ol aria-label="Poor issue name examples">
            <li>
              Recent PadMonitor change causes BulkChangePassword password update
              to fail
            </li>
            <li>Creates a new analysis file without importing the file</li>
            <li>
              In Data Wizard, user is able to select ascend match type for
              records that do not have ascent contracts
            </li>
            <li>Blocking the mapping does not work</li>
            <li>
              Dispatcher seems to have trouble proxying URLs with spaces in them
            </li>
            <li>Updated times in projects all use the same time</li>
            <li>Drag to refresh does not work on some Android tablets</li>
            <li>
              [UX] Event Creation – The primary actions are cut off by the
              bottom of the modal and a scroll bar appears outside the layer
            </li>
          </ol>

          <Callout
            type="danger"
            title="Name/Summary explains nothing"
            compact
            data-testid="callout-poor-names"
          >
            These names are full sentences rather than concise phrases that hint
            at the issue. They read more like conversations than clear,
            to-the-point descriptors.
          </Callout>
        </section>
      </CourseContent>

      {/* Why Are These Poor Issue Names? */}
      <CourseContent
        heading="⁉️ Why Are These Poor Issue Names?"
        headingLevel="h3"
        id="why-bad-issue-names"
        data-testid="why-bad-issue-names"
        colorClass="lite-blue"
      >
        <section aria-labelledby="why-bad-issue-names">
          <ul aria-label="Reasons names are poor">
            <li>
              <strong>Error:</strong> too vague; no hint about type or location.
            </li>
            <li>
              <strong>Page not working:</strong> which page, and what part isn’t
              working?
            </li>
            <li>
              <strong>Button broken:</strong> which button, and what does
              “broken” mean (unclickable, wrong action, keyboard interaction
              failing)?
            </li>
            <li>
              <strong>App crashes:</strong> what action triggers the crash, and
              on which platform?
            </li>
            <li>
              <strong>Data issue:</strong> too generic — what data, where, and how
              is it affected?
            </li>
            <li>
              <strong>Login problem:</strong> password error, timeout, or
              incorrect redirect?
            </li>
            <li>
              <strong>UI glitch:</strong> which element, and what is the exact
              glitch?
            </li>
            <li>
              <strong>Not working as expected:</strong> which part, and what was
              the expected behavior?
            </li>
            <li>
              <strong>Bug in module:</strong> “module” is too vague — name it and
              describe the impact.
            </li>
            <li>
              <strong>Slow loading:</strong> which area, which platform, and
              under what conditions?
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Recommended Issue Names and Their Parts */}
      <CourseContent
        imageSrc="images/lms/issue/elements/IssueParts.png"
        imageAlt="Diagram labeling the parts that form a precise issue title"
        colorClass="lite-blue-r"
        imagePosition="left"
        heading="Recommended Issue Names and Their Parts"
        headingLevel="h3"
        id="parts-of-an-issue-name"
        data-testid="parts-of-an-issue-name"
      >
        <section aria-labelledby="parts-of-an-issue-name">
          <ul aria-label="Parts of an issue name">
            <li>
              <strong>Application:</strong> platform or environment (e.g.,
              Portal, Marketplace) or any shared codebase.
            </li>
            <li>
              <strong>Device:</strong> device type (iOS, Android, Windows, Mac)
              when device-specific.
            </li>
            <li>
              <strong>Browser / Interface:</strong> browser or interface in use
              (Chrome, Edge, Firefox, Safari), if isolated.
            </li>
            <li>
              <strong>Part:</strong> specific area affected (Page, Module,
              Component, CSS, etc.).
            </li>
            <li>
              <strong>Feature:</strong> functionality (login, registration,
              purchase, etc.).
            </li>
            <li>
              <strong>Data:</strong> relevant data involved (Account, Activity,
              Event, etc.).
            </li>
            <li>
              <strong>Issue:</strong> nature of the problem (Error, Mismatch,
              Overlap, Crash, Bleed).
            </li>
            <li>
              <strong>Correction:</strong> expected outcome — what should have
              happened or how it should work.
            </li>
          </ul>

          <Callout
            type="tip"
            title="Separate each part"
            compact
            data-testid="separate-parts"
          >
            <ul>
              <li>
                Use “/” or “:” as lightweight separators (e.g., App: Area /
                Feature).
              </li>
              <li>
                🔡 Use Title Case for areas/features; sentence case for the
                correction.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      {/* First Part of the Issue Name */}
      <CourseContent
        heading="First Part of the Issue Name"
        headingLevel="h3"
        id="first-part-of-issue-name"
        data-testid="first-part-of-issue-name"
        colorClass="lite-blue"
      >
        <section aria-labelledby="first-part-of-issue-name">
          <p>
            <strong>
              Starting the issue name with the product name establishes a clear
              and immediate context.
            </strong>{" "}
            This ensures that everyone — testers, developers, support staff, or
            new team members — can quickly identify the application or product the
            issue pertains to.
          </p>

          <Heading
            heading="Why This Matters"
            headingLevel="h4"
            id="why-product-name-matters"
          />
          <ul aria-label="Why product-first naming matters">
            <li>
              <strong>Tells the product’s story:</strong> a consistent naming
              convention creates a record of challenges and improvements,
              documenting evolution over time.
            </li>
            <li>
              <strong>Improves searchability:</strong> including the product
              name makes it easier to filter and search for relevant issues,
              especially in systems supporting multiple products.
            </li>
            <li>
              <strong>Ensures consistency:</strong> even if exported to Word,
              Excel, or other formats, the product name provides a stable
              reference.
            </li>
            <li>
              <strong>Supports long-term maintenance:</strong> projects and
              teams may change, but the product persists. Leading with the
              product name future-proofs issue logs.
            </li>
          </ul>

          <p>
            Some may feel the product name is redundant. In that case,{" "}
            <strong>an abbreviated name</strong> is a good compromise — but never
            omit the product identifier entirely.
          </p>
        </section>
      </CourseContent>

      {/* Recommended Issue Names */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="Recommended Issue Names"
        headingLevel="h3"
        id="recommended-issue-names"
        data-testid="recommended-issue-names"
      >
        <section aria-labelledby="recommended-issue-names">
          <ol aria-label="Recommended issue name patterns">
            <li>
              App: (Device / Browser / Env): Module / Function: Sub-Module:
              Issue / Correction
            </li>
            <li>
              Product: (Device / Browser / Env): Component: Feature: (User)
              (Data): should function in a certain way
            </li>
            <li>
              App: Registration: field labels should read “First name” and “Last
              name”
            </li>
            <li>Com: Assessment: Edit, Save: app crashes</li>
            <li>
              EU: Web: My Profile: blank Email/Name displays “NULL” / should
              display data from DB
            </li>
            <li>Search: DE: Header: links show incorrect color and overlap</li>
            <li>Retail: Cart: quantity not updating for more than one item</li>
            <li>
              Retail: Enterprise Product Page: Add to Cart: products not adding
            </li>
            <li>Calc: Addition: calculation is inaccurate / incorrect</li>
            <li>PPT: Android: Assessment: does not write to DB</li>
            <li>XLS: iOS: Account: profile takes 10 minutes to update</li>
            <li>
              Retail: Log Out and Log Back In: duplicate cart items displayed
            </li>
          </ol>

          <p>
            A well-structured issue name instantly communicates key details. The
            first segment identifies the product. Next, highlight the relevant
            area to point developers toward the likely location. Then specify
            the exact feature. Finally, concisely describe the problem or
            expected behavior to guide troubleshooting or correction.
          </p>
        </section>
      </CourseContent>

      {/* Why the Issue Name Matters */}
      <CourseContent
        heading="Why the Issue Name Matters"
        headingLevel="h3"
        id="why-issue-names"
        data-testid="why-issue-names"
        colorClass="lite-blue"
      >
        <section aria-labelledby="why-issue-names">
          <ul aria-label="Benefits of strong issue names">
            <li>
              <strong>Understand:</strong> quickly grasp the context,
              implications, and nature of the problem.
            </li>
            <li>
              <strong>Search and filter:</strong> locate similar issues using
              keywords and filters (application, account, user type, data type,
              status).
            </li>
            <li>
              <strong>Group and organize:</strong> keep related issues linked
              and prioritized without confusion.
            </li>
            <li>
              <strong>Identify and link:</strong> consolidate related
              information while keeping distinct tickets separate.
            </li>
            <li>
              <strong>Enable communication:</strong> provide a quick, accessible
              summary for all stakeholders — not just engineers.
            </li>
            <li>
              <strong>Enhance reference:</strong> make issues easy to find and
              connect to documentation later.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Conclusion Card */}
      <CourseContent
        colorClass="blue"
        heading="🔑 Conclusion"
        headingLevel="h3"
        id="issue-names-conclusion"
        data-testid="issue-names-conclusion"
      >
        <section aria-labelledby="issue-names-conclusion">
          <p>
            An issue name is the anchor of the report. It sets the tone, guides
            readers to the right place, and ensures the issue can be searched,
            tracked, and understood long after the fix. Clear names are not
            optional — they are the foundation of effective issue management.
          </p>
        </section>
      </CourseContent>

      {/* Learning Dialogue */}
      <PrsnUttar
        heading="Name, Title, Summary"
        id="qa-product-name"
        data-testid="qa-product-name"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(IssueName);