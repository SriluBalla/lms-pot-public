import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function DocumentMeticulously() {
  const documentationColumns = [
    {
      title: "Disposable Notes (The Weak Habit)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Writing vague summaries like 'tested in QA, works fine' or 'verified on staging'.",
        "Omitting target Git commit SHAs, active feature toggles, and pipeline build IDs.",
        "Relying on transient tester memory or local browser state that rots immediately.",
        "Burying discovered regression anomalies inside informal ticket comments.",
        "Triggering 'The Blind Pass' where unrecorded verification steps fail future audits.",
      ],
    },
    {
      title: "Meticulous Knowledge Preservation (POT Standard)",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Treating sign-off notes as an immutable engineering contract on the permanent record.",
        "Recording exact atomic steps, environment hashes, and decoupled test data seeds.",
        "Capturing side-by-side 'Before vs. After' runtime telemetry across UI, API, and SQL layers.",
        "Filing distinct, cross-linked defect records for newly discovered regressions.",
        "Enabling any third-party engineer to independently reproduce verification months later.",
      ],
    },
  ];

  const documentationMatrixHeaders = [
    "Audit Layer",
    "Surface Documentation Trap",
    "Required POT Artifact",
    "Long-Term Engineering Value",
  ];

  const documentationMatrixAccessors = [
    "layer",
    "trap",
    "artifact",
    "value",
  ];

  const documentationMatrixRows = [
    {
      layer: "Environment & Build",
      trap: "Vague labels like 'tested in QA' without deployment context.",
      artifact: "Explicit tier, Git commit SHA, build number, and active flag states.",
      value: "Proves execution ran against the intended binary release candidate.",
    },
    {
      layer: "Execution Trace",
      trap: "Assuming reader remembers original steps from ticket description.",
      artifact: "Numbered atomic steps with exact input values and navigation breadcrumbs.",
      value: "Provides an unambiguous reproduction sequence during future regression triage.",
    },
    {
      layer: "Test Data Seed",
      trap: "Using arbitrary labels like 'tested with valid account'.",
      artifact: "Concrete primary keys, order GUIDs, SKU codes, and role permissions.",
      value: "Eliminates phantom data collisions and guarantees repeatable baselines.",
    },
    {
      layer: "Full-Stack Telemetry",
      trap: "Attaching cropped screenshots showing only a green success banner.",
      artifact: "Uncropped UI view, network HAR with HTTP status codes, and SQL snapshots.",
      value: "Exposes optimistic UI masks, silent rollbacks, and contract payload errors.",
    },
    {
      layer: "Status & Progression",
      trap: "Prematurely marking 'Fixed' under sprint pressure despite edge anomalies.",
      artifact: "Deterministic state transition with linked PRs, commits, and rollback notes.",
      value: "Maintains software audit hygiene and prevents production rollback fire drills.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is documentation considered knowledge preservation rather than administrative overhead?",
      answer:
        "Retest documentation creates the permanent historical record of how an application was verified, what specific data was executed, and why a fix was certified. When regressions surface or audits occur months later, this documentation allows engineering to isolate code drift without guessing.",
    },
    {
      question: "What specific details must be included in every retest record?",
      answer:
        "Executed atomic steps, target environment tier, Git commit SHA, pipeline build ID, active feature toggle parameters, decoupled test data identifiers (account IDs, order GUIDs), and full-stack telemetry artifacts captured at the moment of validation.",
    },
    {
      question: "How does side-by-side evidence support engineering reviews?",
      answer:
        "Side-by-side 'Before vs. After' captures provide undeniable proof of remediation. Demonstrating the pre-fix failure state alongside the post-fix resolution across UI rendering, API HTTP responses, and database rows eliminates ambiguity during triage.",
    },
    {
      question: "What failure mode occurs when retest documentation relies on vague phrasing?",
      answer:
        "Vague phrases like 'works fine' or 'tested in QA' provide zero forensic value. If the defect reappears, future reviewers cannot determine whether the original problem was incompletely patched, tested against invalid data, or broken by a subsequent regression.",
    },
    {
      question: "How should a practitioner handle sprint deadline pressure to close an unverified defect?",
      answer:
        "Technical integrity supersedes sprint velocity. A defect is never marked 'Fixed' without attached empirical proof. If testing is blocked or edge conditions fail, the card remains in an active investigation or blocked state with observed evidence attached.",
    },
    {
      question: "Why must regressions uncovered during retest be filed as separate tickets?",
      answer:
        "Burying newly discovered defects inside comment threads on the original ticket destroys release traceability. Filing an independent, cross-linked defect preserves distinct ownership, accurate triage prioritization, and clean sprint reporting.",
    },
    {
      question: "What is the operational risk of keeping retest results in local notes?",
      answer:
        "Local notes keep validation invisible to the rest of the organization. If results, queries, or logs are not linked directly to the shared ticket, release engineers, developers, and product owners are forced to make deployment decisions in the dark.",
    },
    {
      question: "How does the POT prevent 'The Blind Pass' during retest documentation?",
      answer:
        "The Blind Pass is prevented by inspecting and documenting all three runtime layers: the UI presentation layer, the HTTP network response status, and direct database storage. A green UI confirmation is never documented as resolved without verifying backend data persistence.",
    },
    {
      question: "What belongs in the retest notes when a fix requires rollback procedures?",
      answer:
        "Explicit rollback triggers, affected database migration scripts, configuration flag rollbacks, and dependent service versions must be cataloged so release teams can revert deployment without data loss if anomalies appear.",
    },
    {
      question: "How does linking pull requests and commits to retest records accelerate debugging?",
      answer:
        "It builds an unbroken audit chain: symptom -> fix commit -> verification telemetry -> release version. When investigating regressions downstream, engineers can trace directly back to the exact code diff that altered the feature.",
    },
  ];

  return (
    <>
      <Heading
        heading="Document Meticulously"
        id="retest-document-meticulously-root"
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/TDocument.png"
        imageAlt="Documenting retest results meticulously"
        colorClass="lite-blue-r"
        id="retest-document-meticulously"
      >
        <p>
          Documentation in retesting is not administrative overhead—it is{" "}
          <strong>knowledge preservation</strong>. A practitioner&apos;s
          retest notes form the permanent engineering record of what was tested,
          how the binary was stimulated, and why the defect was certified for
          closure. Months later, when an unexpected regression emerges or an audit
          inquiry arises, the clarity of this documentation provides the sole
          foundation for defending software stability.
        </p>

        <p>
          Every detail carries forensic weight. Executed steps must be recorded
          atomically, even when identical to the original ticket description.
          Test data must be identified by explicit primary keys, order GUIDs, and
          runtime permission scopes rather than generic descriptions.
          Environments must be documented with active Git commit SHAs, build
          numbers, and feature flag configurations. Evidence must be captured at
          the exact point of validation across the full stack. Without this
          discipline, future engineering cycles are forced into redundant
          investigations.
        </p>

        <h4>Core Documentation Protocols:</h4>
        <ul>
          <li>
            <strong>Record Atomic Steps:</strong> Document the exact sequential
            execution path, including input data, navigational breadcrumbs, and
            checkpoints.
          </li>
          <li>
            <strong>Isolate Concrete Data Identifiers:</strong> Log explicit
            primary keys, account identifiers, SKU tokens, and permission
            states.
          </li>
          <li>
            <strong>Capture Environmental Provenance:</strong> Record target
            tiers, deployment pipeline numbers, Git commit SHAs, and active
            feature flags.
          </li>
          <li>
            <strong>Attach Telemetry at Verification:</strong> Capture
            uncropped UI states, network HAR payloads, and database snapshots at
            the moment of execution.
          </li>
          <li>
            <strong>Preserve Future Replicability:</strong> Structure notes so
            any independent engineer can recreate the exact verification months
            later without verbal walkthroughs.
          </li>
        </ul>

        <Callout type="tip" title="Documentation Best Practices">
          Structure retest entries using a deterministic pattern: Environment &amp;
          Build SHA | Seed Data Identifiers | Atomic Steps | Observable
          Contract Results | Attached Telemetry Artifacts.
        </Callout>

        <Callout type="danger" title="Anti-Patterns to Eliminate">
          Never rely on mental recall or post vague summaries like &quot;works
          fine in QA.&quot; Omitting build SHAs, hiding regressions in comment
          threads, or delaying telemetry capture destroys audit integrity.
        </Callout>
      </CourseContent>

      <Columns
        heading="Documentation Paradigms"
        id="documentation-paradigms-breakdown"
        colorClass="lite-blue"
        columns={documentationColumns}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/STDocument.png"
        imageAlt="Story about vague retest documentation"
        heading="Story: The Cost of Vague Notes"
        colorClass="story-course"
        id="story-document-meticulously"
      >
        <p>
          A critical data-mutation defect was resolved where duplicate billing
          invoices were generated under specific multi-currency account
          conditions. The assigned verifier completed the run, wrote
          &quot;tested in QA, works&quot; on the ticket, and closed the issue as{" "}
          <strong>Fixed</strong> without attaching invoice GUIDs, account IDs,
          or database query results.
        </p>
        <p>
          Three months later, enterprise accounting reported recurring duplicate
          invoices in production. When the ticket was reopened, neither the
          original parameters nor the target currency configurations were
          recoverable from the ticket history. Developers spent three days
          attempting to recreate the scenario, and testing had to be restarted
          from scratch.
        </p>

        <Callout type="warning" title="Disposable Retest Risk">
          Closing an issue without logging seed identifiers and runtime evidence
          makes the retest completely disposable, forcing engineering teams into
          preventable investigations when problems resurface.
        </Callout>

        <Callout type="info" title="Operational Takeaway">
          Meticulous documentation transforms defect sign-off into a durable,
          reusable asset. Preserving system state and telemetry defends
          engineering decisions long after delivery sprints conclude.
        </Callout>
      </CourseContent>

      <CourseContent
        imageSrc="images/lms/issue/retest/DecideStatus.png"
        imageAlt="Deciding on the correct ticket status after retesting"
        heading="Status Decisions and Integrity"
        colorClass="lite-blue-r"
        id="retest-decide-status"
      >
        <p>
          When retesting completes, ticket status transitions must reflect{" "}
          <strong>empirical runtime truth</strong> rather than release cadence
          pressures or optimistic assumptions. The practitioner&apos;s status
          update is the authoritative signal that determines whether code
          progresses to production or returns to engineering for remediation.
          Premature closure based on incomplete evidence misleads release
          managers and exposes production systems to instability.
        </p>

        <p>
          Technical integrity is absolute. If a defect persists across target
          boundaries, the ticket must transition to <strong>Re-Open</strong> or{" "}
          <strong>Not Fixed</strong> with attached telemetry. If the fix passes
          all criteria, full-stack proof must accompany a <strong>Fixed</strong>{" "}
          certification. When unexpected secondary behavior emerges, the ticket
          transitions to <strong>In Testing</strong> while separate, linked
          defect tickets are created for the newly uncovered regressions.
        </p>

        <h4>Deterministic Status States:</h4>
        <ul>
          <li>
            <strong>Not Fixed / Re-Open:</strong> The failure persists under
            baseline conditions; attach error logs, network payloads, and notify
            the owning engineer.
          </li>
          <li>
            <strong>Fixed:</strong> The defect is completely resolved across UI,
            network, and database tiers; attach full-stack evidence and build
            provenance.
          </li>
          <li>
            <strong>In Testing:</strong> Ambiguous or intermittent anomalies
            surface; hold state transitions while diagnostic traces are gathered.
          </li>
          <li>
            <strong>Open with Linked Regressions:</strong> Adjacent features
            regress; file distinct defect tickets linked to the original issue
            while preserving primary scope.
          </li>
        </ul>

        <Callout type="warning" title="Integrity Over Velocity">
          An honest, unclosed ticket is an asset that protects production
          stability; a premature closure driven by deadline pressure is an
          operational liability.
        </Callout>
      </CourseContent>

      <CourseContent
        imageSrc="images/lms/issue/retest/SDecideStatus.png"
        imageAlt="Story about closing under deadline pressure"
        heading="The Pressure Closure"
        colorClass="story-course"
        id="story-decide-status"
      >
        <p>
          A transaction processing defect was marked <strong>Fixed</strong> the
          evening prior to a major release to fulfill a sprint burndown
          commitment. The verifier encountered intermittent timeout exceptions
          during testing, but avoided pushing back due to deadline pressure. No
          network payloads or server traces were attached.
        </p>
        <p>
          In production, the transaction failure manifested immediately across
          peak payment traffic, blocking customer checkouts. Audit reviews
          revealed the defect had been marked resolved without supporting
          evidence. The release had to be rolled back, causing direct commercial
          loss and severe organizational friction.
        </p>

        <Callout type="danger" title="The False Closure Liability">
          Certifying an unverified fix to satisfy schedule milestones
          inevitably shifts defects into production, compromising product
          stability and operational credibility.
        </Callout>

        <Callout type="info" title="Operational Takeaway">
          Ticket status integrity safeguards the product, the customer, and the
          engineering team. Defect closure requires demonstrable, verifiable
          runtime proof.
        </Callout>
      </CourseContent>

      <CourseContent
        imageSrc="images/lms/issue/retest/ShareProgress.png"
        imageAlt="Sharing retest results and progressing the ticket"
        heading="Sharing Results and Traceability"
        colorClass="lite-blue-r"
        id="retest-share-progress"
      >
        <p>
          Defect retesting is not complete until verification results are{" "}
          <strong>published, cross-linked, and communicated</strong>. A fix
          validated in isolation remains an invisible private action rather than
          an auditable event in the software lifecycle. Transparent sharing
          incorporates findings directly into the permanent release history.
        </p>

        <p>
          Sharing results establishes cross-functional alignment. Software
          engineers require proof of passing integration seams; product owners
          require confirmation that business logic holds; release managers
          require assurance that deployment risks have been systematically
          mitigated. Complete issue documentation ensures every stakeholder can
          trace the unbroken engineering chain:{" "}
          <strong>
            symptom &rarr; code diff &rarr; validation telemetry &rarr; release notes &rarr; Check Case catalog
          </strong>
          .
        </p>

        <h4>Core Sharing Protocols:</h4>
        <ul>
          <li>
            <strong>Attach Direct Artifacts:</strong> Upload full-viewport
            screenshots, network HAR traces, server logs, and SQL snapshots
            directly to the ticket.
          </li>
          <li>
            <strong>Link Code &amp; PR Repositories:</strong> Connect pull
            requests, Git commit SHAs, and CI/CD pipeline builds to the issue
            record.
          </li>
          <li>
            <strong>Cross-Link Regressions Bi-Directionally:</strong> Establish
            explicit relationships between originating defects and newly
            discovered ripple bugs.
          </li>
          <li>
            <strong>Communicate Promptly:</strong> Notify engineering and
            release leads immediately following test execution while run context
            is fresh.
          </li>
          <li>
            <strong>Preserve Clear Formatting:</strong> Ensure evidence and
            notes are structured clearly so non-testing stakeholders can interpret
            findings on sight.
          </li>
        </ul>

        <Callout type="info" title="The Complete Traceability Chain">
          Traceability connects:{" "}
          <strong>
            symptom &rarr; code diff &rarr; validation telemetry &rarr; release notes &rarr; Check Case catalog
          </strong>
          . Preserving this chain guarantees discovered system behavior becomes
          part of the living product blueprint.
        </Callout>
      </CourseContent>

      <Table
        heading="Meticulous Retest Audit Matrix"
        id="meticulous-retest-audit-matrix"
        colorClass="lite-blue"
        headers={documentationMatrixHeaders}
        accessors={documentationMatrixAccessors}
        rows={documentationMatrixRows}
      />

      <PrsnUttar
        heading="Document Meticulously"
        id="retest-document-meticulously-qacontent"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(DocumentMeticulously);