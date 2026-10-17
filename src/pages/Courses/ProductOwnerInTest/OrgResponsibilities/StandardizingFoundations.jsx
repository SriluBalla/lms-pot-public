import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function StandardizingFoundations() {
  const contrastColumns = [
    {
      title: "Feature-First House of Cards",
      colorClass: "rose",
      content: (
        <ul>
          <li>Non-technical stakeholders order complex UI screens before databases and network routes exist.</li>
          <li>Teams begin writing application code without establishing environments, CI/CD, or logging.</li>
          <li>Third-party integrations are wired with hard-coded secrets directly in the presentation tier.</li>
          <li>The project produces visual mockups that collapse immediately under basic real-world workloads.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Foundation Before Framing",
      colorClass: "teal",
      content: (
        <ul>
          <li>Critical foundational utilities (DB instances, API contracts, CI/CD runners) are deployed first.</li>
          <li>Database schemas are established with primary keys, indexes, and normalized relationships.</li>
          <li>Automated build and test deployment pipelines are operational before the first user story begins.</li>
          <li>The architectural groundwork supports scalable growth rather than technical debt accumulation.</li>
        </ul>
      ),
    },
  ];

  const foundationHeaders = [
    "Foundational Pillar",
    "Premature Feature-First Shortcut",
    "POT Standard Day-One Mandate",
    "Downstream Protection",
  ];

  const foundationAccessors = ["pillar", "shortcut", "mandate", "protection"];

  const foundationRows = [
    {
      pillar: "Database & Storage",
      shortcut: "Unindexed tables, hardcoded connection strings, missing migrations",
      mandate: "Provisioned relational schema, managed migrations, read/write replicas, decoupled credentials",
      protection: "Prevents immediate performance bottlenecks, schema locks, and credential leaks",
    },
    {
      pillar: "API Contracts & Routing",
      shortcut: "Undocumented JSON payloads, fluctuating field names, missing HTTP status logic",
      mandate: "Standardized OpenAPI/Swagger contracts, predictable status codes, explicit error handling models",
      protection: "Eliminates front-end and back-end integration blockades and unhandled runtime exceptions",
    },
    {
      pillar: "Environment Infrastructure",
      shortcut: "Testing on developer laptops or shared unconfigured cloud servers",
      mandate: "Isolated DEV, QA, and STAGE environments with automated Infrastructure as Code (IaC) provisioning",
      protection: "Guarantees test reproducibility and removes the 'works on my machine' trap",
    },
    {
      pillar: "Build & Deploy Pipeline",
      shortcut: "Manual FTP uploads, ad-hoc server SSH sessions, direct server file edits",
      mandate: "Automated CI pipeline compiling code, executing unit checks, and deploying cleanly on push",
      protection: "Ensures build traceability and prevents corrupted or overwritten server binaries",
    },
  ];

  const qaPairs = [
    {
      question: "Why do non-technical business leaders routinely order features before foundational plumbing exists?",
      answer: "Stakeholders visualize software through presentation screens. They see mockups and assume functional software is simply a matter of rendering forms, ignoring that without databases, APIs, and release pipelines, the front-end has no real foundation."
    },
    {
      question: "What is the 'Winchester Mansion' failure mode in software engineering?",
      answer: "Building rooms, doors, and staircases continuously without an architectural blueprint. Teams tack on feature after feature until the software becomes an unnavigable maze where touching one module breaks three unrelated systems."
    },
    {
      question: "How does the POT enforce MVP-1 foundational standards without being an architect or engineering manager?",
      answer: "The POT asks foundational questions before accepting user stories for validation: Where does this data persist? Which environment hosts the deployment? Where is the automated deployment pipeline? If the foundation does not exist, the feature cannot be tested or verified."
    }
  ];

  return (
    <>
      <Heading
        id="standardizing-foundational-requirements"
        heading="Standardizing Foundational MVP-1 Requirements"
        headingLevel="h2"
      />

      <CourseContent
        id="foundational-mvp-intro"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/org-responsiblities/Foundations.png"
        imagePosition="right"
        imageAlt="Laying architectural concrete utilities and pipes before building the skyscraper framing"
      >
        <p>
          Organizations often hire domain business experts who have never built software from scratch. These stakeholders proceed to order visual features without realizing that before raising the framing of a skyscraper, the engineering team must excavate the ground, pour the concrete foundation, and connect the utilities.
        </p>
        <p>
          When an organization rushes to build features without foundational elements—databases, environments, API contracts, and deployment pipelines—it creates fragile systems destined for failure. The POT intervenes early in the product lifecycle, mandating that critical infrastructure is operational before feature validation begins.
        </p>
      </CourseContent>

      <Columns
        id="foundational-mvp-comparison"
        heading="Engineering Inception: Foundations vs. Shortcuts"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Foundation Rule:</strong> You cannot build a durable skyscraper on sand. Critical foundational elements—database instances, API specifications, environment routing, and automated deployments—must be established early to prevent structural collapse as complexity grows.
      </Callout>

      <Table
        id="foundational-requirements-matrix"
        heading="MVP-1 Foundational Standards Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={foundationHeaders}
        accessors={foundationAccessors}
        rows={foundationRows}
      />

      <PrsnUttar
        id="prsn-foundational-mvp"
        heading="Inquiries: Foundational Requirements"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(StandardizingFoundations);