import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function DocumentMeticulously() {
  return (
    <>
      <hr />
      <CourseContent
        imageSrc={`images/lms/issue/retest/TDocument.png`}
        imageAlt="Documenting retest results meticulously"
        heading="Document Meticulously"
        headingLevel="h1"
        id="retest-document-meticulously"
      >
        <section aria-labelledby="retest-document-meticulously">
          <p>
            Documentation in retesting is not busywork — it is{" "}
            <strong>knowledge preservation</strong>. A tester’s notes form the
            historical record of what was tested, how it was tested, and why the
            ticket was closed. Six months later, when a regression or audit
            question arises, the only way to rebuild confidence is through the
            clarity of this documentation.
          </p>

          <p>
            Every detail matters. Steps executed must be recorded, even if
            identical to the original ticket. Test data must be listed with
            exact identifiers (usernames, IDs, queries, configuration states),
            not vague descriptions. Environments must be named explicitly,
            because behavior often differs between environments — Dev, QA,
            Stage, or Prod. Finally, evidence must be attached at the point of
            truth — the exact moment when the expected and actual results were
            observed. Without this discipline, future readers are forced to
            guess or repeat work, undermining efficiency and trust.
          </p>

          <h4>Key actions include:</h4>
          <ul>
            <li>
              Record all steps executed, even if unchanged from the original.
            </li>
            <li>
              List all data identifiers used (usernames, order IDs, SKUs, etc.).
            </li>
            <li>Note all environments tested (Dev, QA, Stage, Prod).</li>
            <li>Attach artifacts at the moment of verification, not later.</li>
            <li>
              Write notes as if someone else will need to retest months later.
            </li>
          </ul>

          <Callout type="tip" title="Documentation best practices">
            <ul>
              <li>
                Assume Future You is an amnesiac. Document like everything will
                be forgotten by tomorrow.
              </li>
              <li>
                Use side-by-side evidence (“Before” vs “After”) — developers
                love it, auditors trust it.
              </li>
              <li>
                Keep a reusable Retest Log template: Environment | Steps | Data
                | Result | Evidence.
              </li>
              <li>
                When in doubt, over-document. Too much clarity is never the
                problem.
              </li>
            </ul>
          </Callout>

          <Callout type="danger" title="What to avoid">
            <ul>
              <li>Never rely only on memory — it fades fast.</li>
              <li>Avoid vague notes like “works fine” or “tested in QA.”</li>
              <li>Don’t omit environment, build, or toggle states.</li>
              <li>
                Don’t skip dependent features just because the fix looks
                correct.
              </li>
              <li>
                Don’t close the ticket if regressions surface — file and link
                them.
              </li>
              <li>
                Don’t delay attaching evidence — context is lost when added
                later.
              </li>
            </ul>
          </Callout>

          <Callout type="note" title="The Signature Mindset ⚖️">
            Retesting is not just confirming a fix. It is putting a{" "}
            <strong>signature</strong> on it. By setting an issue to Fixed, the
            tester is saying: the validation was done, dependencies were
            checked, documentation is complete, evidence is attached, and the
            result can be trusted.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Meticulous Documentation"
        headingLevel="h2"
        id="retest-document-meticulously-qacontent"
        qaPairs={[
          {
            question: "Why is documentation critical in retesting?",
            answer:
              "It preserves knowledge of what was tested, how it was tested, and why the ticket was closed. Months later, regressions or audits can only be defended through clear documentation.",
          },
          {
            question: "What details should always be included?",
            answer:
              "Steps executed (even if unchanged), exact test data identifiers, environments tested (Dev, QA, Stage, Prod), and artifacts captured at the verification point.",
          },
          {
            question: "What evidence strengthens retest notes?",
            answer:
              "Screenshots, short videos, logs, queries, or side-by-side ‘Before vs After’ captures that tie directly to the validation moment.",
          },
          {
            question: "What risks arise from vague or missing notes?",
            answer:
              "Future testers and auditors may be forced to guess or repeat work, regressions can slip by undetected, and trust in QA’s sign-off is undermined.",
          },
          {
            question: "What are best practices for structuring documentation?",
            answer:
              "Use a reusable Retest Log template with columns like Environment | Steps | Data | Result | Evidence. Over-document rather than under-document — clarity is never wasted.",
          },
          {
            question: "What mistakes should be avoided?",
            answer:
              "Relying on memory, writing vague notes like ‘works fine,’ omitting environment or build details, or attaching evidence after the fact when context is already lost.",
          },
        ]}
      />

      <CourseContent
        imageSrc={`images/lms/issue/retest/STDocument.png`}
        imageAlt="Story about vague retest documentation"
        heading="Story: The Vague Notes"
        headingLevel="h2"
        colorClass="purple"
        id="story-document-meticulously"
      >
        <p>
          A critical data bug was fixed where duplicate invoices were being
          generated under certain account conditions. The tester validated the
          fix, wrote “tested in QA, works” in the ticket, and marked it{" "}
          <strong>Fixed</strong> — but attached no data identifiers or evidence.
        </p>
        <p>
          Three months later, a customer reported duplicates again. When the
          issue was reopened, no one could tell what account or conditions had
          been tested previously. Developers spent days re-creating scenarios,
          and another tester had to repeat the retest from scratch. Leadership
          questioned why the bug was “fixed” if no one could show how it was
          validated.
        </p>

        <h4>Lesson learned</h4>
        <p>
          Without meticulous documentation, every retest is disposable. Notes
          and artifacts make validation reusable and defensible long after the
          tester has moved on.
        </p>
      </CourseContent>

      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/retest/DecideStatus.png`}
        imageAlt="Deciding on the correct ticket status after retesting"
        heading="Decide on Status"
        headingLevel="h1"
        id="retest-decide-status"
      >
        <p>
          Once retesting is complete, the ticket’s status must reflect the{" "}
          <strong>truth of the results</strong>, not the pressure of deadlines
          or assumptions about what “should” be fixed. The tester’s update is
          the official record that determines whether code moves forward or
          loops back for more work. A status update without clarity is worse
          than none at all — it misleads developers, product owners, and release
          managers into making decisions on false information.
        </p>
        <p>
          Integrity is non-negotiable here. If a failure persists, the ticket
          must be marked <strong>Not Fixed</strong> or <strong>Re-Open</strong>{" "}
          with attached proof. If the fix works, evidence must accompany a{" "}
          <strong>Fixed</strong> status. Unexpected behavior should trigger an{" "}
          <strong>In Testing</strong> state and an escalation. Regressions must
          be logged as separate, linked issues while the original ticket remains
          open. Honest status updates preserve trust between teams and prevent
          release chaos.
        </p>

        <h4>Key actions include:</h4>
        <ul>
          <li>
            <strong>Not Fixed / Re-Open:</strong> Failure persists; attach proof
            and tag owners.
          </li>
          <li>
            <strong>Fixed:</strong> Issue resolved, no regressions; attach
            evidence, note environment and build.
          </li>
          <li>
            <strong>In Testing:</strong> Unexpected behavior observed; escalate
            to developers and product owner.
          </li>
          <li>
            <strong>Open (linked regressions):</strong> Regressions logged
            separately; keep the original open for traceability.
          </li>
        </ul>
        <Callout type="warning" title="Integrity > Velocity">
          The ticket record is more valuable than a false closure. A clean but
          wrong record is worse than a messy but truthful one.
        </Callout>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/issue/retest/SDecideStatus.png`}
        imageAlt="Story about closing under deadline pressure"
        heading="Story: The Deadline Closure"
        headingLevel="h2"
        colorClass="purple"
        id="story-decide-status"
      >
        <section aria-labelledby="story-decide-status">
          <p>
            A payment processing bug was marked as <strong>Fixed</strong> the
            night before release because leadership wanted the sprint closed
            cleanly. The tester saw intermittent failures but didn’t feel
            confident pushing back under pressure. No artifacts were attached,
            and the issue was closed.
          </p>

          <p>
            In production, the bug reappeared immediately, blocking transactions
            for hundreds of customers. Escalations revealed that the ticket
            history showed it as “Fixed” — without evidence. Developers felt
            blindsided, the tester’s credibility took a hit, and the release had
            to be rolled back.
          </p>

          <Callout type="danger" title="Lesson learned">
            Closing under pressure creates bigger problems later. The integrity
            of ticket status protects the product, the team, and the customer.
          </Callout>
        </section>
      </CourseContent>

      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/retest/ShareProgress.png`}
        imageAlt="Sharing retest results and progressing the ticket"
        heading="Share and Progress"
        headingLevel="h1"
        id="retest-share-progress"
      >
        <section aria-labelledby="retest-share-progress">
          <p>
            Retesting doesn’t end when the fix is validated. The results must be{" "}
            <strong>shared and linked</strong> so they become part of the
            product’s permanent record. This means attaching artifacts to the
            ticket, connecting related issues and pull requests (PRs), and
            noting any dependencies or rollback requirements. Without this step,
            the fix remains a private action — visible only to the tester —
            rather than a transparent, auditable event in the development
            lifecycle.
          </p>

          <p>
            Sharing results is also about accountability. Developers need to see
            proof of what passed, product owners need traceability into what was
            tested, and release managers need confidence that no issues remain
            hidden. When artifacts, links, and notifications are present, the
            entire team can trace the chain from{" "}
            <strong>
              symptom → fix → validation → release notes → knowledge base
            </strong>
            . That traceability keeps teams aligned and customers protected.
          </p>

          <h4>Key actions include:</h4>
          <ul>
            <li>
              Attach artifacts (screenshots, logs, queries, videos) directly to
              the ticket.
            </li>
            <li>Link related issues, PRs, and commits for full context.</li>
            <li>
              Notify relevant owners or channels if escalation or follow-up is
              required.
            </li>
            <li>Note rollback requirements if applicable.</li>
            <li>Share results promptly while the context is still fresh.</li>
            <li>
              Link tickets both ways (issue → regression, regression →
              original).
            </li>
            <li>
              Ensure artifacts are clear and understandable, even for
              non-testers.
            </li>
          </ul>

          <Callout type="warning" title="Avoid these pitfalls">
            <ul>
              <li>
                Don’t keep results in private notes or on a local machine.
              </li>
              <li>Don’t assume others know where artifacts are stored.</li>
              <li>
                Don’t delay linking issues — traceability depends on timeliness.
              </li>
            </ul>
          </Callout>

          <Callout type="info" title="Why traceability matters">
            Traceability builds the chain:{" "}
            <strong>
              symptom → fix → validation → release notes → knowledge base
            </strong>
            . Without it, knowledge gets lost and the same mistakes resurface.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Share and Progress"
        headingLevel="h2"
        id="retest-share-progress-qacontent"
        qaPairs={[
          {
            question: "Why must retest results be shared?",
            answer:
              "Because a fix validated in private is invisible to the rest of the team. Sharing artifacts and notes turns a personal confirmation into an auditable, team-visible record.",
          },
          {
            question: "What should always be attached to the ticket?",
            answer:
              "Clear artifacts such as screenshots, logs, database queries, or short videos captured at the moment of verification.",
          },
          {
            question: "How does linking related issues and PRs help?",
            answer:
              "It creates traceability across the chain of work — from the original symptom, to the fix, to validation, to release notes. This reduces confusion and prevents knowledge from getting lost.",
          },
          {
            question: "What role does timeliness play in sharing results?",
            answer:
              "Results should be shared promptly while the context is fresh. Delays make artifacts harder to interpret and weaken accountability.",
          },
          {
            question: "What are common mistakes to avoid?",
            answer:
              "Keeping results in private notes, assuming others know where artifacts are stored, or delaying the linking of issues and regressions.",
          },
          {
            question: "How does this practice support accountability?",
            answer:
              "Developers gain visibility into what passed, product owners see proof of testing, and release managers gain confidence. Transparent sharing keeps the entire team aligned and protects customers.",
          },
        ]}
      />
    </>
  );
}

export default memo(DocumentMeticulously);
