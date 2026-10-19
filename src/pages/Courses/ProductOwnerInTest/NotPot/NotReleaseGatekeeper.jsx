import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function NotReleaseGatekeeper() {
  const gatekeeperColumns = [
    {
      title: "The Traditional QA Tollbooth",
      colorClass: "rose",
      content: (
        <ul>
          <li>Possesses ceremonial sign-off authority and unilateral release veto power.</li>
          <li>Pressured by project managers and delivery deadlines to rubber-stamp unstable builds.</li>
          <li>Acts as the organizational scapegoat whenever defects slip into production environments.</li>
          <li>Absolves engineering and business teams of owning runtime risk.</li>
        </ul>
      ),
    },
    {
      title: "The POT Advisory Model",
      colorClass: "teal",
      content: (
        <ul>
          <li>Unveils software reality through empirical exploration and live dual-track demonstrations.</li>
          <li>Leaves commercial go/no-go decisions entirely to Product Owners and Engineering Leads.</li>
          <li>Maintains an immutable forensic audit trail of system behavior in Check Cases.</li>
          <li>Protects personal and professional integrity by avoiding adversarial approval traps.</li>
        </ul>
      ),
    },
  ];

  const decisionTableHeaders = [
    "Decision Dimension",
    "Traditional QA Gatekeeper",
    "Product Owner in Test (POT)",
  ];

  const decisionTableAccessors = ["dimension", "qa", "pot"];

  const decisionTableRows = [
    {
      dimension: "Deployment Authority",
      qa: "Signs off on release checklists; issues pass/fail blockades.",
      pot: "Zero veto power; delivers live system telemetry and risk assessments.",
    },
    {
      dimension: "Final Decision Owner",
      qa: "The QA tester or QA manager holding the sign-off pen.",
      pot: "Business Product Owner (commercial risk) and Engineering Lead (technical risk).",
    },
    {
      dimension: "Handling Severe Defects",
      qa: "Blocks release candidate; pressured into compromise or override.",
      pot: "Demonstrates defect impact on UI, API, and DB; steps back for the team to decide.",
    },
    {
      dimension: "Accountability After Failure",
      qa: "Blamed as the scapegoat for failing to catch the escape.",
      pot: "The team owns the decision; documented Check Cases prove prior disclosure.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is the Product Owner in Test strictly prohibited from gatekeeping releases?",
      answer:
        "Gatekeeping creates an adversarial bottleneck and establishes a convenient scapegoat. When testers hold veto power, delivery teams offload quality ownership to them. Releasing software is a collective business risk decision owned by the business Product Owner and Engineering leadership, not an individual tester's stamp of approval.",
    },
    {
      question: "What must a POT do when leadership decides to ship a build exposing sensitive customer data or high-severity bugs?",
      answer:
        "The POT demonstrates the exact failure across the UI, API network payloads, and database records, records the behavior in living Check Cases, and issues clear recommendations. The POT does not sign off. If leadership proceeds despite the evidence, the commercial and technical onus rests entirely on the decision-makers.",
    },
    {
      question: "Why is it acceptable to allow a delivery team to fail publicly on their own deployment calls?",
      answer:
        "One individual cannot know what is best for a business under external commercial pressures. Shielding teams from their own decisions reinforces reckless shortcuts. Experiencing real-world consequences forces delivery teams and business leadership to respect architectural stability and build quality at the source.",
    },
    {
      question: "How does the POT dismantle the multi-decade QA scapegoat trap?",
      answer:
        "By replacing subjective verbal warnings with transparent, demonstrable truth. Check Cases, API logs, and database queries leave an immutable paper trail. If finger-pointing occurs post-release, the documented trail proves that the system's true behavior was fully disclosed prior to deployment.",
    },
    {
      question: "Does refusing to sign off mean the POT is blocking the pipeline passively?",
      answer:
        "No. The POT does not halt build runners, freeze branch merges, or demand veto concessions. Exploration results are presented openly during the pre-release demonstration. The pipeline belongs to engineering and operations; deployment is their collective call.",
    },
    {
      question: "What is the difference between offering a recommendation and issuing an approval?",
      answer:
        "An approval transfers organizational liability onto the person signing the document. A recommendation is expert advisory input based on empirical facts. The POT clarifies system reality; the business and engineering leads evaluate that reality against market urgency and decide whether to ship.",
    },
    {
      question: "How does the POT maintain objectivity when under executive pressure to declare a build ready?",
      answer:
        "The POT grounds all assessments in verifiable binaries and living Check Cases. When asked if software is 'good to go,' the POT avoids opinions and demonstrates observable execution states across the UI, API, and DB. Binaries dictate truth; business leadership dictates risk appetite.",
    },
  ];

  return (
    <>
      <Heading
        id="not-release-gatekeeper"
        heading="Not Gatekeeping Releases"
        headingLevel="h2"
      />

      <CourseContent
        id="gatekeeping-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/not-pot/NotGatekeeper.png"
        imagePosition="right"
        imageAlt="POT is an Advisory demonstration role, not a gatekeeper"
      >
        <p>
          In traditional delivery setups, QA is positioned at the end of the sprint conveyor as a 
          tollbooth gatekeeper. This hand-me-down creates an immediate organizational trap: 
          developers push code to meet sprint deadlines, product managers demand feature velocity, 
          and testers are forced to sign off on unstable builds under intense delivery pressure.
        </p>
        <p>
          When an unpredicted defect escapes to production, the gatekeeper becomes the convenient scapegoat. 
          This dynamic has harmed testing careers for decades. If releases proceed smoothly, the engineering 
          team takes the credit; if a system fails, leadership demands to know why testing approved the release.
        </p>
        <p>
          A Product Owner in Test operates under an Advisory Model. The POT uncovers and demonstrates 
          how a product currently works and how it could work across the full stack. The POT holds zero veto 
          power and never signs off on releases.
        </p>
      </CourseContent>

      <CourseContent
        id="advisory-mechanics"
        heading="The Advisory Reality: Unveiling Truth vs. Rubber-Stamping Risk"
        headingLevel="h3"
        colorClass="blue"
      >
        <p>
          The POT provides clear recommendations based on observable system facts. However, if business 
          leadership and engineering squads decide to release a half-baked feature, an unpolished capability, 
          or an endpoint that exposes customer data or harbors obvious defects, that choice belongs entirely 
          to them.
        </p>
        <p>
          One individual cannot know what is best for a business. Commercial deadlines, funding requirements, 
          and competitive timing frequently push leadership to take technical risks. When a team decides to ship 
          despite clear hazards, the onus falls squarely on the decision-makers. Sometimes, teams must experience 
          the direct consequences of their own choices to learn the value of architectural stability.
        </p>
        <p>
          The POT's primary protection is the unveiling itself. Every finding, data failure, and unhandled 
          exception is codified into living Check Cases, network payload logs, and database records before 
          the release meeting. When scapegoating attempts arise post-deployment, this transparent, documented 
          trail proves that the risks were fully exposed in advance.
        </p>
      </CourseContent>

      <Columns
        id="gatekeeper-columns"
        heading="Role Posture: Tollbooth Gatekeeping vs. Empirical Advisory"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={gatekeeperColumns}
      />

      <Table
        id="release-authority-table"
        heading="Release Governance Comparison"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={decisionTableHeaders}
        accessors={decisionTableAccessors}
        rows={decisionTableRows}
      />

      <Callout type="danger">
        <strong>The Advisory Axiom:</strong> The Product Owner in Test never signs off on a release. 
        The POT demonstrates software reality across UI, API, and DB layers so business and technical leads make 
        risk-aware deployment calls. If the team chooses to ship broken code, the accountability belongs to the 
        decision-makers.
      </Callout>

      <PrsnUttar
        id="prsn-not-gatekeeper"
        heading="Not Release Gate Keeper"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NotReleaseGatekeeper);