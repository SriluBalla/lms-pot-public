import HeroColumn from "@components/Course/Columns";
import Heading from "@components/Course/Heading";
import Layout from "@components/Layout/Layout";
import HeroTable from "@/components/Course/Table";
import "@styles/main.css";
import CourseContent from "@/components/Course/CourseContent";

const QAtoPOT = () => {
  return (
    <Layout
      title="QA vs POT | Product Owner in Test"
      description="The practical shift from factory-style Quality Assurance to becoming a Product Owner in Test through Testing 360°."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Testing 360",
        "Check Cases",
        "Software Integrity",
      ]}
    >
      <div className="body__outline">
        <div className="main-body">
          <Heading
            heading="Quality Assurance vs. Product Owner in Test"
          />
          <CourseContent
            colorClass="lite-blue-r" >
            <>
              Traditional QA came straight out of manufacturing factories checking widgets at the end of an assembly line.
              Software does not work like that. The <strong>Product Owner in Test (POT)</strong> drops the factory checklist
              and uses <strong>Testing 360°</strong> to explore the running application across the interface, network payloads,
              and database tables. Here is how the two approaches compare side by side.
            </>

          </CourseContent>

          <HeroTable
            heading="At a Glance: How the Roles Diverge"

            headers={[
              "Area",
              "Traditional Quality Assurance (QA)",
              "Product Owner in Test (POT)",
            ]}
            accessors={["aspect", "qa", "pot"]}
            rows={[
              {
                aspect: "Day-to-Day Focus",
                qa: "Checking user stories and ticking off acceptance criteria.",
                pot: "Exploring software reality via Testing 360° to protect system integrity.",
              },
              {
                aspect: "Working Scope",
                qa: "Narrow; locked inside the boundaries of a single Jira ticket.",
                pot: "System-wide; auditing user journeys, API payloads, and database mutations.",
              },
              {
                aspect: "Method",
                qa: "Writing test cases and running through steps to catch bugs.",
                pot: "Hands-on Testing 360° first; authoring durable Check Cases once behavior settles.",
              },
              {
                aspect: "Place on the Team",
                qa: "Embedded in a sprint squad, answering to velocity burndown charts.",
                pot: "Independent of sprint delivery pressure; aligned directly with Product.",
              },
              {
                aspect: "Primary Deliverable",
                qa: "Pass/fail checkmarks, ticket sign-offs, and bug logs.",
                pot: "Living Check Cases, verified SQL test data wikis, and live system demos.",
              },
              {
                aspect: "When Work Begins",
                qa: "Mid-sprint during development, testing fluid and unstable code churn.",
                pot: "The Settled Threshold: once working software is deployed and tangible.",
              },
              {
                aspect: "View of Defects",
                qa: "Bugs: development mistakes to catch, log, and assign.",
                pot: "Issues: architectural signals and opportunities to harden the system.",
              },
              {
                aspect: "Underlying Purpose",
                qa: "Proving that a feature matches what was written on a card.",
                pot: "Discovering how the product actually behaves across all architectural layers.",
              },
              {
                aspect: "Team Identity",
                qa: "Tactical verifier checking boxes for the sprint backlog.",
                pot: "Systems interpreter uncovering how the pieces fit together.",
              },
              {
                aspect: "Release Role",
                qa: "Ceremonial gatekeeper blamed whenever something breaks in production.",
                pot: "Advises leadership with live demos and clear readiness data without blocking releases.",
              },
            ]}
          />

          {/* 1. Purpose & Positioning */}
          <HeroColumn
            heading="Where the Role Sits in the Organization"
            colorClass="lite-blue-r"
            columns={[
              {
                title: "Traditional QA",
                colorClass: "red-c",
                content: (
                  <p>
                    QA usually sits directly inside a two-week sprint squad. Work starts and ends with Jira tickets.
                    The day is spent waiting for a developer to toss a build over the fence, verifying acceptance criteria,
                    and logging bugs against the ticket. It is almost entirely reactive.
                  </p>
                ),
              },
              {
                title: "Product Owner in Test",
                colorClass: "green-c",
                content: (
                  <p>
                    A POT does not report to sprint velocity quotas. Instead of babysitting individual tickets,
                    the POT stays focused on the whole product lifecycle. The goal is not to clear a sprint backlog it is
                    to explore, test, and document how the entire product holds together across the UI, API, and DB.
                  </p>
                ),
              },
            ]}
          />

          {/* 2. Scope of Work */}
          <HeroColumn
            heading="Scope of Work: The Ticket vs. Testing 360°"
            colorClass="lite-blue"
            notes="QA asks: 'Does this ticket pass?' Testing 360° asks: 'What did this action do to the rest of the application, the network contract, and the database?'"
            columns={[
              {
                title: "Traditional QA spends time on:",
                colorClass: "red-c",
                content: (
                  <ul>
                    <li>Writing test steps before seeing working software</li>
                    <li>Chasing down developer builds during active code churn</li>
                    <li>Logging cosmetic bugs to hit sprint quotas</li>
                    <li>Ticking off acceptance criteria line by line on the screen</li>
                  </ul>
                ),
              },
              {
                title: "A POT spends time on:",
                colorClass: "green-c",
                content: (
                  <ul>
                    <li>Conducting Testing 360° across UI, API, and database layers</li>
                    <li>Exposing silent failures, masked errors, and zombie passes</li>
                    <li>Authoring clean, atomic Check Cases after behavior is settled</li>
                    <li>Building reusable SQL test data wikis so anyone can reproduce scenarios</li>
                    <li>Running live product demos for engineers and business stakeholders</li>
                  </ul>
                ),
              },
            ]}
          />

          {/* 3. Ownership and Independence */}
          <HeroColumn
            heading="Independence and Delivery Pressure"
            colorClass="lite-blue-r"
            columns={[
              {
                title: "Traditional QA",
                colorClass: "red-c",
                content: (
                  <p>
                    When testers are embedded inside a dev squad, they are judged by whether the sprint finishes on time.
                    If a release date is tight, the pressure is on QA to rubber-stamp the ticket. They have little say over
                    architecture or realistic release standards.
                  </p>
                ),
              },
              {
                title: "Product Owner in Test",
                colorClass: "green-c",
                content: (
                  <p>
                    A POT operates parallel to the engineering squad. Exactly <strong>one POT per product</strong>.
                    Without the pressure of sprint velocity burndown charts, evaluations stay objective, unhurried,
                    and anchored entirely in running software truth.
                  </p>
                ),
              },
            ]}
          />

          {/* 4. Mindset: Checking vs. Testing 360° */}
          <HeroColumn
            heading="Mindset: Checking the Surface vs. Testing 360°"
            colorClass="lite-blue"
            columns={[
              {
                title: "Checking (QA)",
                colorClass: "red-c",
                content: (
                  <p>
                    Checking is mechanical and surface-bound. It asks: <em>"Does this button click? Does this field accept 10 digits?"</em>
                    It is a binary pass-or-fail exercise against an existing ticket spec. Automation only checks; it never explores.
                  </p>
                ),
              },
              {
                title: "Testing 360° (POT)",
                colorClass: "green-c",
                content: (
                  <p>
                    Testing 360° is open-ended human investigation beneath the surface. It asks: <em>"The UI shows green, but what did the network return? Did the database persist the foreign keys or quietly drop the row?"</em> Testing 360° reveals what software really is, not just what was drawn on a design card.
                  </p>
                ),
              },
            ]}
          />

          {/* 5. Documentation That People Actually Read */}
          <HeroColumn
            heading="Documentation: Bloated Scripts vs. Living Blueprints"
            colorClass="lite-blue-r"
            notes="If a test case takes ten minutes to decipher, it is already technical debt."
            columns={[
              {
                title: "Traditional QA Documentation",
                colorClass: "red-c",
                content: (
                  <p>
                    Traditional test cases often mix test data, narrative setup steps, and basic UI clicks into a wall of text.
                    The moment a button moves or the sprint finishes, the test case rots and nobody reads it again.
                  </p>
                ),
              },
              {
                title: "POT Documentation",
                colorClass: "green-c",
                content: (
                  <ul>
                    <li>
                      <strong>Check Cases:</strong> Clean, atomic blueprints with Type-First syntax that anyone can read in plain English.
                    </li>
                    <li>
                      <strong>Decoupled Master Data:</strong> SQL seed queries kept separate from step instructions so scripts stay reusable.
                    </li>
                    <li>
                      <strong>360° Observable Results:</strong> Every step records observable cause-and-effect across the screen, network, and database.
                    </li>
                  </ul>
                ),
              },
            ]}
          />

          {/* 6. How the Role Engages with the Team */}
          <HeroColumn
            heading="Team Collaboration and Technical Depth"
            colorClass="lite-blue"
            notes="Testing 360° turns the tester into a translator between what was built in code and what users experience on screen."
            columns={[
              {
                title: "Traditional QA",
                colorClass: "red-c",
                content: (
                  <ul>
                    <li>Often treated as the last stop before code ships</li>
                    <li>Rarely invited into technical spikes or architecture discussions</li>
                    <li>Relies strictly on whatever compiled build happens to be deployed</li>
                    <li>Conversations stay locked inside ticket comments</li>
                  </ul>
                ),
              },
              {
                title: "Product Owner in Test",
                colorClass: "green-c",
                content: (
                  <ul>
                    <li>Has read/write database access in lower environments and inspects API contracts</li>
                    <li>Partners with architects to understand data flows and dependencies</li>
                    <li>Validates edge cases before code gets locked down</li>
                    <li>Uses DevTools, network payloads, and SQL tables to pinpoint root causes before reporting an issue</li>
                  </ul>
                ),
              },
            ]}
          />

          {/* 7. Release Involvement: The Gatekeeper Trap */}
          <HeroColumn
            heading="Handling Releases: Gatekeepers vs. Advisors"
            colorClass="lite-blue-r"
            notes="A POT advises with objective data; product and engineering leadership decide when to ship."
            columns={[
              {
                title: "Traditional QA",
                colorClass: "red-c",
                content: (
                  <p>
                    QA is routinely put in the role of release gatekeeper. If the release goes well, nobody notices;
                    if a bug escapes into production, QA is the convenient scapegoat. Holding sign-off authority creates
                    an adversarial bottleneck.
                  </p>
                ),
              },
              {
                title: "Product Owner in Test",
                colorClass: "green-c",
                content: (
                  <>
                    <h4>The POT supports releases by:</h4>
                    <ul>
                      <li>Demonstrating working software live before major go/no-go calls</li>
                      <li>Providing a clear 360° health view: unverified journeys, API friction, and database anomalies</li>
                      <li>Verifying post-deployment sanity across production-like environments</li>
                      <li>Leaving commercial release decisions where they belong: with Product and Engineering leadership</li>
                    </ul>
                  </>
                ),
              },
            ]}
          />

          {/* 8. Team Structure and Scaling */}
          <HeroColumn
            heading="Team Structure: Scaling Quality"
            colorClass="lite-blue"
            columns={[
              {
                title: "Traditional QA Model",
                colorClass: "red-c",
                content: (
                  <>
                    <h4>In Traditional QA:</h4>
                    <ul>
                      <li>Large pools of testers distributed across individual feature squads</li>
                      <li>Knowledge gets siloed inside separate tickets and features</li>
                      <li>Nobody maintains a bird's-eye view of how all the pieces interact</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "The POT Model",
                colorClass: "green-c",
                content: (
                  <>
                    <h4>In the POT Framework:</h4>
                    <ul>
                      <li>Exactly <strong>one POT per product</strong>, owning the quality view across every feature</li>
                      <li>For large enterprises, products are split into modules with one dedicated POT per module</li>
                      <li>Ensures consistent documentation, zero conflicting test cases, and a single product truth</li>
                    </ul>
                  </>
                ),
              },
            ]}
          />

          {/* 9. Vocabulary Shift */}
          <HeroColumn
            heading="A Change in Vocabulary"
            colorClass="lite-blue-r"
            notes="Words shape how teams behave. The POT framework swaps defensive jargon for practical reality."
            columns={[
              {
                title: "Traditional Factory Terms",
                colorClass: "red-c",
                content: (
                  <ul>
                    <li>
                      <strong>“Bugs”</strong> → Catching mistakes to assign blame
                    </li>
                    <li>
                      <strong>“Test Cases”</strong> → Rigid, bloated step-by-step checklists
                    </li>
                    <li>
                      <strong>“Quality Assurance”</strong> → Pretending a tester can certify quality after code is written
                    </li>
                  </ul>
                ),
              },
              {
                title: "POT Practical Replacements",
                colorClass: "green-c",
                content: (
                  <ul>
                    <li>
                      <strong>“Issues”</strong> → Evidence-backed opportunities to improve the system
                    </li>
                    <li>
                      <strong>“Check Cases”</strong> → Permanent, living functional blueprints
                    </li>
                    <li>
                      <strong>“Testing 360°”</strong> → Full-stack exploration across UI, API, and DB
                    </li>
                  </ul>
                ),
              },
            ]}
          />

          {/* 10. Role Definition */}
          <HeroColumn
            heading="Setting the Boundaries: What a POT Is and Is NOT"
            colorClass="lite-blue"
            columns={[
              {
                title: "What a POT is NOT",
                colorClass: "red-c",
                content: (
                  <ul>
                    <li>A bug bounty hunter evaluated by defect counts</li>
                    <li>An in-sprint acceptance criteria checker</li>
                    <li>The sole person responsible for whether software works</li>
                    <li>A commercial roadmap decision maker</li>
                    <li>A gatekeeper with release veto power</li>
                    <li>A replacement for unit tests or developer responsibility</li>
                  </ul>
                ),
              },
              {
                title: "What a POT IS",
                colorClass: "green-c",
                content: (
                  <ul>
                    <li>An empirical explorer practicing Testing 360°</li>
                    <li>The author of clear, reusable Check Cases</li>
                    <li>A systems thinker auditing across UI, API, and Database layers</li>
                    <li>A documentarian of software truth</li>
                    <li>A trusted advisor helping teams see reality clearly</li>
                  </ul>
                ),
              },
            ]}
          />
        </div>
      </div>
    </Layout>
  );
};

export default QAtoPOT;