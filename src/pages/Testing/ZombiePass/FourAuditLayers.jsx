import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function FourAuditLayers() {
  const layerColumns = [
    {
      title: "Layer 1: The UI & Surface Seam",
      colorClass: "blue",
      content: (
        <>
          <p><strong>What to Audit:</strong> Visual elements, keyboard tab order, modal focus traps, input masking, and field boundaries.</p>
          <p><strong>The Reality Check:</strong> Does the interface clearly tell the user what happened, or does it mislead them with optimistic banners?</p>
        </>
      ),
    },
    {
      title: "Layer 2: The Network & API Seam",
      colorClass: "blue",
      content: (
        <>
          <p><strong>What to Audit:</strong> HTTP status codes (200, 201, 400, 422, 500), payload keys, query parameters, auth headers, and response latency.</p>
          <p><strong>The Reality Check:</strong> Did the frontend send clean, well-formed JSON, or did it send empty strings and null values?</p>
        </>
      ),
    },
    {
      title: "Layer 3: The Persistence & DB Seam",
      colorClass: "green-c",
      content: (
        <>
          <p><strong>What to Audit:</strong> Relational SQL tables, column character limits, foreign keys, timestamps, and soft-delete audit flags.</p>
          <p><strong>The Reality Check:</strong> Run a direct SQL SELECT query. Is the record actually sitting in the table exactly as entered?</p>
        </>
      ),
    },
    {
      title: "Layer 4: Codebase & Runtime Seam",
      colorClass: "green-c",
      content: (
        <>
          <p><strong>What to Audit:</strong> Pull requests, configuration flags, console warnings, server log streams, and background queues.</p>
          <p><strong>The Reality Check:</strong> What code paths were modified? Which shared libraries or database migrations were introduced?</p>
        </>
      ),
    },
  ];

  return (
    <>
      <CourseContent
        heading="The 4 Layers of Audit"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="four-audit-layers"
        imageSrc="images/why/chimera.png"
        imagePosition="right"
        imageAlt="The 4 Layers of Audit: UI, Network, Database, and Code"
      >
        <p>
          To stop Zombie Passes before they hit customers, a POT audits every feature across four distinct architectural layers. You do not need to be a senior backend engineer to do this—you only need curiosity and the right diagnostic access.
        </p>
        <p>
          By looking through all four layers during exploration, you bridge the gap between business intention and software truth. You see the feature as a whole system rather than an isolated button.
        </p>
      </CourseContent>

      <Columns columns={layerColumns} />

      <Callout variant="tip">
        <strong>The 360° Rule:</strong> Never certify an action until you confirm the handshake between Layer 1 (UI), Layer 2 (Network), and Layer 3 (Persistence). If any layer stumbles, the feature is not ready.
      </Callout>

      <PrsnUttar
        heading="Real Talk: The 4 Layers of Audit"
        id="prsn-four-layers"
        qaPairs={[
          {
            question: "Do I have to check all 4 layers for every single test step?",
            answer:
              "No. You check all 4 layers during exploration to understand how the system behaves. Once the flow is proven and documented into a Check Case, your automated and manual checks monitor the critical seams where data is created or changed.",
          },
          {
            question: "What access do I need to audit all 4 layers?",
            answer:
              "During your first week on any product, secure: 1) direct lower-environment login, 2) read-only database replica access, 3) Swagger/Postman API docs, and 4) read-only git repository access. Without those four keys, you cannot do 360° exploration.",
          },
        ]}
      />
    </>
  );
}

export default memo(FourAuditLayers);