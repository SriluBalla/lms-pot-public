import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function ProductWalkthrough() {
  const qaPairs = [
    {
      question:
        "If a POT already has technical literacy to read code, database schemas, and APIs, why is a walkthrough from the Product Owner or Tech Lead still necessary?",
      answer:
        "Technical artifacts tell what exists, not what was intended. An experienced practitioner reading a database schema or API route interprets logic through the lens of past system patterns. Without an authoritative walkthrough, a POT risks observing an accidental bug, treating it as the intended system behavior, and codifying a defect as absolute product truth.",
    },
    {
      question:
        "Why can't the POT simply read through all existing documentation, wikis, and design specs instead of taking up team time for a walkthrough?",
      answer:
        "Reading piles of historical documentation is slow, inefficient, and often misleading. Written specifications rot quickly, describe past aspirations rather than running binaries, and consume valuable exploration hours. A direct architectural walkthrough with a Product Owner or Tech Lead conveys context, feature boundaries, and design intentions in hours rather than weeks.",
    },
    {
      question:
        "How can AI assist in accelerating product orientation without replacing human collaboration?",
      answer:
        "Feeding the codebase, schema files, and API contracts into an AI model provides a fast, high-density architectural summary. AI excels at parsing repository syntax, mapping endpoint structures, and explaining domain models within seconds. However, AI only synthesizes the code as written—it cannot know whether that code reflects what the business actually wants. It accelerates initial technical comprehension so walkthroughs with engineering leads can focus on business intent and edge cases.",
    },
    {
      question:
        "Does the autonomous nature of the POT mean the rest of the engineering team is disregarded?",
      answer:
        "Not at all. While the POT works alone during hands-on exploration of the running software, testing remains an integrated team discipline. The team cannot be discounted. The POT relies on product and engineering leadership for initial orientation, collaborates to unblock environment constraints, and feeds empirical system discoveries back to the team.",
    },
    {
      question:
        "How does the POT proceed when dropped into a legacy system where the original authors and product team are gone?",
      answer:
        "When the original creators are absent, the POT feeds repository code into an AI model to extract service maps and data flows, then pairs that baseline with deep exploration of the running application. The practitioner observes how the software behaves across UI, API, and database layers, cross-references those findings with historic documentation, and confirms whether that behavior represents the desired functionality before locking it into Check Cases.",
    },
    {
      question:
        "What specific insight does the business Product Owner provide that the codebase cannot reveal?",
      answer:
        "The codebase only reveals what the software is programmed to execute, not why it exists. The Product Owner provides operational context: the customer personas, the commercial trade-offs, which edge cases matter to the business, and how separate features connect to deliver value. Without this context, a tester might waste days examining an internal administrative screen while ignoring a high-stakes customer billing loop.",
    },
    {
      question:
        "What does the Tech Lead walkthrough reveal that cannot be gathered from clicking around the interface?",
      answer:
        "The Tech Lead exposes the hidden plumbing: service dependencies, asynchronous workers, database transaction locks, message queues, and caching layers. This architectural tour tells the POT exactly where data can stall, where third-party APIs can timeout, and which database tables need verification after an action commits.",
    },
    {
      question:
        "How does receiving both walkthroughs protect the POT from writing invalid Check Cases?",
      answer:
        "It establishes a verified baseline of desired behavior. If a POT relies purely on personal assumptions, an accidental software error might be documented as an intended feature. Aligning business intent from the Product Owner with technical architecture from the Tech Lead ensures that every Check Case records authentic, desired system truth.",
    },
  ];

  return (
    <>
      <Heading
        id="product-walkthrough"
        heading="The Product Walkthrough"
        headingLevel="h2"
      />

      <CourseContent
        id="walkthrough-foundations"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/access/Walkthrough.png"
        imagePosition="right"
        imageAlt="Prodcut Walkthrough | Techncial Walkthrough"
      >
        <p>
          Technical knowledge can be interpreted in whatever way an experienced practitioner is accustomed to. When an experienced Product Owner in Test inspects source code, queries database tables, or audits API contracts, the system is naturally viewed through the lens of prior projects and personal background. Without orientation, an unguided evaluator can easily mistake an accidental edge-case bug for intended functionality, writing it down into Check Cases as the ultimate product truth.
        </p>
        <p>
          To prevent subjective interpretation, securing a direct product walkthrough is essential before deep testing begins. While the POT works independently during the hands-on exploration of the running software, testing remains a shared team effort. The team cannot be discounted. Getting oriented by the people who designed and built the application provides the necessary compass to explore with precision.
        </p>
      </CourseContent>

      <CourseContent
        id="ai-codebase-comprehension"
        heading="Accelerating Orientation: Feeding Source Code to AI"
        headingLevel="h3"
      >
        <p>
          Before scheduling walkthrough sessions with product and tech leads, a practitioner can dramatically accelerate onboarding by feeding the application source code directly into an AI model. Modern language models excel at reading raw codebases, tracing directory structures, and summarizing what an unfamiliar application is built to accomplish.
        </p>
        <p>
          Providing repository schemas, API routes, controller files, and configuration scripts allows the model to produce an instant high-level architectural brief. In minutes, the model maps out the domain entities, surfaces primary endpoint contracts, and identifies connected third-party integrations. This automated synthesis equips the POT with an immediate working mental model of the product, transforming the subsequent team walkthrough from a slow, basic tour into a high-signal discussion on business nuances and deliberate edge-case trade-offs.
        </p>
      </CourseContent>

      <CourseContent
        id="po-walkthrough"
        heading="The Product Owner Walkthrough: Business Intent & Desired Features"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          The business Product Owner walkthrough centers on the purpose and desired behavior of the software. Instead of sifting through fragmented Jira backlogs, the POT walks through the full product alongside the PO to observe the complete user journey from end to end.
        </p>
        <p>
          This walkthrough clarifies customer profiles, core revenue paths, regulatory rules, and the operational trade-offs made during product design. The PO explains what each feature is intended to accomplish, which user actions are mission-critical, and where past customer friction has occurred. This business grounding enables the POT to evaluate software against real human intent rather than sterile acceptance criteria.
        </p>
      </CourseContent>

      <CourseContent
        id="tech-lead-walkthrough"
        heading="The Tech Lead Walkthrough: Code, APIs, and Database Architecture"
        headingLevel="h3"
      >
        <p>
          The Tech Lead walkthrough shifts the focus to the machinery beneath the surface. Code, API routes, database schemas, and background integrations are unrolled to show how data actually moves across system boundaries.
        </p>
        <p>
          During this session, the Tech Lead maps out the microservice catalog, pub/sub message brokers, third-party webhook dependencies, and database relationships. The POT learns where asynchronous jobs run, where database locks or race conditions are most likely to occur, and how error payloads are structured. Understanding this technical layout ensures that exploration inspects the true architectural seams rather than stopping at the view layer.
        </p>
      </CourseContent>

      <CourseContent
        id="documentation-vs-team"
        heading="The Documentation Trap & Legacy Realities"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          A common question is why the POT cannot simply read through existing documentation, specifications, and architecture wikis. The answer is straightforward: reading mounds of stale documentation is extraordinarily time-consuming, and software specifications rot quickly. Static documents capture what someone hoped would happen months ago, not how running binaries behave today. Direct walkthroughs—supplemented by AI codebase analysis—provide high-density context in hours instead of weeks.
        </p>
        <p>
          In situations where the original authors and product team are no longer around—such as inherited codebases or legacy maintenance—the POT adapts. The practitioner leverages AI to parse the source code and extract functional baselines, explores the running binary across UI, API, and database seams, cross-references observations against whatever historical documentation remains, and systematically confirms whether that behavior represents the desired functionality before locking it into permanent Check Cases.
        </p>
      </CourseContent>

      <Callout type="tip">
        <strong>The Orientation Standard:</strong> Exploration is independent, but understanding is collaborative. Feed the codebase to AI for rapid syntax and architectural mapping, but never guess at business intent or backend plumbing when the Product Owner and Tech Lead are available to demonstrate desired system reality.
      </Callout>

      <PrsnUttar
        id="product-walkthrough-qa"
        heading="Product Walkthrough"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ProductWalkthrough);