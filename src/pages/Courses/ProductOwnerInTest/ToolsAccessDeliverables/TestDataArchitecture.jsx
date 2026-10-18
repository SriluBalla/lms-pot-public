import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function TestDataArchitecture() {
  const qaPairs = [
    {
      question:
        "Why is hardcoding specific usernames, emails, or IDs directly inside test procedures considered a critical flaw?",
      answer:
        "Hardcoding specific values inside steps guarantees rapid documentation rot. When an account password changes, a record is archived, or a database is refreshed, every single test case mentioning those values breaks. Decoupling steps from data ensures that the procedural steps remain valid indefinitely, while environment-specific accounts and configurations are maintained in a single centralized wiki.",
    },
    {
      question:
        "Why should time be invested in writing SQL seed scripts when data can be created through the web interface?",
      answer:
        "Creating prerequisite data through the user interface is slow, fragile, and introduces cascading dependencies. If an address autocomplete field or an onboarding screen has a minor bug, all downstream testing across billing, reporting, and settings is completely blocked. Direct SQL seed scripts bypass the UI entirely, injecting pristine, valid records into the database in milliseconds.",
    },
    {
      question:
        "How do standardized data naming conventions protect parallel team operations in shared environments?",
      answer:
        "When multiple practitioners test in the same shared environment, using generic names like 'testuser' causes constant collisions: one person modifies a profile, invalidating another person's active test run. Enforcing structured prefixes (such as POT_ADMIN_BILLING_UNPAID) immediately identifies the owner, the module, and the scenario, preventing state collisions and simplifying cleanup.",
    },
    {
      question:
        "What is the operational purpose of maintaining comprehensive test data wikis?",
      answer:
        "A test data wiki eliminates tribal knowledge. When an engineer needs to reproduce a complex multi-currency invoice issue, they should not have to spend hours guessing database relationships. The wiki provides copy-pasteable SQL seed scripts, pre-configured accounts, and step-by-step setup guides that allow anyone on the team to recreate the exact system state instantly.",
    },
    {
      question:
        "How does disciplined test data architecture support future test automation?",
      answer:
        "Automated runners require deterministic, predictable data states. If manual exploration relies on messy, ad-hoc data, automation engineers inherit that instability, resulting in flaky pipeline runs. When a POT establishes clean SQL seed scripts and decoupled data wikis during exploration, automation engineers can hook those exact seed routines directly into their Playwright fixtures.",
    },
  ];

  return (
    <>
      <Heading
        id="test-data-architecture"
        heading="Test Data Architecture"
        headingLevel="h2"
      />

      <CourseContent
        id="test-data-foundations"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/access/TestData.png"
        imagePosition="right"
        imageAlt="Test Data set up and manipulation saves time and increases accuracy"
      >
        <p>
          Unreliable, disorganized test data is one of the most common causes of slow delivery cycles and false test failures. When teams rely on ad-hoc accounts, manually entered dummy strings, or unmonitored lower-environment databases, parallel testing runs into constant collisions, unique constraint failures, and unrepeatable results.
        </p>
        <p>
          A Product Owner in Test treats test data as a core architectural asset rather than an afterthought. Standardized baseline data is established across development, QA, and staging environments. Where prerequisites cannot be pre-seeded, the POT authors step-by-step SQL seed wikis and enforces a rigid naming taxonomy across every generated entity.
        </p>
      </CourseContent>

      <CourseContent
        id="decoupled-data-wikis"
        heading="The Decoupled Wiki & SQL Seed Model"
        headingLevel="h3"
      >
        <p>
          Decoupling the execution logic from the underlying data ensures that test documentation remains durable. Check cases describe persistent system behaviors, while volatile accounts and configurations are maintained in centralized wikis that can be updated in a single place without rewriting test suites.
        </p>
        <p>
          Instead of entering data slowly through frontend forms, the practitioner authors clean, deterministic SQL scripts. These scripts inject foreign key relationships, set precise timestamps, and establish exact business scenarios in the database in milliseconds. When anyone on the team needs to verify a complex workflow, the wiki provides the exact SQL seed required to stand up the state immediately.
        </p>
      </CourseContent>

      <Callout type="warning">
        <strong>The Data Sanctity Mandate:</strong> Never bury specific credentials or volatile IDs inside test procedures. Abstract data into centralized wikis, seed database state directly through deterministic SQL scripts, and enforce strict naming conventions to eliminate collisions.
      </Callout>

      <PrsnUttar
        id="test-data-architecture-qa"
        heading="Test Data Engineering & Operational Friction"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(TestDataArchitecture);