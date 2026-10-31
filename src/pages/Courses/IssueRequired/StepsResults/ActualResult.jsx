import { memo } from "react";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";

function ActualResult() {
  const qaPairs = [
    {
      question: "Why capture the Actual Result right away?",
      answer:
        "Context switching makes details easy to forget. Writing what you observe in the moment preserves accuracy and prevents loss of critical information.",
    },
    {
      question: "How do Actual Results support diagnosis?",
      answer:
        "They give developers concrete symptoms, error messages, and UI behavior. These specifics act as root-cause clues and reduce time spent guessing.",
    },
    {
      question: "Why note changes over time?",
      answer:
        "Issues can evolve into different failures. Recording how behavior shifts helps track progression and improves accuracy of analysis.",
    },
    {
      question: "What strengthens an Actual Result?",
      answer:
        "Use verbatim error messages, add timestamps when relevant, attach screenshots/videos/logs, and include environment details like browser, OS, or device.",
    },
    {
      question: "What should you avoid when writing Actual Results?",
      answer:
        "Do not hypothesize causes. Keep observations neutral and reproducible. Save analysis for a separate note or discussion.",
    },
    {
      question:
        "How do Actual Results help with walkthroughs and handoffs?",
      answer:
        "A clear written record refreshes the reporter’s memory and allows teammates or assignees to reproduce and investigate the issue without relying on the original reporter.",
    },
    {
      question:
        "Why are vague phrases like 'doesn’t work' or 'UI glitch' harmful?",
      answer:
        "They provide no actionable detail. Instead, describe the exact failure — for example, 'Clicking Export to CSV does nothing; console shows Missing export parameters.'",
    },
    {
      question: "How do Actual Results help with re-testing?",
      answer:
        "Past Actual Results define what was broken before. They become a baseline to confirm the issue no longer appears after a fix.",
    },
    {
      question:
        "What should be recorded when the UI displays success but the backend fails silently?",
      answer:
        "Document both system layers explicitly in the Actual Result: 'UI displays green toast stating Order Submitted, but network request to /api/v2/orders returns 502 Bad Gateway and database orders table shows no new record created.' This exposes a Blind Pass immediately.",
    },
    {
      question:
        "How should an actual result be documented when an error occurs only after prolonged network latency?",
      answer:
        "Include the elapsed time and network state: 'After clicking Checkout on simulated 3G network, button remains in loading state for 45 seconds before rendering an unhandled Gateway Timeout modal; no auto-retry is triggered.'",
    },
    {
      question:
        "Should raw customer PII or auth headers be pasted into the Actual Result section?",
      answer:
        "Never paste live customer passwords, full credit card numbers, or production JWTs. Redact tokens (e.g., Bearer eyJhbGciOi...) and replace private customer emails with test account aliases while keeping the JSON schema and status codes intact.",
    },
    {
      question:
        "How do you document an actual result that changes between consecutive test runs?",
      answer:
        "Log the sequence of observations with run counts: 'Attempt 1-3: Clicking Submit throws 500 Internal Server Error. Attempt 4: Clicking Submit renders infinite spinner with no console output. Attempt 5: Page crashes with Out of Memory error.' This alerts engineering to a resource leak or race condition.",
    },
  ];

  return (
    <>
      {/* Module Title */}
      <Heading
        headingLevel="h2"
        id="actual-vs-expected-head"
        data-testid="actual-vs-expected-head"
        heading="Actual Result, Expected Result"
      />

      {/* Intro Narrative */}
      <CourseContent
        id="actual-vs-expected"
        data-testid="actual-vs-expected"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/elements/ActualResult.png"
        imageAlt="Actual Result, Expected Result"
      >
        <p>
          In many issue tickets, the actual and expected results are omitted,
          incomplete, or included only in part. Sometimes only the actual result
          is written, assuming readers will know the expected behavior. Other
          times only the expected result is provided, assuming readers will
          observe the actual result while following the steps. This lack of
          detail leads to misunderstandings and makes it harder to grasp the
          issue or validate the fix.
        </p>
        <p>
          <strong>💡 Always include both.</strong> Pair Actual and Expected
          either per step (inline with <code>=&gt;</code>) or in a short section
          at the end. If the expected behavior is documented elsewhere, link it.
        </p>
      </CourseContent>

      {/* Actual Results Section */}
      <Heading
        heading="Actual Results"
        headingLevel="h2"
        id="actual-results-head"
        data-testid="actual-results-head"
      />

      {/* Narrative & Benefits */}
      <CourseContent
        id="actual-result"
        data-testid="actual-result"
        colorClass="lite-blue-r"
      >
        <section aria-labelledby="actual-results-head">
          <p>
            Documenting the <strong>Actual Result</strong> provides immediate
            value for developers and anyone familiar with the product by giving
            concrete symptoms and potential clues toward root causes. Even if
            the behavior is temporary or not the primary focus, record it.
          </p>

          <p>
            Sometimes the behavior that led to an issue self-resolves and the
            application begins to function as expected. Keeping a description of
            the initial behavior creates a historical record of what occurred
            when the issue was first observed.
          </p>

          <p>
            The actual result may also evolve into a different, unintended
            behavior. Capturing these changes over time reveals patterns and
            supports accurate diagnosis.
          </p>

          <p>
            Because we juggle multiple tasks and products, relying on memory is
            risky. Writing observations as they happen reduces cognitive load
            and preserves critical details.
          </p>

          <p>
            When the reporter is later asked to walk through the issue, the
            documented record quickly refreshes context. If the reporter is
            unavailable, any teammate — especially the assignee — can understand,
            reproduce, and investigate the issue from the record alone.
          </p>

          <Heading
            heading="Why Documenting the Actual Result Matters"
            headingLevel="h3"
            id="why-actual-result-matters"
          />

          <ul aria-label="Benefits of documenting actual results">
            <li>
              <strong>Explain current behavior:</strong> describe how the
              feature behaves now (not how it should).
            </li>
            <li>
              <strong>Reduce reliance on memory:</strong>
              <ul>
                <li>Context switching makes details easy to forget later.</li>
                <li>Writing in the moment preserves accuracy.</li>
              </ul>
            </li>
            <li>
              <strong>Capture Actual Behavior:</strong> Document the actual
              result — even if temporary — to give developers concrete symptoms
              and clues toward root causes.
            </li>
            <li>
              <strong>Preserve first observation:</strong> record what you saw
              initially to maintain a reliable history — even if it later
              self-resolves.
            </li>
            <li>
              <strong>Track evolution:</strong> note how the behavior changes
              over time; progression can reveal patterns.
            </li>
            <li>
              <strong>Support walkthroughs:</strong> refreshes the reporter’s
              memory and enables clear demonstrations.
            </li>
            <li>
              <strong>Enable handoffs:</strong> anyone can reproduce and
              investigate without the original reporter.
            </li>
            <li>
              <strong>Improve developer efficiency:</strong> specifics reduce
              guesswork and accelerate fixes.
            </li>
            <li>
              <strong>Aid regression testing:</strong> past actual results help
              confirm the issue does not reappear.
            </li>
          </ul>

          <Callout type="tip" title="Actual Result" compact>
            What you write today may be the only record someone has tomorrow to
            understand what went wrong.
          </Callout>

          <ul aria-label="More advantages of capturing actual results">
            <li>
              <strong>Root-cause clues:</strong> the actual result can point to
              likely causes, especially when you also note UI behavior and
              related components (DB, API, etc.).
            </li>
            <li>
              <strong>Historical reference:</strong> even if behavior is
              temporary or self-corrects, recording it preserves the first
              occurrence for future analysis.
            </li>
            <li>
              <strong>Change tracking:</strong> behavior can shift into a
              different failure; capturing changes reveals progression.
            </li>
            <li>
              <strong>Supports walkthroughs:</strong> a clear record quickly
              refreshes the reporter’s memory when asked to re-demonstrate.
            </li>
            <li>
              <strong>Training &amp; onboarding:</strong> real examples help new
              and experienced team members learn product quirks and failure
              patterns.
            </li>
          </ul>

          <Callout type="danger" title="Do not assume anything 🧪" compact>
            Avoid hypothesizing causes in <strong>Actual Result</strong>. Keep
            the observation neutral and reproducible; place analysis in a
            separate note.
          </Callout>

          <Heading
            heading="Tips for Capturing High-Quality Actual Results"
            headingLevel="h3"
            id="tips-quality-actual-results"
          />
          <ul aria-label="Tips for quality actual results">
            <li>
              Record error messages verbatim, including punctuation and
              capitalization.
            </li>
            <li>
              Add timestamps when relevant (e.g., “Occurs after 30 seconds of
              inactivity”).
            </li>
            <li>Attach screenshots, videos, or logs as supporting evidence.</li>
            <li>
              Note environment details (browser/OS version, network conditions,
              device).
            </li>
            <li>
              Be specific — replace “didn’t work” with “Clicked{" "}
              <strong>button</strong> <strong>Save</strong> → spinner displayed;
              no confirmation message; changes not saved.”
            </li>
          </ul>

          <blockquote>
            “Your future self — and your teammates — will thank you for the
            details you write down today.”
          </blockquote>
        </section>
      </CourseContent>

      {/* Common Drawbacks */}
      <CourseContent
        colorClass="lite-blue"
        heading="Common Drawbacks in Documenting Actual Results"
        headingLevel="h3"
        id="actual-result-drawbacks"
        data-testid="actual-result-drawbacks"
      >
        <section>
          <p>
            Avoid vague or uninformative descriptions. Here are commonly used,
            but ineffective, ways to document actual results — and better
            alternatives.
          </p>

          <ul aria-label="Common drawbacks with better alternatives">
            <li>
              <strong>“Not functioning as expected”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> doesn’t say{" "}
                  <strong>what</strong> is wrong or <strong>how</strong>.
                </li>
                <li>
                  <strong>Better:</strong> “On the Payment page, after clicking{" "}
                  <strong>Submit</strong>, the loading spinner never completes
                  and the payment is not processed.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Error is happening”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> no type, message, or location.
                </li>
                <li>
                  <strong>Better:</strong> “When saving a profile, the console
                  shows <code>500 Internal Server Error</code>, and the UI
                  displays ‘Unable to save your changes.’ Occurs in Chrome 118
                  on Windows 11.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Undesired behavior is happening”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> could mean anything — from a
                  crash to slowness.
                </li>
                <li>
                  <strong>Better:</strong> “When the viewport width drops below
                  800px, the navigation menu overlaps the page title instead of
                  collapsing into the mobile menu.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Doesn’t work”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> no subject or mechanism.
                </li>
                <li>
                  <strong>Better:</strong> “On the Reports page, clicking
                  ‘Export to CSV’ does nothing; console shows ‘Missing export
                  parameters’.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Crashes sometimes”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> “sometimes” isn’t actionable.
                </li>
                <li>
                  <strong>Better:</strong> “Uploading an image &gt; 5MB in
                  Profile Settings crashes the app 3/5 attempts.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Slow performance”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> subjective; no timing.
                </li>
                <li>
                  <strong>Better:</strong> “Dashboard load takes 12–15 seconds
                  on a 200 Mbps connection; expected &lt; 3 seconds.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“UI glitch”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> non-specific umbrella term.
                </li>
                <li>
                  <strong>Better:</strong> “In Safari 16.5 on macOS Ventura, the
                  header dropdown flickers on hover and is hard to select.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Invalid output”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> “invalid” doesn’t say how.
                </li>
                <li>
                  <strong>Better:</strong> “California sales tax calculated at
                  5% instead of 7.25%.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Looks wrong”</strong>
              <ul>
                <li>
                  <strong>Why it’s weak:</strong> no actionable detail.
                </li>
                <li>
                  <strong>Better:</strong> “On the About Us page, the logo is
                  stretched ~20% horizontally versus its standard aspect ratio.”
                </li>
              </ul>
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Recommended Examples */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="Recommended Examples of Actual Results"
        headingLevel="h3"
        id="actual-result-examples"
        data-testid="actual-result-examples"
      >
        <section>
          <ul aria-label="Recommended actual result examples">
            <li>
              <strong>No response on action:</strong> clicking the button does
              nothing.
            </li>
            <li>
              <strong>Save flow stalls:</strong> <strong>Save</strong> is
              clickable, but the next step never loads.
            </li>
            <li>
              <strong>Error message:</strong> UI shows{" "}
              <code>“404 Page Not Found”</code>.
            </li>
            <li>
              <strong>Incorrect text:</strong> displays{" "}
              <code>This is so ugly</code>.
            </li>
            <li>
              <strong>Wrong image:</strong> displays an incorrect image.
            </li>
            <li>
              <strong>Incomplete report:</strong> report renders with{" "}
              <code>incomplete text</code>.
            </li>
            <li>
              <strong>Unexpected redirect:</strong> navigates to{" "}
              <code>/error</code> instead of the intended page.
            </li>
            <li>
              <strong>Data loss:</strong> form fields clear after clicking{" "}
              <strong>Submit</strong>.
            </li>
            <li>
              <strong>Repeated loading:</strong> page refreshes continuously and
              never advances.
            </li>
            <li>
              <strong>Download not triggered:</strong> clicking{" "}
              <strong>Download</strong> doesn’t start a file download.
            </li>
            <li>
              <strong>Misaligned layout:</strong> elements appear shifted,
              overlapping, or clipped.
            </li>
            <li>
              <strong>Broken link:</strong> clicking the link opens a blank
              page.
            </li>
            <li>
              <strong>Slow response:</strong> page takes &gt; 15 seconds to
              load.
            </li>
            <li>
              <strong>Missing element:</strong> the expected{" "}
              <strong>Submit</strong> button isn’t visible.
            </li>
            <li>
              <strong>Incorrect calculation:</strong> total shows{" "}
              <strong>$105</strong> instead of <strong>$100</strong>.
            </li>
            <li>
              <strong>Partial rendering:</strong> only half the content loads;
              other sections are blank.
            </li>
            <li>
              <strong>Unexpected pop-up:</strong> a dialog with{" "}
              <code>Session Expired</code> appears without prior inactivity.
            </li>
            <li>
              <strong>Audio issue:</strong> clicking Play produces no sound.
            </li>
            <li>
              <strong>Video issue:</strong> video loads but remains on the first
              frame.
            </li>
            <li>
              <strong>Incorrect language:</strong> page loads in{" "}
              <strong>French</strong> instead of <strong>English</strong>.
            </li>
          </ul>
        </section>

        <Callout type="tip" title="Sample Actual Result" compact>
          <ul>
            <li>Nothing happens.</li>
            <li>Page is frozen; not responding.</li>
            <li>
              <strong>Save</strong> is clickable, but the next step does not
              load.
            </li>
            <li>
              Error message appears: <code>404 Page Not Found</code>.
            </li>
            <li>
              Text displays: <code>This is so ugly</code>.
            </li>
            <li>Report renders incomplete text.</li>
          </ul>
        </Callout>
      </CourseContent>

      {/* Inquiry-Driven Dialogue */}
      <PrsnUttar
        heading="Actual Results"
        id="qa-actual-results"
        data-testid="qa-actual-results"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ActualResult);