import { memo } from "react";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";

function SuggestedResult() {
  const qaPairs = [
    {
      question:
        "When should I use a Suggested Result instead of an Expected Result?",
      answer:
        "Use a Suggested Result when the correct behavior isn’t confirmed. It keeps the ticket actionable with a reasoned, testable proposal.",
    },
    {
      question: "What makes a Suggested Result credible (not a guess)?",
      answer:
        "Base it on analogous features in the product, core functionality, non-functional standards (usability, performance, accessibility, security), or established industry practices.",
    },
    {
      question: "How do I label uncertainty so triage understands it?",
      answer:
        "Prefix clearly: “Suggested:” for your proposed outcome or “Question:” when you need a decision. Don’t label uncertain items as Expected Result.",
    },
    {
      question: "Why propose anything if requirements are missing?",
      answer:
        "A concrete proposal prevents the issue from stalling, gives teams a starting point to refine, and distinguishes a missing requirement from a confirmed defect.",
    },
    {
      question:
        "What’s an example of a good Suggested Result from this module?",
      answer:
        "Apply consistent email validation across Web, iOS, and Android based on known best practices — or mirror the Delete confirmation flow for a new Archive feature.",
    },
    {
      question: "When should I raise a Question instead?",
      answer:
        "If behavior is ambiguous and you lack authority to decide, write a concise Question to product/dev to confirm intent. Include a Suggested Result if you can.",
    },
    {
      question:
        "How do Suggested Results help triage and prioritization?",
      answer:
        "They surface the intended direction (e.g., 2-second image load target, consistent validations), enabling faster alignment on severity, scope, and next steps.",
    },
    {
      question: "What should a Question include to be actionable?",
      answer:
        "A single decision point, relevant context, and — ideally — a brief Suggested Result (e.g., mirror existing pattern) for quick confirm/refine.",
    },
    {
      question: "How do we close the loop once a decision is made?",
      answer:
        "Update the ticket: replace the Suggested/Question with the finalized Expected Result, then proceed with development and verification against that standard.",
    },
    {
      question:
        "How do you handle situations where product management and engineering disagree on a Suggested Result?",
      answer:
        "Keep the disagreement visible directly in the issue activity thread without editing the original empirical observation. Summarize both proposed paths with their respective architectural and UX trade-offs so delivery leadership can make an informed, final call.",
    },
    {
      question:
        "Should automated check scripts be authored against a Suggested Result?",
      answer:
        "No. Automated checks require deterministic, authoritative truth. Scripting against a provisional Suggested Result causes brittle churn when product defines the final contract. Authors should wait until triage transitions the Suggested Result into a confirmed Expected Result before codifying Check Cases.",
    },
    {
      question:
        "What is the risk of leaving an issue in the backlog with a 'Suggested Result' indefinitely?",
      answer:
        "It blurs the line between known bugs and unapproved feature requests. If product management does not confirm the behavior within one or two sprint triage cycles, the ticket should either be elevated to an architectural decision or closed as expected behavior until a formal story is funded.",
    },
    {
      question:
        "How should an engineer verify a bug fix when the ticket was closed with only a Suggested Result?",
      answer:
        "The verifying practitioner must confirm that the ticket body was officially updated to an Expected Result signed off by the Product Owner. Retesting without a confirmed baseline risks passing an implementation that satisfies the reporter's hunch but breaks cross-service contracts.",
    },
  ];

  return (
    <>
      {/* Module Title */}
      <Heading
        heading="Suggested Result & Questions"
        headingLevel="h2"
        id="alternative-expected-results"
      />

      {/* Intro Narrative */}
      <CourseContent id="suggested-question-expected" colorClass="lite-blue">
        <section aria-labelledby="alternative-expected-results">
          <p>
            When the <strong>Expected Result</strong> isn’t known, keep the
            ticket actionable by recording either a{" "}
            <strong>Suggested Result</strong> (your best, reasoned proposal) or
            a <strong>Question</strong> (a concise request for a decision).
            Label them explicitly so triage understands certainty and next
            steps.
          </p>
        </section>
      </CourseContent>

      {/* Alternatives to Expected Results */}
      <CourseContent
        imageSrc="images/lms/issue/elements/ExpectedAlt.png"
        imageAlt="Expected, Suggested, and Question paths"
        heading="Alternatives to Expected Results"
        id="alternatives-expected-results"
        colorClass="lite-blue-r"
        
      >
        <section aria-labelledby="alternatives-expected-results">
          <p>
            Teams often inherit applications with missing or incomplete
            requirements. Modernizing legacy products isn’t just a UI refresh —
            older code can introduce compatibility issues, outdated patterns,
            and unclear functionality.
          </p>

          <p>
            During active development, some features may not be fully defined.
            Even then, testers can note outcomes that are obviously wrong,
            suboptimal, or inconsistent with similar features.
          </p>

          <Heading
            heading="Practical Alternatives"
            headingLevel="h4"
            id="practical-alternatives-heading"
          />
          <ul>
            <li>
              <strong>Document a Suggested Result:</strong> describe the outcome
              that best fits user needs, industry practice, or patterns from
              comparable features.
            </li>
            <li>
              <strong>Raise a Question:</strong> ask product or development to
              clarify the intended behavior when it’s ambiguous.
            </li>
          </ul>

          <Callout type="info" title="Suggested Result vs. Question" compact>
            If the correct behavior isn’t confirmed, don’t label it{" "}
            <strong>Expected Result</strong>. Prefix with{" "}
            <strong>Suggested:</strong> (your reasoned expectation) or{" "}
            <strong>Question:</strong> (clarification needed). This flags the
            item as not yet authoritative during triage.
          </Callout>
        </section>
      </CourseContent>

      {/* Suggested Result Guidance */}
      <CourseContent
        heading="Suggested Result"
        headingLevel="h3"
        id="suggested-result-guidance"
        colorClass="lite-blue"
      >
        <section aria-labelledby="suggested-result-guidance">
          <p>
            When the <strong>expected result</strong> is unknown and the team
            lacks clear product guidance, the reporter can still keep the ticket
            actionable by proposing a <strong>Suggested Result</strong>. A
            suggested result is not a guess — it’s a reasoned, evidence-based
            proposal that gives the team something concrete to discuss, refine,
            or confirm.
          </p>

          <p>Good suggested results draw from:</p>
          <ul>
            <li>
              <strong>Similar features in the product:</strong> align with
              behavior already established elsewhere to maintain consistency.
            </li>
            <li>
              <strong>Core functionality:</strong> ask,{" "}
              <em>
                “What outcome best supports the product’s fundamental purpose?”
              </em>
            </li>
            <li>
              <strong>Non-functional expectations:</strong> apply standards like
              usability, performance, accessibility, or security that are
              universally relevant.
            </li>
            <li>
              <strong>Established quality practices:</strong> reference industry
              norms (e.g., input validation, error messaging, accessibility
              guidelines) when local requirements are unclear.
            </li>
          </ul>

          <Callout type="tip" title="Why This Matters" compact>
            <ul>
              <li>Prevents the issue from stalling in ambiguity.</li>
              <li>
                Provides a starting point for collaboration across QA, dev, and
                product.
              </li>
              <li>
                Helps triage by distinguishing between a missing requirement and
                a confirmed defect.
              </li>
              <li>
                Ensures the team can converge quickly on what “good” looks like.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      {/* Examples of Suggested Results */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="Examples of Suggested Results"
        headingLevel="h3"
        id="suggested-results-examples"
      >
        <section aria-labelledby="suggested-results-examples">
          <ul>
            <li>
              <strong>✅ Consistency in Validation:</strong>{" "}
              <span>
                Registration page enforces strict field checks, but login pages
                across
                <strong> Web, iOS, and Android</strong> are inconsistent.{" "}
                <span className="anno-green">
                  Apply registration validations
                </span>{" "}
                across all login pages → ensures a uniform user experience.
              </span>
            </li>

            <li>
              <strong>📧 Standardize Input Rules:</strong> If email validation
              differs across the app,{" "}
              <span className="anno-green">propose a consistent pattern</span>{" "}
              based on <u>well-known best practices</u>. Extend to phone
              numbers, names, and addresses.
            </li>

            <li>
              <strong>📂 Align New Features:</strong> If an Archive feature is
              introduced without behavior defined, suggest mirroring the{" "}
              <span className="anno-green">confirmation flow</span> from{" "}
              <strong>Delete</strong> to maintain interaction consistency.
            </li>

            <li>
              <strong>⚡ Performance Targets:</strong> For high-resolution
              images with no documented requirement, suggest a{" "}
              <span className="anno-green">2-second load time</span> baseline
              aligned with similar features.
            </li>

            <li>
              <span className="example-icon">📏</span>{" "}
              <strong className="highlight">Follow Standards:</strong> For
              industry-governed areas (error messages, accessibility), propose
              behavior consistent with best practices — e.g.,{" "}
              <span className="action">
                lockout after 3 failed login attempts
              </span>
              .
            </li>

            <li>
              <span className="example-icon">📝</span>{" "}
              <strong className="highlight">Clarity in Language:</strong> Record
              suggested results in the{" "}
              <span className="action">same concise, testable style</span> used
              for expected results → easy to read and act on.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Question */}
      <CourseContent
        imageSrc="images/lms/issue/elements/IssueQ.png"
        imageAlt="Card illustrating a clarifying question in place of an expected result"
        heading="Question"
        headingLevel="h3"
        id="question"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <section aria-labelledby="question">
          <p>
            With multiple projects in flight, knowledge gaps are inevitable.
            These may stem from decision fatigue, missing docs, or unclear
            guidelines. If the product team isn’t readily available, progress
            can stall.
          </p>

          <Heading
            heading="When to Use a Question"
            headingLevel="h4"
            id="when-to-use-question"
          />
          <p>
            When behavior is ambiguous, document a <strong>Question</strong> in
            place of a concrete expected result. It acts as a placeholder that
            prompts product/development to clarify intent.
          </p>

          <Heading
            heading="Include a Suggested Result"
            headingLevel="h4"
            id="include-suggested-result"
          />
          <p>
            When possible, include a <strong>Suggested Result</strong> alongside
            the question based on your best understanding. This provides a
            provisional reference until the product team confirms or refines it.
          </p>

          <Heading
            heading="Workflow Impact"
            headingLevel="h4"
            id="question-workflow-impact"
          />
          <ol>
            <li>Review the question noted in the issue.</li>
            <li>Confirm the intended behavior or propose adjustments.</li>
            <li>Update the ticket with the finalized expected result.</li>
            <li>
              Proceed with development/fixes aligned to the clarified intent.
            </li>
          </ol>
        </section>
      </CourseContent>

      {/* Examples of Well-Written Questions */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="Examples of Well-Written Questions"
        headingLevel="h3"
        id="question-examples"
      >
        <section aria-labelledby="question-examples">
          <p>
            Use these when the expected result is unclear and input is needed
            from product or development. Each example is concise, actionable,
            and easy to scan.
          </p>

          <Heading
            heading="Clarifying Expected Behavior"
            headingLevel="h4"
            id="q-clarify-behavior"
          />
          <ul>
            <li>
              <strong>@product</strong> Could you confirm the intended behavior
              when the user clicks <code>Continue</code> after completing the
              form?
            </li>
            <li>
              <strong>@product</strong> What should happen if a user enters an
              invalid phone number on registration? Should an error appear, and
              what should it say?
            </li>
            <li>
              <strong>@product</strong> How should <code>Archive</code> work?
              Should it mirror <code>Delete</code> or <code>Edit</code>?
            </li>
          </ul>

          <Heading
            heading="Seeking Feedback on a Suggested Result"
            headingLevel="h4"
            id="q-feedback-suggested"
          />
          <ul>
            <li>
              <strong>@product</strong> Please review the suggested result for
              this feature; it’s based on patterns in the payments module.
            </li>
            <li>
              <strong>@product</strong> Proposed: reuse the registration page’s
              email validation rules on all login pages. Does this match the
              intended standard?
            </li>
            <li>
              <strong>@product</strong> Proposed: add a confirmation message
              before deleting an item. Does this align with the product vision?
            </li>
          </ul>

          <Heading
            heading="Confirming Technical Feasibility"
            headingLevel="h4"
            id="q-tech-feasibility"
          />
          <ul>
            <li>
              <strong>@developer</strong> Is it feasible to apply the
              registration form’s validation logic across all login pages?
            </li>
            <li>
              <strong>@developer</strong> Can we target a{" "}
              <strong>2-second</strong> image-load time without harming overall
              performance?
            </li>
            <li>
              <strong>@developer</strong> Can we implement a temporary lockout
              after three failed login attempts?
            </li>
          </ul>

          <Heading
            heading="Clarifying Cross-Platform Behavior"
            headingLevel="h4"
            id="q-cross-platform"
          />
          <ul>
            <li>
              <strong>@product</strong> Should <code>Save Draft</code> behave
              the same on Web, iOS, and Android?
            </li>
            <li>
              <strong>@developer</strong> If <code>Quicklinks</code> work on
              Web, should mobile apps match that behavior?
            </li>
          </ul>

          <Heading
            heading="Addressing Ambiguities in New Features"
            headingLevel="h4"
            id="q-ambiguities-new"
          />
          <ul>
            <li>
              <strong>@product</strong> For <code>Wishlist</code>, are purchased
              items removed automatically or left until manually deleted?
            </li>
            <li>
              <strong>@developer</strong> When a user uploads <code>.xls</code>,
              should we convert to <code>.xlsx</code> for storage?
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Inquiry-Driven Dialogue */}
      <PrsnUttar
        heading="Suggested Result & Questions"
        id="qa-suggested-result"
        data-testid="qa-suggested-result"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SuggestedResult);