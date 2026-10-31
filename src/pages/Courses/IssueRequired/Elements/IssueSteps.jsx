import { memo } from "react";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";

function IssueSteps() {
  const qaPairs = [
    {
      question: "Why document steps if the issue is obvious?",
      answer:
        "Steps make the behavior reproducible and verifiable by anyone, at any time. They convert a one-time observation into a repeatable path for triage and later verification.",
    },
    {
      question: "What level of detail is ‘just right’?",
      answer:
        "Write the fewest steps that reliably reproduce the behavior. Use exact labels. Add context like role, environment, or account only when it changes the outcome.",
    },
    {
      question: "When should I use inline checkpoints (=>)?",
      answer:
        "Use them when intermediate expectations matter before the final step — e.g., a Save button enabling or a toast confirming progress — so reviewers don’t miss gating conditions.",
    },
    {
      question: "Should I copy from existing check cases?",
      answer:
        "Yes. Reuse tested steps from a relevant check case to stay consistent. Link the source case; then trim or adapt for the specific failure path.",
    },
    {
      question: "How do I note data without cluttering the steps?",
      answer:
        "Keep data minimal and inline (e.g., coupon=SAVE10). If the dataset is complex, link to a wiki/table and state the key fields that affect the behavior.",
    },
    {
      question: "What about intermittent issues?",
      answer:
        "Say they’re intermittent and include frequency, conditions, and any patterns. If you can, attach a short video or logs and specify retries needed to observe it.",
    },
    {
      question: "Do timing and waits belong in steps?",
      answer:
        "Only when they’re measurable and affect the outcome (e.g., ‘wait up to 5s for toast’). Otherwise omit to avoid brittle instructions.",
    },
    {
      question: "Why name the actor (Admin vs Customer)?",
      answer:
        "Roles change permissions and visibility. Naming the actor removes ambiguity and prevents false negatives during reproduction.",
    },
    {
      question: "How do steps help months later?",
      answer:
        "They preserve the path to the failure so anyone can retest after the fix — even if the original reporter is unavailable or the team has changed.",
    },
    {
      question:
        "How should an action step be written when an icon button has no visible text label?",
      answer:
        "Identify the button by its accessible tooltip or HTML attribute, followed by its visual placement (e.g., 'Click button [Trash Icon] (Delete Order) in the top-right table header'). This gives engineers both the accessible DOM token and visual orientation.",
    },
    {
      question:
        "What is the best way to document an action that triggers an asynchronous background job?",
      answer:
        "State the triggering action, the expected intermediate event, and the polling checkpoint explicitly (e.g., 'Click button Generate PDF => Modal closes; status pill changes from Pending to Complete within 10 seconds').",
    },
    {
      question:
        "How should steps navigate between multiple browser tabs or popup windows?",
      answer:
        "Explicitly state the window context shift (e.g., 'Click link View Receipt => Opens new tab; switch focus to tab [Receipt View]'). Ambiguous multi-tab steps cause developers to verify elements on the wrong active document.",
    },
    {
      question:
        "What should be done when an action button is disabled due to environment-specific configuration?",
      answer:
        "State the necessary gating condition in the prerequisites or note the required feature flag right above the reproduction steps, ensuring the reviewer configures the environment correctly before starting the step sequence.",
    },
  ];

  return (
    <>
      {/* Module Title */}
      <Heading
        heading="👣 Issue Steps"
        headingLevel="h2"
        id="issue-steps-head"
      />

      {/* Main Narrative & Best Practices */}
      <CourseContent
        imageSrc="images/lms/issue/elements/IssueSteps.png"
        imageAlt="Steps involved in reproducing an issue"
        heading="Best Practices for Writing Issue Steps"
        headingLevel="h3"
        id="issue-steps"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <section>
          <p>
            A clear issue name is helpful, but it’s just as important to provide
            well-written steps for reproducing the problem. These steps guide
            others through reproduction and act as a checklist for confirming a
            fix. Clear, concise steps ensure accuracy, consistency, and prevent
            misunderstandings during testing and resolution.
          </p>

          <Heading
            heading="Core Principles"
            headingLevel="h4"
            id="core-step-principles"
          />
          <ul>
            <li>
              <strong>Keep steps simple and precise:</strong> describe each
              action exactly as it appears on the screen, using the actual
              labels for buttons, links, or fields.
            </li>
            <li>
              <strong>Avoid vague language:</strong> replace generic phrases
              with specific labels. Instead of “Click to proceed,” write “Click
              the <strong>button</strong> <strong>Submit</strong>.”
            </li>
            <li>
              <strong>Apply consistency:</strong> use the same names for
              interface elements throughout all steps to reduce confusion.
            </li>
            <li>
              <strong>Reuse documented check cases:</strong> when possible,
              adapt existing steps to save time and maintain alignment.
            </li>
          </ul>

          <Callout type="tip" title="Action Steps" compact>
            Each step should be precise and focused on a single action to keep
            the instructions clear and unambiguous. Well-crafted steps
            contribute to smoother testing and resolution, making it easier for
            team members to understand, reproduce, test, promote, and close the
            issue effectively.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples of Poor Issue Steps */}
      <CourseContent
        colorClass="lite-blue"
        heading="🚫 Examples of Poor Issue Steps"
        headingLevel="h3"
        id="bad-issue-steps"
      >
        <section>
          <p>
            Poorly written steps make reproduction difficult. They are often too
            vague or overly technical without context. Here are some examples:
          </p>
          <ol>
            <li>
              Application numbers are cleared out and not repopulated, get
              accepted, but won’t authorize
            </li>
            <li>
              App icon messes up Grasshopper rendering when viewing the Work
              board
            </li>
            <li>List box does not escape Regex characters in Search</li>
            <li>
              Dispatcher has trouble with URLs containing spaces or{" "}
              <code>%20</code>
            </li>
            <li>
              When forced to change a password and reusing one of the last six,
              no clear error message is shown
            </li>
            <li>
              Removing a facility from a user’s access also removes them from a
              group without checking for other facilities
            </li>
            <li>
              New user or organization added to portal not detected because sync
              job compares dates incorrectly
            </li>
            <li>
              APP Verification – Numbers – Frequency submitted frequency =
              UNKNOWN for schedule code and priority
            </li>
            <li>
              No process for adding app-specific configuration attributes to the
              system and promoting them to higher environments
            </li>
            <li>
              Manual entry filtering for departments returns no results in the
              Distribute Report UI
            </li>
          </ol>
          <p>
            These fail to describe specific, repeatable actions. Without clear
            steps, others cannot reliably reproduce the problem or confirm a
            fix.
          </p>
        </section>
      </CourseContent>

      {/* Refer to Action Steps */}
      <CourseContent
        heading="Refer to Action Steps"
        headingLevel="h3"
        id="refer-action-steps"
        colorClass="lite-blue-r"
      >
        <p>
          In cases where the issue involves a lengthy or complex set of steps,
          it may be more practical to reference the check case or multiple check
          cases that already outline all the steps. Providing a link to the
          check case in the issue description allows team members to access all
          necessary details without overwhelming the report with excessive
          information. This keeps the issue concise while ensuring that
          comprehensive guidance is available.
        </p>

        <p>
          Writing detailed action steps for each ticket may seem tedious and
          redundant, but it offers significant advantages. In practice, we
          handle multiple products, projects, and activities — testing,
          reviewing, automation — often simultaneously. With so many moving
          parts, it’s easy to lose track of each product’s functionality. Relying
          on memory leads to delays and human error.
        </p>

        <p>
          Sometimes you may need to verify a fix months after the issue was
          logged. Having detailed steps or tagged check cases ensures that the
          instructions are readily available. This allows you to follow the
          documented steps quickly and accurately without reacquainting yourself
          with the product from scratch.
        </p>
      </CourseContent>

      {/* Recommended Issue Steps */}
      <CourseContent
        colorClass="lite-blue"
        heading="✅ Recommended Issue Steps"
        headingLevel="h3"
        id="recommended-issue-steps"
      >
        <section id="repro-steps-guidance">
          <Heading
            heading="Reproduction Steps — Make Them Exact"
            headingLevel="h4"
            id="repro-steps-exact"
          />

          <p>
            <strong>
              When documenting an issue’s steps, provide the exact actions taken
              so anyone can reproduce it.
            </strong>{" "}
            The action steps for an issue are not different from the action
            steps one would write for check cases. If a relevant check case
            exists, <strong>copy-paste the steps</strong> into the issue and
            edit as needed.
          </p>

          <p>
            Reproduction steps should be simple and to the point — much like a
            check case. This approach saves time and ensures consistency,
            allowing reviewers to replicate the problem without guesswork.
          </p>

          <p>
            <strong>Formatting difference vs. check cases:</strong> A check case
            typically lists actions and expected results in separate columns. In
            an issue report, when you need to indicate an expected outcome
            before the final step, use <code>=&gt;</code> to separate the action
            from its expected result.
          </p>

          <Heading
            heading="Example (issue steps with inline expected)"
            headingLevel="h4"
            id="example-steps-inline"
          />
          <ol>
            <li>
              Open <strong>Profile</strong> page.
            </li>
            <li>
              Fill all required fields <code>=&gt;</code> <strong>Save</strong>{" "}
              button enables.
            </li>
            <li>
              Click <strong>Save</strong> <code>=&gt;</code> “Saved” toast
              appears within 2s.
            </li>
          </ol>
        </section>

        <section>
          <ul>
            <li>
              <strong>Provide exact steps:</strong> document the precise actions
              needed to reproduce the issue, not just the symptoms.
            </li>
            <li>
              <strong>Format for clarity:</strong> use <code>=&gt;</code> to
              separate the action from its expected outcome.
            </li>
            <li>
              <strong>Reference check cases:</strong> for long workflows, link
              to existing check cases to keep the report concise.
            </li>
            <li>
              <strong>Maintain context:</strong> include environment, account
              type, or role to reduce reliance on memory and prevent ambiguity.
            </li>
            <li>
              <strong>Support long-term verification:</strong> detailed steps
              ensure the issue can be retested months later, even by new team
              members.
            </li>
          </ul>

          <Callout type="tip" title="Inline checkpoints ✨" compact>
            Example pattern:{" "}
            <code>
              Click <strong>Save</strong> =&gt; Toast ‘Saved’ appears; record
              persists in list
            </code>
            .
          </Callout>

          <Callout
            type="tip"
            title="Pro Tip"
            compact
          >
            <ul>
              <li>
                🧰 Keep data tiny and inline (e.g., coupon=SAVE10). Link to wiki
                for complex sets.
              </li>
              <li>👤 Name the actor: ‘as Admin’ vs ‘as Customer’.</li>
              <li>
                🧭 If navigation is deep, give breadcrumbs (Menu → Orders →
                Create).
              </li>
              <li>
                ⏱️ Call out timing/waits only when necessary and measurable.
              </li>
            </ul>
          </Callout>

          <Callout type="note" title="Minimum Viable Steps (MVS) ✅" compact>
            Provide the fewest steps that still reproduce the behavior reliably.
            Extra context belongs in the body, not in the step list.
          </Callout>

          <p>
            <strong>Refer to Action Steps training</strong> for deeper practice
            in writing issue steps.
          </p>
        </section>
      </CourseContent>

      {/* Template */}
      <CourseContent
        imageSrc="images/lms/issue/elements/Issue1.png"
        imageAlt="Example bug report template"
        colorClass="lite-blue-r"
        imagePosition="left"
        heading="📝 Template"
        headingLevel="h3"
        id="issue-template"
      >
        <section>
          <p>
            A dedicated issue template makes logging easier and more consistent.
            By copying and filling in a standard structure, reporters ensure all
            key details are captured from the start. A good template saves time
            and avoids gaps.
          </p>

          <Heading
            heading="Template Example (Website)"
            headingLevel="h4"
            id="template-example-site"
          />
          <ul>
            <li>
              In browser <strong>[name/version]</strong>, resize to half screen
            </li>
            <li>
              Go to <strong>[URL]</strong>, log in as{" "}
              <strong>[user type]</strong>
            </li>
            <li>
              Navigate to <code>"/urlpath"</code> =&gt; lands on page{" "}
              <strong>[title]</strong>
            </li>
          </ul>

          <Heading
            heading="Common Actions"
            headingLevel="h4"
            id="template-common-actions"
          />
          <ul>
            <li>
              Type in <strong>field</strong> <strong>Field Name</strong> ={" "}
              <code>Data</code>
            </li>
            <li>
              Click <strong>button</strong> <strong>Button Name</strong>
            </li>
            <li>
              Click <strong>link</strong> <strong>Link Name</strong>
            </li>
            <li>
              The <strong>text</strong> <strong>Text</strong> matches{" "}
              <code>Data</code> from the datatable - column
            </li>
          </ul>

          <Heading
            heading="Include Expected Results Inline"
            headingLevel="h4"
            id="template-inline-expected"
          />
          <p>
            For multi-page workflows, include brief checkpoints. These confirm
            progress and prevent missed steps.
          </p>
          <ul>
            <li>
              <code>=&gt;</code> Page displays{" "}
              <strong>field / logo / text</strong>
            </li>
            <li>
              Go to <strong>[URL]</strong>, log in as{" "}
              <strong>[user type]</strong> <code>=&gt;</code> Page loads with{" "}
              <strong>URL / title</strong>
            </li>
          </ul>

          <Callout
            type="tip"
            title="Pro Tip"
            compact
          >
            <ul>
              <li>
                📎 Use square brackets [ ] for placeholders; replace with real
                values in tickets.
              </li>
              <li>🔗 Link to the exact check case ID for long flows.</li>
              <li>
                🧭 Prefer stable routes over temporary query params in
                examples.
              </li>
            </ul>
          </Callout>

          <p>
            Even a small note about expected results can save time, prevent
            mistakes, and build confidence across teams.
          </p>
        </section>
      </CourseContent>

      {/* Inquiry-Driven Dialogue */}
      <PrsnUttar
        heading="Issue Steps"
        id="issue-steps-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(IssueSteps);