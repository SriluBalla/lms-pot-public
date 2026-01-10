import PrintButton from "@components/LMS/PrintButton";
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import DOMPurify from "dompurify";
import { memo } from "react";

function ElementsCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-elements-check"
        label="🖨 Print 'Core Elements of a Check Case'"
      />

      <article
        className="pcs-content"
        id="cheat-elements-check"
        aria-labelledby="check-core-cheat-sheet"
      >
        <CourseContent
          colorClass="head-color"
          heading="🧭 Elements of a Check Case — Core (Required) Cheat Sheet"
          headingLevel="h1"
          id="check-core-cheat-sheet"
        ></CourseContent>

        <section aria-labelledby="check-overview">
          <HeroTable
            heading="1️⃣ Core Elements at a Glance"
            id="check-overview"
            colorClass="lite-blue-r"
            headers={["Element", "What to Include", "Why It Matters"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: "Name (Title)",
                col2: "Product: Part / Feature: Scenario: Verification",
                col3: "The 'Address'—instantly identifies the product and functional scope.",
              },
              {
                col1: "Action Steps",
                col2: "Numbered, single-action steps using exact UI labels",
                col3: "Eliminates local jargons; provides a blueprint for automation.",
              },
              {
                col1: "Expected Result",
                col2: "Observable, measurable Product Truth (UI, DB, or API state)",
                col3: "Defines the success contract and removes subjective guessing.",
              },
            ]}
          />
        </section>



        <section aria-labelledby="check-name">
          <HeroTable
            heading="2️⃣ Name (Title) — Product Centric"
            id="check-name"
            colorClass="lite-blue-r"
            headers={["Pattern", "Good Example", "Weak Example"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: (
                  <code>
                    Product: <em>part</em> / <em>feature</em>: scenario: verification
                  </code>
                ),
                col2: (
                  <>
                    Retail: <em>page</em> <strong>Cart</strong> /{" "}
                    <em>feature</em> <strong>Quantity</strong>: add items to cart:
                    Total matches no.of items
                  </>
                ),
                col3: (
                  <ul aria-label="Weak check titles">
                    <li>Check Cart</li>
                    <li>Test quantity button</li>
                    <li>Verify it works</li>
                  </ul>
                ),
              },
              {
                col1: (
                  <code>
                    Product: module / function: <em>sub-module</em>: outcome
                  </code>
                ),
                col2: (
                  <>
                    Com: <em>module</em> <strong>Assessment</strong> /{" "}
                    <em>function</em> <strong>Edit</strong>: <em>sub-module</em>{" "}
                    <strong>Save</strong>: changes should persist to DB
                  </>
                ),
                col3: (
                  <ul aria-label="More weak titles">
                    <li>Assessment Test</li>
                    <li>Check Save Logic</li>
                    <li>Functionality test</li>
                  </ul>
                ),
              },
              {
                col1: (
                  <>
                    Product: Component: Feature: (<em>user role</em>): verification
                  </>
                ),
                col2: (
                  <>
                    Retail: <strong>Checkout</strong>: <strong>Promo code</strong> (user{" "}
                    <strong>Guest</strong>): apply 20% discount
                  </>
                ),
                col3: (
                  <ul aria-label="Generic weak titles">
                    <li>Login verification</li>
                    <li>Promo check</li>
                    <li>UI test</li>
                  </ul>
                ),
              },
              {
                col1: (
                  <><strong>POT™ Tip</strong>,
                  </>
                ),

                col2: (
                  <>Use the name as a address to the product and its features. It begins with the Product, moves through the Area and Feature, and concludes with the Scenario and Verification.bout the <strong>Functionality</strong>.</>
                ),
                col3: (
                  <>
                    There is no need to use Verify, Test, Check etc. in the Check Case name. that is wasted real estate. The check case's whole purpose is to verify and check the the functionality is not broken.
                  </>
                )
              }
            ]}
          />
        </section>

        <section aria-labelledby="check-steps">
          <HeroTable
            heading="3️⃣ Action Steps"
            id="check-steps"
            colorClass="lite-blue-r"
            headers={["Do", "Don’t"]}
            accessors={["col1", "col2"]}
            rows={[
              {
                col1: (
                  <>
                    <ol aria-label="Good check step pattern">
                      <li>
                        Login as <em>role</em> <strong>Admin</strong>
                      </li>
                      <li>
                        Go to <em>Url Path</em> <strong> /admin-settings</strong>
                      </li>
                      <li>
                        Go to <em>page</em> <strong>Settings</strong>
                        <br />
                        click <em>link gear</em> <strong>Settings</strong>
                      </li>
                      <li>
                        Type in <em>field</em> <strong>Search</strong> ={" "}
                        <code>"Srilu"</code>{" "}
                      </li>
                    </ol>
                  </>
                ),
                col2: (
                  <>
                    <ul aria-label="Common step mistakes">
                      <li>Use 'If/Else' or branching logic.</li>
                      <li>Combine multiple pages in one step.</li>
                      <li>Use vague labels like "Submit" if the button says "Save".</li>
                      <li>Rely on "standard" flow without breadcrumbs.</li>
                    </ul>
                  </>
                ),
              },
              {
                col1: (
                  <>
                    Use atomic actions and exact labels. Each step should be a single user movement.
                  </>
                ),
                col2: (
                  <>
                    Assume the user knows where the feature is hidden.
                  </>
                ),
              },
            ]}
          />
        </section>

        <section aria-labelledby="check-truth">
          <HeroTable
            heading="4️⃣ Expected Result (Product Truth)"
            id="check-truth"
            colorClass="lite-blue-r"
            headers={["The Truth (Success Criteria)", "Verification Type"]}
            accessors={["col1", "col2"]}
            rows={[
              {
                col1: (
                  <>
                    Banner <code>"Saved successfully"</code> appears;
                    record persists in table after refresh.
                  </>
                ),
                col2: (
                  <>Visual/Persistence</>
                ),
              },
              {
                col1: (
                  <>
                    Dashboard renders within <code>{" < "} 2s</code>;
                    Welcome message displays user's first name.
                  </>
                ),
                col2: (
                  <>Performance/Identity</>
                ),
              },
              {
                col1: (
                  <>
                    File <code>sales_Q4.csv</code> (~2.3 MB) saves to
                    Downloads with 15 columns.
                  </>
                ),
                col2: (
                  <>Data/Export</>
                ),
              },
            ]}
          />
        </section>

        <section aria-label="Micro-Templates">
          <HeroColumn
            allowHtml
            sanitizeHtml={(html) => DOMPurify.sanitize(html)}
            colorClass="blue"
            heading="5️⃣ Micro-Templates"
            qa={
              <section aria-label="Check Case – Templates">
                <b>Structured Name</b>
                <ul>
                  <li>
                    Product: Module / Feature: Scenario: Verification
                  </li>
                  <li>
                    Retail: Cart / Quantity: Increase Item: total should update accurately
                  </li>
                </ul>
                <b>Atomic Step</b>
                <ul>
                  <li>
                    Click <em>button</em> <strong>Add to Cart</strong> ➡️
                    Toast "Added" appears
                  </li>
                </ul>
                <b>Final Truth</b>
                <ul>
                  <li>
                    Expected: The <em>field</em> <strong>Total</strong> displays
                    calculated sum of items + 7% tax.
                  </li>
                </ul>
              </section>
            }
            pot={
              <section aria-label="POT™ Documentation Standards">
                <b>POT™ Standards</b>
                <ul>
                  <li>Document the <strong>Product Truth</strong>, not just requirements.</li>
                  <li>Use exact UI labels (Case/Punctuation matters).</li>
                  <li>Include <strong>SQL Setup</strong> for data-dependent checks.</li>
                  <li>
                    Avoid "Wait" steps; use "Wait until observable state."
                  </li>
                </ul>
              </section>
            }
          />
        </section>

        <CourseContent
          colorClass="course-color"
          heading="📋 Final Check Case Checklist"
          headingLevel="h3"
          id="check-final-checklist"
        >
          <section aria-labelledby="check-final-checklist">
            <ul>
              <li>
                ✅ <strong>Name</strong> is product-centric and ignores non-functional cycles.
              </li>
              <li>
                ✅ <strong>Steps</strong> are atomic, linear, and use exact UI labels.
              </li>
              <li>
                ✅ <strong>Setup</strong> (SQL/Data) is defined so the check is repeatable.
              </li>
              <li>
                ✅ <strong>Expected Result</strong> is observable, measurable, and definitive.
              </li>
              <li>✅ <strong>Actor</strong> (Role) is clearly identified at the start.</li>
            </ul>
          </section>
        </CourseContent>

        <Callout type="tip" title="⚡ POT™ Golden Rule" compact>
          A Check Case is the <strong>Source of Truth</strong>. Write it so
          an automation script can be authored from it without a single
          clarifying question.
        </Callout>

        <PrsnUttar
          heading="Elements of a Check Case"
          id="qa-elements-of-check"
          qaPairs={[
            {
              question: "Why Device/Browser is not covered in the Check Case name?",
              answer:
                "Device/Browser, URL, DB info are non-functional, transferable variables. Functionality remains the same across platforms. Context is handled by execution cycles, keeping the Check Case clean and durable.",
            },
            {
              question: "What makes a step 'atomic'?",
              answer:
                "An atomic step is a single user interaction (e.g., one click or one input). This makes the logic easy to follow and significantly easier to automate.",
            },
            {
              question: "How does the POT™ use 'Product Truth'?",
              answer:
                "Instead of verifying a requirement through assumptions, the POT documents the actual observable behavior. This serves as the definitive manual for how the product functions through its life.",
            },
            {
              question: "Why avoid 'If/Else' logic in steps?",
              answer:
                "Checks must be deterministic. If a feature has two paths, write two separate Check Cases. This ensures 100% clarity in pass/fail results.",
            },
            {
              question: "How do Action Steps support Automation Engineers?",
              answer:
                "By using exact UI labels and atomic movements, the POT provides a blueprint. Engineers can identify locators and write scripts without guessing the flow.",
            },
          ]}
        />
      </article >
    </>
  );
}

export default memo(ElementsCheatSheet);