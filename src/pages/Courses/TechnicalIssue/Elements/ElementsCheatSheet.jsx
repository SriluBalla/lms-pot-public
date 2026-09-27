import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import DOMPurify from "dompurify";
import { memo } from "react";

function ElementsCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-elements-core"
        label="🖨 Print 'Core Elements of an Issue'"
      />

      <article
        className="pcs-content"
        id="cheat-elements-core"
        aria-labelledby="elements-core-cheat-sheet"
      >
        <CourseContent
          colorClass="head-color"
          heading="🧭 Elements of an Issue — Core (Required) Cheat Sheet"
          headingLevel="h1"
          id="elements-core-cheat-sheet"
        ></CourseContent>

        <section aria-labelledby="core-elements-overview">
          <HeroTable
            heading="1️⃣ Core Elements at a Glance"
            id="core-elements-overview"
            colorClass="lite-blue-r"
            headers={["Element", "What to Include", "Why It Matters"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: "Name (Title)",
                col2: "Product + scope (Device/Browser/Env) + location + feature + problem / expected",
                col3: "Acts like an address—instantly points to where/what/how.",
              },
              {
                col1: "Steps to Reproduce",
                col2: "Numbered, single-action steps with real labels; include brief expected checks inline",
                col3: "Makes reproduction and verification consistent for anyone.",
              },
              {
                col1: "Expected vs. Actual",
                col2: "Expected = success criteria. Actual = verbatim reality (messages, timing, logs, env)",
                col3: "Removes guesswork; speeds diagnosis and validation.",
              },
            ]}
          />
        </section>

        <section aria-labelledby="core-name">
          <HeroTable
            heading="2️⃣ Name (Title)"
            id="core-name"
            colorClass="lite-blue-r"
            headers={["Pattern", "Good Example", "Weak Example"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: (
                  <code>
                    Product: (Device / Browser / Env): <em>part</em> /{" "}
                    <em>feature</em>: issue / expected
                  </code>
                ),
                col2: (
                  <>
                    Retail: Web (Chrome): <em>page</em> <strong>Cart</strong> /{" "}
                    <em>feature</em> <strong>Quantity</strong>: skips values /
                    should increase by 1
                  </>
                ),
                col3: (
                  <ul aria-label="Weak title examples">
                    <li>Error</li>
                    <li>Page not working</li>
                    <li>Not working as expected</li>
                  </ul>
                ),
              },
              {
                col1: (
                  <code>
                    Product: module / function: <em>sub-module</em>: issue /
                    expected
                  </code>
                ),
                col2: (
                  <>
                    Com: Web: <em>module</em> <strong>Assessment</strong> /{" "}
                    <em>function</em> <strong>Edit</strong>: <em>sub-module</em>{" "}
                    <strong>Save</strong>: crashes / should persist and show{" "}
                    <code>Saved successfully</code>
                  </>
                ),
                col3: (
                  <ul aria-label="More weak titles">
                    <li>Button broken</li>
                    <li>Bug in module</li>
                    <li>Slow loading</li>
                  </ul>
                ),
              },
              {
                col1: (
                  <code>
                    Product: Component / Feature: (<em>user</em>) (<em>data</em>
                    ): issue / expected
                  </code>
                ),
                col2: (
                  <>
                    Retail: iOS: <em>component</em> <strong>Checkout</strong>:{" "}
                    <em>feature</em> <strong>Promo code</strong> (user{" "}
                    <strong>Guest</strong>) (data <code>SUMMER20</code>): valid
                    code rejected / should apply 20% discount
                  </>
                ),
                col3: (
                  <ul aria-label="Generic weak titles">
                    <li>Login problem</li>
                    <li>Data issue</li>
                    <li>UI glitch</li>
                  </ul>
                ),
              },
              {
                col1: <strong>Tips</strong>,
                col2: (
                  <>
                    Lead with <strong>Product</strong> (abbreviations are
                    recommended). Prefer nouns over sentences. Include scope
                    only if relevant.
                  </>
                ),
                col3: (
                  <>Avoid conversational titles and missing location/feature.</>
                ),
              },
            ]}
          />
        </section>

        <section aria-labelledby="core-steps">
          <HeroTable
            heading="3️⃣ Steps to Reproduce"
            id="core-steps"
            colorClass="lite-blue-r"
            headers={["Do", "Don’t"]}
            accessors={["col1", "col2"]}
            rows={[
              {
                col1: (
                  <>
                    <ol aria-label="Good step pattern">
                      <li>
                        Go to <code>https://app.example.com</code> and sign in
                        as <em>role</em> <strong>Standard User</strong>
                      </li>
                      <li>
                        Open <em>page</em> <strong>Cart</strong> &nbsp;→&nbsp;
                        click <em>button</em> <strong>Add to Cart</strong>
                      </li>
                      <li>
                        Change <em>field</em> <strong>Quantity</strong> to{" "}
                        <code>2</code>{" "}
                        <span style={{ fontWeight: 600 }}>
                          &nbsp;=&gt;&nbsp;
                        </span>{" "}
                        <em>field</em> <strong>Quantity</strong> shows{" "}
                        <code>2</code>
                      </li>
                    </ol>
                  </>
                ),
                col2: (
                  <>
                    <ul aria-label="Common step mistakes">
                      <li>Click around until the error appears.</li>
                      <li>Do the usual flow</li>
                      <li>Combine multiple actions in one step</li>
                      <li>Use generic labels like “button” with no name</li>
                    </ul>
                  </>
                ),
              },
              {
                col1: (
                  <>
                    Use exact UI labels (<em>button</em> <strong>Save</strong>,{" "}
                    <em>link</em> <strong>Continue</strong>, <em>field</em>{" "}
                    <strong>Email</strong>) and keep naming consistent.
                  </>
                ),
                col2: (
                  <>
                    Skip data/environment. Omit expected checks. Change labels
                    mid-flow.
                  </>
                ),
              },
            ]}
          />
        </section>

        <section aria-labelledby="core-evA">
          <HeroTable
            heading="4️⃣ Expected Result vs. Actual Result"
            id="core-evA"
            colorClass="lite-blue-r"
            headers={["Expected (define success)", "Actual (record reality)"]}
            accessors={["col1", "col2"]}
            rows={[
              {
                col1: (
                  <>
                    After clicking <em>button</em> <strong>Save</strong>{" "}
                    <span style={{ fontWeight: 600 }}>=&gt;</span> banner{" "}
                    <code>Saved successfully</code>; form persists
                  </>
                ),
                col2: (
                  <>
                    Clicking <em>button</em> <strong>Save</strong> shows spinner{" "}
                    <code>&gt; 15s</code>; no banner; values not saved (Chrome
                    118 / Windows 11)
                  </>
                ),
              },
              {
                col1: (
                  <>
                    <em>page</em> <strong>Reports</strong> loads {" < "}2s;
                    filters at left; table shows last 30 days
                  </>
                ),
                col2: (
                  <>
                    <em>page</em> <strong>Reports</strong> takes 12–15s on 200
                    Mbps; empty table on first render
                  </>
                ),
              },
              {
                col1: (
                  <>
                    Click <em>link</em> <strong>Download Report</strong>{" "}
                    <span style={{ fontWeight: 600 }}>=&gt;</span> saves{" "}
                    <code>sales_Q4.csv</code> to Downloads (~2.3&nbsp;MB)
                  </>
                ),
                col2: (
                  <>
                    Click <em>link</em> <strong>Download Report</strong> does
                    nothing; console: <code>Missing export parameters</code>
                  </>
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
              <section aria-label="Micro-Templates – Examples">
                <b>Title</b>
                <ul>
                  <li>
                    Product: (Device / Browser / Env): page/part / feature:
                    issue / expected
                  </li>
                  <li>
                    Retail: Web (Chrome): page Cart / feature Quantity: skips
                    values / should increase by 1
                  </li>
                </ul>
                <b>Step with inline expected</b>
                <ul>
                  <li>
                    Change <em>field</em> <strong>Quantity</strong> to 2 ➡️{" "}
                    <em>field</em> <strong>Quantity</strong> shows 2
                  </li>
                </ul>
                <b>Expected vs. Actual (side by side)</b>
                <ul>
                  <li>
                    Expected: Click <em>button</em> <strong>Save</strong>{" "}
                    <code>{`=>`}</code> banner "Saved successfully"; form
                    persists.
                  </li>
                  <li>
                    Actual: Click <em>button</em> <strong>Save</strong>{" "}
                    <code>{`=>`}</code> spinner (more than) 15s; no banner;
                    values not saved.
                  </li>
                </ul>
              </section>
            }
            pot={
              <section aria-label="Context & Evidence">
                <b>Context & Evidence</b>
                <ul>
                  <li>Quote messages exactly (case/punctuation).</li>
                  <li>Add timestamps and environment when relevant.</li>
                  <li>Attach screenshots/videos/logs as supporting proof.</li>
                  <li>
                    If Expected is unclear, add a{" "}
                    <strong>Suggested Result</strong> or a{" "}
                    <strong>Question</strong>.
                  </li>
                </ul>
              </section>
            }
          />
        </section>

        <CourseContent
          colorClass="lite-blue-r"
          heading="📋 Final Core Checklist"
          headingLevel="h3"
          id="core-final-checklist"
        >
          <section aria-labelledby="core-final-checklist">
            <ul>
              <li>
                ✅ <strong>Name</strong> follows the address pattern (includes
                scope/location/feature).
              </li>
              <li>
                ✅ <strong>Steps</strong> are numbered, single-action, and use
                exact labels.
              </li>
              <li>
                ✅ Inline <code>=&gt;</code> or ➡️ expected checks appear where
                helpful.
              </li>
              <li>
                ✅ <strong>Expected</strong> defines success;{" "}
                <strong>Actual</strong> records reality verbatim (with
                env/timestamps where relevant).
              </li>
              <li>✅ Evidence (screens, logs) attached as needed.</li>
            </ul>
          </section>
        </CourseContent>
        <Callout type="tip" title="⚡ Golden Rule" compact>
          An issue’s <strong>Name, Steps, and Expected vs. Actual</strong> are
          the minimum bar. Write them so anyone—developer, tester, or PM—can
          understand, reproduce, and verify the fix without guessing.
        </Callout>

        <PrsnUttar
          heading="Elements of an Issue"
          id="qa-elements-of-issue"
          qaPairs={[
            {
              question: "What are the core elements of an issue?",
              answer:
                "The minimum required elements are: Name (Title), Steps to Reproduce, and Expected vs. Actual Results. Together, they provide identity, reproducibility, and clarity.",
            },
            {
              question: "Why is a clear Name important?",
              answer:
                "A well-structured title acts like an address. It immediately tells the reader which product, feature, and problem is involved, making searching and triaging easier.",
            },
            {
              question: "What makes good Steps to Reproduce?",
              answer:
                "Numbered, single-action steps that use exact UI labels. Inline expected results (➡️) help confirm progress. Clear steps reduce ambiguity and ensure consistent verification.",
            },
            {
              question: "Why document both Expected and Actual results?",
              answer:
                "Expected defines success criteria. Actual captures verbatim reality, including error messages, timing, or environment. Pairing them removes guesswork and speeds diagnosis.",
            },
            {
              question: "What if the Expected Result is unclear?",
              answer:
                "Provide a Suggested Result (your best evidence-based proposal) or a Question (a request for clarification). Label them clearly so triage knows it’s not authoritative yet.",
            },
            {
              question: "How can attachments help?",
              answer:
                "Supporting elements like screenshots, logs, or data provide evidence and context. They strengthen the report but do not replace the core elements.",
            },
            {
              question: "What’s the golden rule of issue reporting?",
              answer:
                "An issue’s Name, Steps, and Expected vs. Actual must be written so anyone—developer, tester, or product manager—can reproduce and verify the fix without guessing.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(ElementsCheatSheet);
