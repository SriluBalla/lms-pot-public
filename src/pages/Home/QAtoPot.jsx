import HeroColumn from "@components/Course/Columns";
import HeroHeading from "@components/Course/Heading";
import Layout from "@components/Layout/Layout";
import HeroTable from "@/components/Course/HeroTable";
import "@styles/main.css";

const QAtoPOT = () => {
  return (
    <Layout
      title="QA to POT"
      description="Learn the differences between traditional Quality Assurance to becoming a Product Owner in Test"
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Quality Control",
      ]}
    >
      <div className="body__outline">
        <div className="main-body">
          <HeroHeading
            heading="Quality Assurance vs. Product Owner in Test: What’s the Difference?"
          />
          <div>
            While traditional QA roles have played a critical part in
            software development, the introduction of the{" "}
            <strong>Product Owner in Test (POT)</strong> represents a
            paradigm shift. This section explores how POT differs
            fundamentally from QA, not just in responsibilities but in
            mindset, structure, and product ownership.
          </div>

          <HeroTable
            heading="Key Differences Between POT and QA"
            colorClass="lite-blue"
            headers={[
              "Aspect",
              "Quality Assurance (QA)",
              "Product Owner in Test (POT)",
            ]}
            accessors={["aspect", "qa", "pot"]}
            rows={[
              {
                aspect: "Focus",
                qa: "Validating user stories and confirming requirements.",
                pot: "Testing to illuminate the product’s integrity, scalability, and holistic health.",
              },
              {
                aspect: "Scope",
                qa: "Granular; defined by specific sprint tickets and tasks.",
                pot: "System-wide; encompassing integrations, modularity, and user experience.",
              },
              {
                aspect: "Method",
                qa: "Writing test cases or test notes for user stories to find bugs.",
                pot: "Discovery through exploratory testing, resulting in the design of Check Cases.",
              },
              {
                aspect: "Position in Team",
                qa: "Embedded within the tactical engineering or scrum team.",
                pot: "Independent from engineering; strategically aligned with the product.",
              },
              {
                aspect: "Primary Output",
                qa: "Binary pass/fail results and logged bugs.",
                pot: "Product insights, technical documentation, and readiness demos.",
              },
              {
                aspect: "Engagement Timing",
                qa: "Reactive; occurring post-development during sprint testing.",
                pot: "Proactive throughout the lifecycle—design, build, test, and demo.",
              },
              {
                aspect: "Terminology",
                qa: "Bugs and Test Cases.",
                pot: "Issues (viewed as opportunities) and Check Cases.",
              },
              {
                aspect: "Purpose",
                qa: "To ensure requirement validation.",
                pot: "To provide a holistic understanding of product harmony.",
              },
              {
                aspect: "Team Role",
                qa: "Quality Assistant — focused on tactical execution.",
                pot: "Strategic Product Interpreter — focused on systems thinking.",
              },
              {
                aspect: "Release Role",
                qa: "Verifying if tickets pass and reporting blockers.",
                pot: "Assisting in demos and highlighting readiness without being a gatekeeper.",
              },
            ]}
          />

          <HeroHeading
            colorClass=""
            heading="Quality Assurance vs.Product Owner in Test"
            description={
              <>
                A side-by-side comparison of how the Product Owner in Test
                (POT) role fundamentally differs from traditional Quality
                Assurance (QA) across 10 key dimensions.
              </>
            }
          />

          {/* EXAMPLE — Purpose & Positioning */}
          <HeroColumn
            heading="Purpose and Positioning in the SDLC"
            colorClass="blue"
            columns={[
              {
                title: "QA",
                colorClass: "red-c",
                content: (
                  <>
                    QA is traditionally positioned within development teams and
                    closely follows the sprint model, where tasks are defined by
                    stories or tickets. Their role is primarily reactive —
                    verifying that a feature works as intended based on
                    acceptance criteria and reporting issues found.
                  </>
                ),
              },
              {
                title: "POT",
                colorClass: "green-c",
                content: (
                  <>
                    POT, on the other hand, operates at a higher, more strategic
                    level. The POT is embedded not in a sprint, but in the
                    product’s lifecycle. The focus is not on verifying tasks,
                    but on owning and exploring the product itself.
                  </>
                ),
              },
            ]}
          />

          {/* Scope of Work */}
          <HeroColumn
            heading="Scope of Work"
            colorClass="lite-blue"
            notes="The scope for POT is not 'Does this ticket pass?' — but 'How does this entire product behave, fail, succeed, and scale?'"
            columns={[
              {
                title: "Traditional QA focuses on:",
                colorClass: "red-c",
                content: (
                  <>
                    <ul>
                      <li>Writing and executing test cases</li>
                      <li>Logging issues</li>
                      <li>Performing manual and automated tests</li>
                      <li>Validating acceptance criteria</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Whereas the POT:",
                colorClass: "green-c",
                content: (
                  <>
                    <ul>
                      <li>
                        Performs exploratory testing to understand how the
                        product truly works
                      </li>
                      <li>
                        Designs “check cases” after gaining full insight into
                        the product
                      </li>
                      <li>
                        Documents comprehensive test wikis, test data guides,
                        and system behaviors
                      </li>
                      <li>
                        Demonstrates the product to stakeholders to validate
                        readiness
                      </li>
                      <li>
                        Collaborates with architects/devs to understand
                        architecture and data flow
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />

          {/* Ownership and Independence */}
          <HeroColumn
            heading="Ownership and Independence"
            colorClass="blue"
            columns={[
              {
                title: "QA",
                colorClass: "red-c",
                content: (
                  <>
                    QA roles typically work within bounds defined by the
                    engineering or scrum team. They may have little influence
                    over scope, release criteria, or test architecture.
                  </>
                ),
              },
              {
                title: "POT",
                colorClass: "green-c",
                content: (
                  <>
                    The POT is independent of the engineering or product team.
                    The POT owns nothing but the product — not the team, not the
                    release gates, not the tickets — just the <em>truth</em> of
                    the product.
                  </>
                ),
              },
            ]}
          />

          {/* Mindset: Checking vs. Testing */}
          <HeroColumn
            heading="Mindset: Checking vs. Testing"
            colorClass="lite-blue"
            columns={[
              {
                title: "QA",
                colorClass: "red-c",
                content: (
                  <>
                    QA often performs <em>checking</em> — validating pass/fail
                    criteria against requirements.
                  </>
                ),
              },
              {
                title: "POT",
                colorClass: "green-c",
                content: (
                  <>
                    POT performs <em>testing</em> — an exploratory, creative,
                    human activity to discover how the product behaves beyond
                    its requirements.
                  </>
                ),
              },
            ]}
          />

          {/* Documentation and Communication */}
          <HeroColumn
            heading="Documentation and Communication"
            colorClass="blue"
            notes="The focus is not only on recording issues, but on making the product's behavior understandable to the team, leadership, and even marketing."
            columns={[
              {
                title: "QA",
                colorClass: "red-c",
                content: (
                  <>
                    QA typically writes test cases and issue reports in test
                    tools, which can be hard for others to interpret or reuse.
                  </>
                ),
              },
              {
                title: "POT emphasizes creating:",
                colorClass: "green-c",
                content: (
                  <>
                    <ul>
                      <li>
                        Check cases readable by any English-speaking team member
                      </li>
                      <li>
                        Test data instructions in wikis so others can reproduce
                        scenarios
                      </li>
                      <li>
                        Product demos that walk through real user experiences
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />

          {/* Engagement with the Team */}
          <HeroColumn
            heading="Engagement with the Team"
            colorClass="lite-blue"
            notes="This positions the POT as a translator between what was built and what is actually happening."
            columns={[
              {
                title: "QA is most efficient when brought in first",
                colorClass: "red-c",
                content: (
                  <>
                    <ul>
                      <li>
                        But, QA is often brought in late — after dev, before
                        release.
                      </li>
                      <li>
                        {" "}
                        They may or may not be present in product design or
                        architecture discussions.{" "}
                      </li>
                      <li>
                        QA's focus becomes all about acceptance criteria, not
                        the product
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "The POT may be engaged early or late",
                colorClass: "green-c",
                content: (
                  <>
                    <ul>
                      <li>Participate in technical walkthroughs</li>
                      <li>
                        Get access to APIs, databases, environments, and
                        codebase
                      </li>
                      <li>Understand architectural dependencies</li>
                      <li>
                        Validate and challenge assumptions about how the product
                        works
                      </li>
                      <li>
                        POT focuses on the product and not so much the process
                        or the requirements
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />

          {/* Release Involvement */}
          <HeroColumn
            heading="Release Involvement"
            colorClass="blue"
            notes="However, POT is not a release gatekeeper — they advise, they do not decide."
            columns={[
              {
                title: "QA",
                colorClass: "red-c",
                content: (
                  <>
                    While QA often checks readiness based on test passes and
                    issue status,
                  </>
                ),
              },
              {
                title: "POT",
                colorClass: "green-c",
                content: (
                  <>
                    <h4>The POT assists with:</h4>
                    <ul>
                      <li>Product readiness demonstrations</li>
                      <li>Documenting findings for Go/No-Go decisions</li>
                      <li>Verifying product behavior post-deployment</li>
                      <li>
                        Ensuring test data and user setups work across
                        environments
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />

          {/* Team Structure and Scaling */}
          <HeroColumn
            heading="Team Structure and Scaling"
            colorClass="lite-blue"
            columns={[
              {
                title: "QA",
                colorClass: "red-c",
                content: (
                  <>
                    <h4>In QA:</h4>
                    <ul>
                      <li>Many QAs work under a manager</li>
                      <li>Test coverage is distributed across features</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "POT",
                colorClass: "green-c",
                content: (
                  <>
                    <h4>In POT:</h4>
                    <ul>
                      <li>
                        One POT per product, owning the quality view across all
                        features
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />

          {/* Vocabulary Shift */}
          <HeroColumn
            heading="The POT model proposes a vocabulary shift"
            colorClass="blue"
            columns={[
              {
                title: "QA",
                colorClass: "red-c",
                content: (
                  <ul>
                    <li>
                      <strong>“Bugs”</strong> → “Issues” or “Opportunities for
                      improvement”
                    </li>
                    <li>
                      <strong>“Test Cases”</strong> → “Check Cases”
                    </li>
                    <li>
                      <strong>“Quality Assurance”</strong> → “Quality Assistant”
                    </li>
                  </ul>
                ),
              },
              {
                title: "POT",
                colorClass: "green-c",
                content: (
                  <>
                    <h4>This rebranding helps clarify the roles:</h4>
                    <ul>
                      <li>
                        <strong>QA / Quality Assistant</strong> = tactical,
                        detail-oriented, execution-focused
                      </li>
                      <li>
                        <strong>POT</strong> = strategic, product-oriented,
                        insight-driven
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />

          {/* What POT Is / Is Not */}
          <HeroColumn
            heading="What POT Is NOT"
            colorClass="lite-blue"
            columns={[
              {
                title: "QA",
                colorClass: "red-c",
                content: (
                  <>
                    <h4>POT is not:</h4>
                    <ul>
                      <li>A bug/issue finder</li>
                      <li>A validator of acceptance criteria</li>
                      <li>A decision-maker on release or scope</li>
                      <li>A QA manager</li>
                      <li>A domain expert</li>
                      <li>A gatekeeper for quality</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "POT",
                colorClass: "green-c",
                content: (
                  <>
                    <h4>POT is:</h4>
                    <ul>
                      <li>A product explorer</li>
                      <li>A quality translator</li>
                      <li>A systems thinker</li>
                      <li>A documentarian of truth</li>
                      <li>
                        A collaborative tester with software integrity as top priority
                      </li>
                    </ul>
                  </>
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
