import Layout from "@components/Layout/Layout";
import HeroSimple from "@components/Course/HeroSimple";
import Heading from "@components/Course/Heading";
import { Link } from "react-router-dom";
// import "@styles/main.css";
import "@styles/Base/Card.css";

const Why = () => {
  return (
    <Layout
      title="Why do we need a POT"
      heading="Why do we need a POT"
      description="Why do we need a Product Owner in Test, while we have a role of Quality Assurance analyst or Tester already available"
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Quality Control",
      ]}
    >
      <div
        className="body__outline"
        id="why-pot-page"
        data-testid="why-pot"
        aria-label="Why Product Owner in Test"
      >
        <div
          className="main-body"
          role="main"
          aria-labelledby="why-pot-heading"
        >
          <Heading
            heading="QA Challenges and the Need for a Product Owner in Test"
            id="why-pot-heading"
            dataTestId="heading-why-pot"
          />

          <HeroSimple
            id="rethink-role"
            dataTestId="rethink-role"
            imageSrc="images/why/qcBefore.png"
            imagePosition="right"
            colorClass="lite-blue-r"
            imageAlt="Quality Control in manufacturing and other sectors"
            heading="Rethinking the Testing Role in Software Development"
          >
            <p>
              Quality Assurance (QA) has long been an essential part of the
              software development process. However, much like processes such as
              Scrum and Agile, QA practices are also directly derived from{" "}
              <b>manufacturing methodologies.</b>
            </p>
            <p>
              In manufacturing, the production process begins after identifying
              specific needs and requirements. Following research and
              development, prototypes are tested by beta customers. Once the
              product enters the manufacturing phase, the Quality Assurance (QA)
              team steps in with a checklist to evaluate the product based on
              resources provided, timelines, and expected product quality.
            </p>
            <p>
              In manufacturing, the primary focus is on the product. An entire
              role, <b>Quality Control</b>, was created specifically to check
              the product that has been produced, even if the formula has not
              changed in years. The expectations in manufacturing are very clear
              and well-defined.
            </p>
            <p>
              <b>Software development</b>, on the other hand, is unique with
              every feature, element, integration, and schema. Unlike
              manufacturing, where products are mass-produced in batches with
              proven requirements, software is developed one time only, often
              without extensive R&amp;D or prototyping. Consequently, traditional
              manufacturing processes have been inadequate for software
              development for decades.
            </p>
          </HeroSimple>

          <HeroSimple
            id="automation"
            dataTestId="automation"
            imageSrc="images/why/automation.png"
            imagePosition="left"
            colorClass="blue"
            imageAlt="Automation is a tool that does what you tell it to do"
            heading="Overreliance on Automation"
          >
            <p>
              Automation is a tool that does what a human tells it to do. In
              certain cases, automation is essential — but it’s not a substitute
              for human insight. Many organizations mistakenly assume that
              automated scripts alone can ensure product quality, ignoring the
              value of exploratory testing, contextual analysis, and nuanced
              user empathy that only humans provide.
            </p>
          </HeroSimple>

          <HeroSimple
            id="standardization"
            dataTestId="standardization"
            imageSrc="images/why/tc_confusion.png"
            imagePosition="right"
            colorClass="lite-blue-r"
            imageAlt="It is hard to understand someone else's test cases or bug reports"
            heading="Lack of Standardization"
          >
            <p>
              Reports and documentation (bugs and test cases) created by one
              person are hard for others to understand and utilize. QA
              documentation often lacks consistency or clarity. Without a
              standard structure, teams struggle to understand, reuse, or build
              upon QA outputs — weakening collaboration and reducing efficiency.
            </p>
          </HeroSimple>

          <HeroSimple
            id="process-confusion"
            dataTestId="process-confusion"
            imageSrc="images/why/redGreen.png"
            imagePosition="left"
            colorClass="blue"
            imageAlt="Can't understand test cases"
            heading="Process Confusion: Testing vs Acceptance Checking"
          >
            <p>
              Many teams confuse acceptance criteria validation with actual
              product testing. While acceptance checks are necessary, they
              represent only a small fraction of what real-world testing should
              encompass.
            </p>
          </HeroSimple>

          <HeroSimple
            id="final-step"
            dataTestId="final-step"
            imageSrc="images/why/finalStep.png"
            imagePosition="right"
            colorClass="lite-blue-r"
            imageAlt="QA is seen as bug catchers and a final step"
            heading="“Bug Finders” and “Final Step”"
          >
            <p>
              QA is often perceived merely as “bug finders” or a procedural
              “final step” in the development process. When teams limit QA to
              issue detection, they overlook the strategic value QA brings to
              design thinking, usability, risk analysis, and data validation.
            </p>
          </HeroSimple>

          <HeroSimple
            id="tickets"
            dataTestId="tickets"
            imageSrc="images/why/chimera.png"
            imagePosition="left"
            colorClass="blue"
            imageAlt="Living in the tickets and stories"
            heading="Living in the Tickets and Stories"
          >
            <p>
              QA teams are frequently restricted to verifying what's written in
              tickets/stories — a fragmented view that ignores product-wide
              behaviors, cross-system integration, and real user journeys.
            </p>
          </HeroSimple>

          <HeroSimple
            id="marginalized"
            dataTestId="marginalized"
            imageSrc="images/why/testBefore.png"
            imagePosition="right"
            colorClass="lite-blue-r"
            imageAlt="We are still expected to document test cases to something that is not yet built"
            heading="QA Role Is Marginalized"
          >
            <p>
              Whether in Waterfall or Agile frameworks, the role of QA has
              largely remained unchanged. Test cases crafted without firsthand
              experience of the product lack critical context—like how users
              actually engage with the system. This undermines product insight
              and team collaboration.
            </p>
          </HeroSimple>

          <HeroSimple
            id="scapegoat"
            dataTestId="scapegoat"
            imageSrc="images/why/scapegoat.png"
            imagePosition="left"
            colorClass="blue"
            imageAlt="QA is scapegoat"
            heading="QA as the Scapegoat"
          >
            <p>
              QA teams are often invisible when things go right—and front and
              center when things don’t. Even when QA had flagged risks, they’re
              still held responsible when those risks become reality.
            </p>
          </HeroSimple>

          <HeroSimple
            id="org-understanding"
            dataTestId="org-understanding"
            imageSrc="images/why/bomb.png"
            imagePosition="right"
            colorClass="lite-blue-r"
            imageAlt="No one listens to the Tester"
            heading="Lack of Organizational Understanding about Testing"
          >
            <p>
              Even when QA professionals raise valid concerns, their voices are
              often overlooked. This fosters passive compliance and undermines
              both product integrity and team morale.
            </p>
          </HeroSimple>

          <HeroSimple
            id="impact"
            dataTestId="impact"
            imageSrc="images/why/blameQA.png"
            imagePosition="left"
            colorClass="blue"
            imageAlt="The blame game"
            heading="The Impact"
          >
            <p>
              This fragmented approach creates a fragile QA ecosystem—where
              quality becomes a checkbox, not a mindset. The result? Missed
              risks, reactive firefighting, and a growing disconnect between
              what’s built and what users actually experience.
            </p>
          </HeroSimple>

          <HeroSimple
            id="new-role"
            dataTestId="new-role"
            imageSrc="images/why/HappyPots_Blue.png"
            imagePosition="right"
            colorClass="lite-blue-r"
            imageAlt="The answer is Product Owner in Test"
            heading="A new Testing Role — With a Singular Focus on the PRODUCT"
          >
            <p>
              We can’t expect different results by repeating the same
              approaches. It’s time for more than just a role change — we need a
              new framework. One that centers entirely on the product, not just
              the process, politics, or tools.
            </p>
            <p>
              Introducing{" "}
              <Link to="/qa-to-pot">Product Owner in Test</Link> — a role
              designed to illuminate the product for the entire organization.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default Why;