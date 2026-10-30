import { memo } from "react";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";

function ExpectedResult() {
  const qaPairs = [
    {
      question: "Why write an Expected Result at all?",
      answer:
        "It defines the concrete standard for comparison. Without it, reviewers must guess the “right” behavior, slowing triage and risking misclassification.",
    },
    {
      question: "What makes a strong Expected Result?",
      answer:
        "Concise, specific, and testable language that states the intended, observable outcome (what appears, where, and under which conditions).",
    },
    {
      question: "How does it help new and experienced team members?",
      answer:
        "New teammates avoid assumptions and ramp faster; experienced teammates get a precise checkpoint to verify behavior without context-switching.",
    },
    {
      question: "Where should I place the Expected Result?",
      answer:
        "Either inline next to the action using => for quick checkpoints, or as a short checklist at the end for broader contracts.",
    },
    {
      question: "How do I avoid vague expectations?",
      answer:
        "Replace generic phrases like “works” or “loads” with observable criteria: text shown, element state, URL, timing, counts, or file details.",
    },
    {
      question:
        "How does a clear Expected Result improve triage and prioritization?",
      answer:
        "It clarifies the gap from intended behavior, helping teams judge severity and impact accurately and choose the right next steps.",
    },
    {
      question: "What if the current expectation is wrong or incomplete?",
      answer:
        "Document your best understanding and link the source of truth. Subject-matter experts can refine it, improving accuracy for everyone.",
    },
    {
      question: "How does it streamline verification later?",
      answer:
        "It defines what success looks like, so re-testing is straightforward: verify each stated outcome and close with confidence.",
    },
    {
      question: "What should I include when timing or performance matters?",
      answer:
        "Measurable thresholds (e.g., loads within 2 seconds, sends a confirmation within 5 minutes) so results are objectively verifiable.",
    },
    {
      question:
        "How should an Expected Result describe backend database persistence when the UI passes?",
      answer:
        "State both the user-facing checkpoint and the database row state: 'UI shows order confirmation modal with Order ID #1042; database table orders inserts matching row with status=PENDING_FULFILLMENT and user_id=88.'",
    },
    {
      question:
        "What is the best way to formulate Expected Results for asynchronous event-driven processes?",
      answer:
        "Specify the triggering event, the intermediate state, and the terminal timeout: 'Publishing message to queue updates status badge to In Progress within 2 seconds; background worker transitions state to Complete within 15 seconds.'",
    },
    {
      question:
        "How should Expected Results handle multi-locale currency rounding or tax calculations?",
      answer:
        "State the exact mathematical calculation and localized formatting rule: 'Subtotal $100.00 + 8.25% Texas state tax displays as $108.25; Euro locale displays as €108,25 with comma decimal separator.'",
    },
    {
      question:
        "How do you define an Expected Result when third-party sandbox webhooks are delayed?",
      answer:
        "Define the retry window and fallback handling: 'If Stripe webhook response is delayed beyond 5 seconds, UI displays processing banner and polls endpoint /api/payment-status every 2 seconds up to 3 attempts before displaying status.'",
    },
  ];

  return (
    <>
      {/* Module Title */}
      <Heading
        heading="Expected Results"
        headingLevel="h2"
        id="expected-results-head"
      />

      {/* Intro Narrative */}
      <CourseContent id="expected-results" colorClass="lite-blue">
        <p>
          Documenting the <strong>Expected Result</strong> is essential. It
          provides a concrete standard to compare against the application’s{" "}
          <strong>Actual Result</strong>, so anyone — new or seasoned team
          members — can quickly judge whether behavior truly deviates from the
          intended functionality.
        </p>

        <p>
          Clear expectations help new developers ramp up without assumptions and
          give experienced developers and product owners a precise checkpoint.
          When expectations are wrong or unclear, subject-matter experts can
          correct them, improving documentation accuracy.
        </p>

        <p>
          Without a well-defined expected result, reviewers must infer the
          “right” behavior, slowing triage and risking misclassification. Clear,
          testable expectations prevent misaligned fixes and streamline
          verification when it’s time to re-test the change.
        </p>

        <p>
          In short: the <strong>Expected Result</strong> states the intended,
          observable outcome. Keep it concise, specific, and testable — the
          yardstick against which the <strong>Actual</strong> is measured.
        </p>
      </CourseContent>

      {/* Why Expected Results Matter */}
      <CourseContent
        heading="Why Expected Results Matter"
        headingLevel="h3"
        id="why-expected-results-matter"
        colorClass="lite-blue-r"
      >
        <section>
          <Heading
            heading="Benefits of Documenting the Expected Result"
            headingLevel="h4"
            id="benefits-expected-result"
          />
          <ul>
            <li>
              <strong>Provides a clear benchmark:</strong> defines correct
              functionality and reduces guesswork.
            </li>
            <li>
              <strong>Supports new team members:</strong> removes ambiguity for
              colleagues unfamiliar with the product.
            </li>
            <li>
              <strong>Validates reported issues:</strong> confirms whether
              behavior deviates from intended outcomes.
            </li>
            <li>
              <strong>Encourages collaboration:</strong> experts can refine
              expectations and improve accuracy.
            </li>
            <li>
              <strong>Improves prioritization:</strong> clarifies severity and
              impact for triage.
            </li>
            <li>
              <strong>Prevents misaligned fixes:</strong> avoids guessing the
              desired outcome and shipping the wrong solution.
            </li>
            <li>
              <strong>Streamlines verification:</strong> makes re-testing faster
              by defining what success looks like.
            </li>
          </ul>

          <Callout type="note" title="Pair with Actual → Expected ✍️" compact>
            Keep the <em>Expected</em> next to the step or list it at the end as
            a short checklist. Example:{" "}
            <code>
              Click <strong>Save</strong> =&gt; Green “Saved” toast appears;
              record persists in the list
            </code>
            .
          </Callout>
        </section>
      </CourseContent>

      {/* Common Drawbacks */}
      <CourseContent
        colorClass="lite-blue"
        heading="Common Drawbacks in Documenting Expected Results"
        headingLevel="h3"
        id="drawbacks-expected-results"
      >
        <section aria-labelledby="drawbacks-expected-results">
          <p>
            Avoid vague or overly general descriptions. Here are unclear
            statements, why they’re weak, and better replacements.
          </p>

          <ul>
            <li>
              <strong>“Functions as expected”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> there is
                  no detail about what “expected” means.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “After login,
                  the dashboard shows the user’s name, recent transactions, and
                  a menu with links to Home, Orders, and Settings.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Error should not happen”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> it is too
                  broad to verify.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “Clicking{" "}
                  <em>button</em> <strong>Save</strong> refreshes the Profile
                  page; the updated information appears.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Page loads”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> there is
                  no content or timing criteria.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “Reports page
                  loads within 2 seconds, with filters on the left and a results
                  table showing records for the last 30 days.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Application starts working”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> there is
                  no success criteria.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “After
                  submitting credentials, the home page shows a welcome message,
                  notification count, and a quick-access toolbar.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Order is placed successfully”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> it lacks
                  user-visible proof.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “A
                  confirmation page appears with an Order ID and delivery
                  estimate; a confirmation email is sent.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Order is reaching OMS”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> it has no
                  verification point.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “Order appears
                  in the OMS with status ‘Pending Fulfillment’ within 15 seconds
                  of checkout.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Should be able to download the attachment”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> it is
                  missing file and success criteria.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “Clicking
                  button ‘Download Report’ saves{" "}
                  <code>sales_report_Q4.pdf</code> to the default Downloads
                  folder (~2.3 MB).”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Report is generated”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> there is
                  no format or fields.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “System
                  generates a CSV with columns: Order ID, Date, Customer Name,
                  Status, Total.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Form is submitted”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> it is
                  missing post-submit behavior.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “A green
                  banner reads ‘Request submitted successfully,’ and the form
                  clears.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Search works”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> has no
                  defined success criteria.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “Searching
                  ‘Laptop’ returns results sorted by relevance, with the term
                  highlighted in titles.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Notification is sent”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> it is
                  missing type, content, channel, timing.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “A push
                  notification ‘Order Shipped’ is delivered within 5 minutes of
                  the status update.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Image displays correctly”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> it is
                  ambiguous — no criteria.
                </li>
                <li>
                  <strong className="anno-green">Better:</strong> “Product image
                  renders at 800×600 without distortion, blur, or cropping.”
                </li>
              </ul>
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Recommended Examples */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="Recommended Examples of Expected Results"
        headingLevel="h3"
        id="expected-results-examples"
      >
        <section>
          <ol>
            <li>
              A new browser <em>tab</em> opens and loads{" "}
              <code>https://example.com</code>.
            </li>
            <li>
              The previous message does not appear; the user can click and
              interact with any part of the page without restrictions.
            </li>
            <li>All questions appear exactly as configured in the system.</li>
            <li>
              Both <em>options</em> are selectable; the user can toggle them
              on/off.
            </li>
            <li>
              For all the required questions not attempted <code>{`==>,`}</code>{" "}
              an error reads <code>This is required</code>.
            </li>
            <li>
              The <em>button</em> reads <strong>Submit Data</strong>.
            </li>
            <li>
              The <em>button</em> <strong>Continue</strong> appears directly
              below the content section.
            </li>
            <li>
              If HTML tags were configured, only the intended formatting appears
              (no raw tags).
            </li>
            <li>
              The page content remains unchanged and a message appears at the
              top.
            </li>
            <li>No item is pre-selected by default.</li>
            <li>The highest configured amount is selected by default.</li>
            <li>The assessment displays no scroll bar.</li>
            <li>
              Quicklinks are clickable and navigate to their configured
              destinations.
            </li>
            <li>
              Clicking <code>Save</code> does not automatically advance to the
              next step.
            </li>
            <li>
              A <em>confirmation banner</em> reads <strong>Saved</strong> for ~3
              seconds.
            </li>
            <li>The recent image appears as configured.</li>
            <li>
              A new browser window opens and displays the correct landing page.
            </li>
            <li>
              The current tab navigates to <strong>/target-path</strong> (no new
              tabs open).
            </li>
            <li>
              The URL begins with <strong>https://</strong> indicating a secure
              connection.
            </li>
            <li>
              After clicking the <em>link</em> <strong>Dashboard</strong>, the
              browser redirects to the dashboard within 3 seconds.
            </li>
            <li>
              Clicking the <em>button</em> <strong>Back</strong> returns the
              user to the previous page.
            </li>
            <li>
              Clicking an <em>anchor link</em> scrolls smoothly to the specified
              section without reloading.
            </li>
            <li>
              Clicking the <em>link</em> downloads <strong>filename.pdf</strong>
              .
            </li>
            <li>
              The link opens in a new tab and loads url{" "}
              <code>
                {" "}
                <strong>https://example.com </strong>
              </code>
              .
            </li>
            <li>
              The opened tab displays the heading{" "}
              <strong>Welcome to My Page</strong> at the top.
            </li>
            <li>
              The browser tab <em>title</em> displays{" "}
              <strong>Application Portal</strong>.
            </li>
            <li>
              The loaded URL includes the parameter <strong>?user=123</strong>.
            </li>
            <li>
              Clicking a disabled link does not open a new tab or navigate away.
            </li>
            <li>
              The page in the new tab fully loads within 2 seconds on broadband.
            </li>
            <li>The loaded page displays text in English.</li>
          </ol>

          <Callout
            type="info"
            title="Write Expected Results That Stick"
            compact
          >
            <ul>
              <li>
                Be observable: what the user sees/gets (text, UI state, URL).
              </li>
              <li>Be measurable: timing, counts, size, exact wording.</li>
              <li>
                Be precise: name the element (Button/Link/Field) and location.
              </li>
              <li>
                Be singular: one outcome per line; avoid compound expectations.
              </li>
              <li>Be consistent: mirror patterns used in similar features.</li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      {/* Inquiry-Driven Dialogue */}
      <PrsnUttar
        heading="Expected Results"
        id="qa-expected-results"
        data-testid="qa-expected-results"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ExpectedResult);