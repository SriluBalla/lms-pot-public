import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import Callout from "@hero/Callout";
import IssueExample from "@hero/IssueExample";
import { memo } from "react";

function CheckCaseDeepDive() {
  return (
    <>
      <CourseContent
        heading="The Shift to Product-Based Check Cases"
        headingLevel="h1"
        id="check-case-shift"
      >
        <p>
          To address the gaps left by traditional manufacturing-derived testing,
          the <strong>Product Owner in Test (POT)</strong> framework introduces the <strong>Check Case</strong>.
          Unlike a traditional test case, which is a prediction of how a requirement should work,
          a Check Case is a record of how the product <em>actually</em> behaves.
        </p>

        <Callout type="tip" title="The Source of Truth" compact>
          Check Cases reflect the real UI, real data, and real flows observed
          during exploratory testing.
        </Callout>
      </CourseContent>

      <HeroColumn
        heading="The Fallacy of Requirement-Assumed Test Cases"
        colorClass="lite-blue-r"
        notes="Traditional software testing often mirrors manufacturing by creating documentation as soon as requirements are signed off."
        columns={[
          {
            title: "The Problem: Assumptions",
            colorClass: "red-c",
            content: (
              <>
                <ul>
                  <li><strong>Vague Instructions:</strong> Steps are written before a build exists, leaving them neutral and open to interpretation.</li>
                  <li><strong>Tunnel Vision:</strong> Focuses solely on individual tickets, ignoring how features impact the product ecosystem.</li>
                  <li><strong>Interpretive Results:</strong> Uses vague terms like "successfully" or "no errors" without defining criteria.</li>
                  <li><strong>Temporary Value:</strong> Named after projects or requirements that "die," making documentation obsolete over time.</li>
                </ul>
              </>
            ),
          },
          {
            title: "The Power of Product-Explored Check Cases",
            colorClass: "green-c",
            content: (
              <>
                <ul>
                  <li><strong>Timing is Everything:</strong> Check Cases are documented <em>after</em> the first round of testing when the interface is available.</li>
                  <li><strong>Product Ownership:</strong> Cases belong to the core Product, which is "forever."</li>
                  <li><strong>Deep Verification:</strong> Verifies the "sanctity" of the system through exact GUI, Data, and API steps.</li>
                </ul>
              </>
            ),
          },
        ]}
      />



      <CourseContent
        colorClass="lite-blue-r"
        heading="Talk to the Robot (Language)"
        headingLevel="h2"
        id="robot-language"
      >
        <p>
          A Check Case assumes the executor is a <strong>Robot</strong> that understands
          specific instructions but lacks logic or reasoning.
        </p>

        <Callout type="info" title="CSS: Clear, Simple, Specific" compact>
          Steps must be stated to the "T" so any person (or machine) can execute
          them independently.
        </Callout>

        <p>
          <strong>Newtonian Precision:</strong> For every action (Test Step),
          there must be a specific reaction (Expected Result). Instead of saying
          "Room illuminates," say "A certain bulb turns on."
        </p>
      </CourseContent>

      <HeroTable
        colorClass="course-color"
        heading="Comparison at a Glance"
        id="comparison-table"
        headers={["Feature", "Requirement-Assumed Test Case", "Product-Explored Check Case"]}
        accessors={["feature", "testCase", "checkCase"]}
        rows={[
          {
            feature: "Primary Source",
            testCase: "Vague Requirements",
            checkCase: "Exploratory Testing / Reality",
          },
          {
            feature: "Creation Timing",
            testCase: "Before the build is ready",
            checkCase: "After the first round of testing",
          },
          {
            feature: "Language",
            testCase: "Interpretive ('Should', 'Successful')",
            checkCase: "CSS / Robot-Ready ('Type in field...')",
          },
          {
            feature: "Ownership",
            testCase: "Requirement or Project",
            checkCase: "The Product",
          },
          {
            feature: "Longevity",
            testCase: "Short-lived (dies with project)",
            checkCase: "Long-term (Average life of 7 years)",
          },
        ]}
      />

      <CourseContent
        colorClass="lite-blue-r"
        heading="Deep Verification: GUI & Data"
        headingLevel="h2"
        id="deep-verification"
      >
        <p>
          While traditional cases check for "success," Check Cases verify the
          <strong>sanctity of the system</strong>.
        </p>

        <ul>
          <li><strong>WYSWIG Results:</strong> Use "What You See Is What I Get" descriptions, verifying page titles, logos, and error messages verbatim.</li>
          <li><strong>SQL Verification:</strong> Provide exact SQL queries to verify data in the database (e.g., <code>SELECT * FROM Users WHERE username = '...'</code>).</li>
        </ul>
      </CourseContent>


      <IssueExample
        heading="The Transformation: From Vague to Precise"
        HeadingTag="h3"
        className="issue-list"
        symptom="The Problem: A Generic Test Case"
        evidence="Steps lack navigation, specific data, or measurable results."
        impact="High risk of human error and missed bugs."
        issueTitle="Typical Test Case Mismatch"
        expected="Navigate to login page and sign in with valid credentials."
        actual="User is logged in successfully."
      />

      <Callout type="warning" title="Why This Fails" compact>
        Vague credentials and undefined "success" criteria lead to inconsistent
        testing results across different team members.
      </Callout>

      <CourseContent
        heading="The Bottleneck: Why Traditional Test Execution Fails"
        headingLevel="h1"
        id="execution-headaches"
      >
        <p>
          One of the primary points of failure in traditional QA is the "Author Dependency" problem.
          When test cases are written without standardization, they often become personal notes
          that only the creator can interpret. This lack of clarity makes it nearly impossible
          for another team member to step in and execute the suite effectively.
        </p>

        <p>
          Furthermore, many traditional test cases force the tester to navigate blindly from
          page to page. Without the "How" and "Why" behind the steps, the person executing
          the test has no real understanding of the product state or the critical data
          integrity they are supposed to be verifying.
        </p>

        <Callout type="danger" title="The Release Hostage" compact>
          Inefficient, redundant test cases hold software releases hostage. When execution
          takes days due to poor documentation and repetitive steps, it ceases to be a
          health check and becomes a roadblock to delivery.
        </Callout>
      </CourseContent>



      <HeroColumn
        heading="Common Execution Headaches"
        colorClass="lite-blue-r"
        notes="Vague documentation and missing data are the primary causes of execution fatigue."
        columns={[
          {
            title: "Lack of Standardization",
            colorClass: "red-c",
            content: (
              <>
                <ul>
                  <li><strong>Hard to Interpret:</strong> Tests written by one person are rarely usable by another without a hand-holding session.</li>
                  <li><strong>Invisible Data:</strong> Test data and environment prerequisites are missing, forcing the tester to guess.</li>
                  <li><strong>Vague Actions:</strong> Steps are often interpretive, leading to inconsistent results between different testers.</li>
                </ul>
              </>
            ),
          },
          {
            title: "Inefficiency & Redundancy",
            colorClass: "red-c",
            content: (
              <>
                <ul>
                  <li><strong>Time Sinks:</strong> Redundant tests cost money and time without adding new insight into product health.</li>
                  <li><strong>Blind Navigation:</strong> Testers move through the app without knowing the underlying business rules.</li>
                  <li><strong>Scale Issues:</strong> Massive, unorganized suites make it impossible to perform rapid regression.</li>
                </ul>
              </>
            ),
          },
        ]}
      />

      <CourseContent
        colorClass="lite-blue-r"
        heading="The POT Solution: Standardized Execution"
        headingLevel="h2"
        id="pot-solution"
      >
        <p>
          To solve these headaches, the <strong>Product Owner in Test (POT)</strong> ensures
          that Check Cases are so well-defined that <em>anyone</em> can execute them accurately
          on the first try. This is achieved by assuming the tester is a "Robot" that requires
          specific, logic-free instructions.
        </p>

        <Callout type="tip" title="Clarity Equals Job Satisfaction" compact>
          Standardization removes the stress of the unknown. By providing clear steps and
          exact SQL verification, you enable independent execution and high-confidence
          results. This leads to true job satisfaction.
        </Callout>

        <p>
          By removing the need for legacy testers to act as "gatekeepers" of knowledge,
          the POT framework allows the entire team to understand the product's health
          at a glance.
        </p>
      </CourseContent>
    </>
  );
}

export default memo(CheckCaseDeepDive);