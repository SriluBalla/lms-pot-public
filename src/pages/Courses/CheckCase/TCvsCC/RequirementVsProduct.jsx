import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import Callout from "@hero/Callout";
import { memo } from "react";

function RequirementVsProduct() {
  return (
    <>
      <CourseContent
        imageSrc={`images/lms/checkcase/tcvscc/TCvsCC.png`}
        imageAlt="Exploratory Testing vs Systematic Checking"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Requirement-Assumed vs. Product-Explored"
        headingLevel="h1"
        id="requirement-vs-product"
      >
        <p>
          The most significant shift in the <strong>Product Owner in Test (POT)</strong> framework is moving away from documentation based on 
          assumptions and toward documentation based on reality.
        </p>
        
        <p>
          Traditional "Test Cases" are often <strong> Requirement-Assumed</strong>: they are written before the software is built, 
          relying on vague requirements that are prone to interpretation. In contrast, <strong> Check Cases</strong> 
          are <strong>Product-Explored</strong>: they are written only after thorough testing has revealed how the product truly 
          functions.
        </p>

        <Callout type="tip" title="The Golden Rule of Timing" compact>
          Check Case is designed and documented <strong> after thorough testing</strong> is completed for a feature. 
          This ensures the documentation acts as a factual journal rather than a list of guesses.
        </Callout>
      </CourseContent>

      

      <HeroColumn
        heading="The Methodology Gap"
        colorClass="lite-blue-r"
        notes="Requirement-based testing creates 'Tunnel Vision,' whereas Product-based checking ensures 'Holistic Quality'."
        columns={[
          {
            title: "Requirement-Assumed Test Cases",
            colorClass: "red-c",
            content: (
              <>
                <ul>
                  <li><strong>Based on Interpretations:</strong> Written against abstract requirements before the UI exists.</li>
                  <li><strong>Vague Steps:</strong> Results in generic instructions like "Login successfully".</li>
                  <li><strong>Tunnel Vision:</strong> Focuses only on the specific ticket, ignoring product dependencies.</li>
                  <li><strong>Temporary:</strong> Tied to requirements or projects that eventually sunset or change.</li>
                </ul>
              </>
            ),
          },
          {
            title: "Product-Explored Check Cases",
            colorClass: "green-c",
            content: (
              <>
                <ul>
                  <li><strong>Based on Reality:</strong> Written after exploring the code, interfaces, and databases.</li>
                  <li><strong>CSS Precision:</strong> Uses Clear, Simple, and Specific steps (e.g., exact URL paths and SQL).</li>
                  <li><strong>Holistic View:</strong> Considers the entire product ecosystem and data sanctity.</li>
                  <li><strong>Persistent:</strong> Belongs to the core product, which is "forever".</li>
                </ul>
              </>
            ),
          },
        ]}
      />

      <HeroTable
        colorClass="course-color"
        heading="Detailed Comparison: Why Typical Test Cases Fail"
        id="test-vs-check-comparison"
        headers={["Dimension", "Typical Test Case (The Mismatch)", "POT Check Case (The Goal)"]}
        accessors={["dimension", "testCase", "checkCase"]}
        rows={[
          {
            dimension: "Language",
            testCase: "Uses 'Should', 'Could', or 'Successful'.",
            checkCase: "Talks to the 'Robot' using present-tense facts (e.g., 'Browser opens').",
          },
          {
            dimension: "Verification",
            testCase: "Superficial visual checks.",
            checkCase: "Deep verification including GUI titles, SQL queries, and API steps.",
          },
          {
            dimension: "Ownership",
            testCase: "Owned by the Project or Requirement.",
            checkCase: "Owned by the Product and maintained by the POT.",
          },
          {
            dimension: "Data",
            testCase: "Says 'Use valid data'.",
            checkCase: "Provides specific SQL Selects and Excel Data Sheets.",
          },
        ]}
      />

      <CourseContent
        colorClass="lite-blue-r"
        heading="Understanding the 'Robot' Mindset"
        headingLevel="h2"
        id="robot-mindset"
      >
        <p>
          To eliminate human error, we assume the person executing a Check Case is a <strong>Robot</strong> that does not 
          understand logic or reasoning—only specific instructions.
        </p>

        <Callout type="info" title="The Newtonian Principle" compact>
          For every specific action (Test Step), there must be a specific reaction (Expected Result). 
          A Robot shouldn't have to guess if a page "looks right." It should verify that the <strong>document title</strong> matches 
          exactly.
        </Callout>

        <p>
          By documenting after the "Product Exploration" phase, we turn testing results into a long-term knowledge asset 
          that supports the software through its entire lifecycle, not just the first release.
        </p>
      </CourseContent>
    </>
  );
}

export default memo(RequirementVsProduct);