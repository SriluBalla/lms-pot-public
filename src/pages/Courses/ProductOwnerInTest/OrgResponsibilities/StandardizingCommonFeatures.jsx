import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function StandardizingCommonFeatures() {
  const contrastColumns = [
    {
      title: "Team-by-Team Fragmentation",
      colorClass: "rose",
      content: (
        <ul>
          <li>Every product team reinvents password complexity, casing rules, and error notifications.</li>
          <li>Separate guest contact pages implement different regex patterns, leading to disparate email formats.</li>
          <li>Testing teams write duplicate, conflicting check suites for identical login and sign-up flows.</li>
          <li>Users encounter jarring inconsistencies across enterprise applications under the same brand.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Organization-Wide Patterns",
      colorClass: "teal",
      content: (
        <ul>
          <li>A single, non-negotiable standard governs authentication, validation, and session rules across all apps.</li>
          <li>Shared UI components and shared service contracts eliminate redundant front-end and back-end logic.</li>
          <li>A single baseline Check Case suite verifies the standard feature across the entire software portfolio.</li>
          <li>Engineering focus shifts from deciding common form behavior to solving unique domain problems.</li>
        </ul>
      ),
    },
  ];

  const standardFeatureHeaders = [
    "Common Functional Module",
    "Isolated Team Habit",
    "POT Standardized Specification",
    "Operational Efficiency Gained",
  ];

  const standardFeatureAccessors = ["module", "habit", "spec", "gain"];

  const standardFeatureRows = [
    {
      module: "Email Address Ingestion",
      habit: "Case-sensitive SQL queries, disparate regex patterns, missing trimming",
      spec: "RFC 5322 validation, automatic client-side trimming, strict lowercasing before DB persistence",
      gain: "Eliminates duplicate accounts, failed password resets, and disparate validation codebases",
    },
    {
      module: "Password & Auth Rules",
      habit: "Varying length limits, arbitrary special characters, unencrypted lower DB persistence",
      spec: "Unified complexity rules (NIST aligned), standardized lockout thresholds, universal bcrypt/argon2 hashing",
      gain: "Replaces conflicting check suites with a single enterprise security baseline",
    },
    {
      module: "Guest Capture & Contact",
      habit: "Independent forms per marketing page, some unlinked to back-end tables",
      spec: "Single standardized reusable component pointing to unified leads data contracts",
      gain: "Prevents orphaned data, silent submission drops, and unmaintained custom scripts",
    },
    {
      module: "Session Invalidation",
      habit: "UI-only token deletion leaving active sessions alive in Redis or databases",
      spec: "Universal atomic logout destroying Redis tokens, clearing local storage, and cycling CSRF keys",
      gain: "Stops cross-environment account bleed and shared browser session hijack vulnerabilities",
    },
  ];

  const qaPairs = [
    {
      question: "Why is a Product Owner in Test responsible for driving feature standardization instead of a software architect?",
      answer: "Architects typically focus on infrastructure, services, and framework selections. The POT observes the full functional ecosystem in runtime execution across multiple products, spotting cross-application discrepancies, contradictory validations, and duplicated QA effort before anyone else."
    },
    {
      question: "How does feature standardization directly reduce testing effort?",
      answer: "When five applications share an identical, verified registration and authentication pattern, the testing footprint collapses from five separate exploratory suites into one verified component baseline. The POT only needs to verify the integration hook, freeing verification capacity for high-risk core domain logic."
    },
    {
      question: "What happens when multiple marketing pages implement their own guest capture components?",
      answer: "Validation logic fractures: one page silently drops inputs, another permits broken email structures, and a third fails to write to the database entirely. Standardizing into a single reusable component ensures data lands in the central schema deterministically."
    }
  ];

  return (
    <>
      <Heading
        id="standardizing-common-features"
        heading="Standardizing Common Features"
        headingLevel="h2"
      />

      <CourseContent
        id="standardizing-features-intro"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/org-responsiblities/CommonFeatures.png"
        imagePosition="right"
        imageAlt="Modular, unified software components replacing fractured, disconnected team implementations"
      >
        <p>
          Every technology organization maintains an ecosystem of systems: customer portals, internal administrative dashboards, legacy applications, and new microservice interfaces. When individual teams build these applications in silos, they spend weeks debating basic utility behaviors: email validation patterns, password lengths, session expirations, and registration layouts.
        </p>
        <p>
          Standardization removes repeated decision cycles. By mandating proven, uniform patterns for common features, the POT eliminates cognitive overhead for development teams and collapses redundant testing suites into predictable, enterprise-wide baselines.
        </p>
      </CourseContent>

      <Columns
        id="feature-standardization-breakdown"
        heading="Architectural Impact of Standardization"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Standardization Axiom:</strong> Standardization is a proven operational asset. Less time spent deciding basic features means more cognitive capacity focused on business logic, leading to fewer defects and smaller verification surfaces.
      </Callout>

      <Table
        id="standardized-features-table"
        heading="Enterprise Feature Standardization Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={standardFeatureHeaders}
        accessors={standardFeatureAccessors}
        rows={standardFeatureRows}
      />

      <PrsnUttar
        id="prsn-common-features"
        heading="Inquiries: Standardizing Common Features"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(StandardizingCommonFeatures);