import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

/**
 * CCVisualEvidenceIntro.jsx
 * Foundational introduction to Check Case Visual Evidence.
 * Establishes the paradigm shift from reactive defect proof to proactive architectural blueprints.
 */
function CCVisualEvidenceIntro() {
  const strategicPlacementHeaders = [
    "Placement Instance",
    "Strategic Purpose",
    "The POT Capture Standard",
  ];
  const strategicPlacementAccessors = ["instance", "purpose", "capture"];
  const strategicPlacementRows = [
    {
      instance: <strong>Action Step Anchors</strong>,
      purpose: "Eliminates navigation ambiguity and DOM target guesswork.",
      capture:
        "The targeted interactive element in focus, anchored with neighboring landmarks for spatial orientation.",
    },
    {
      instance: <strong>Expected Results (Golden State)</strong>,
      purpose: "Defines the verified baseline of successful completion.",
      capture:
        "The fully mounted view showing resolved state, updated numeric counters, and bound data fields.",
    },
    {
      instance: <strong>State Transitions</strong>,
      purpose: "Verifies transient interface behaviors (hover, active focus, loading spinners).",
      capture:
        "Sequential panels demonstrating visual deltas across states without layout shifts.",
    },
    {
      instance: <strong>Technical Signals</strong>,
      purpose: "Exposes underlying frontend integrity and network contract stability.",
      capture:
        "Split view of the interface alongside DevTools showing clean Console logs and HTTP 200/201 Network status.",
    },
    {
      instance: <strong>Persistence Proof</strong>,
      purpose: "Proves UI mutations committed cleanly to the persistence tier.",
      capture:
        "Presentation success screen paired directly with an SQL record query or verified API response payload.",
    },
  ];

  const qaPairs = [
    {
      question:
        "Why are screenshots required when check case steps already provide written descriptions?",
      answer:
        "Prose is subjective, whereas running binaries are empirical. Written steps can be misinterpreted across distributed engineering teams, but an annotated 'Golden State' image establishes an unequivocal, objective visual contract for expected behavior.",
    },
    {
      question:
        "Does capturing comprehensive visual evidence introduce documentation overhead?",
      answer:
        "Documenting visual evidence during initial check case design requires seconds, yet prevents recurring sprint friction. It eliminates exploratory guesswork for manual executors, streamlines Playwright locator mapping for automation engineers, and eliminates false-positive defect reports.",
    },
    {
      question:
        "What constitutes the core operational link inside a check case visual?",
      answer:
        "The causal relationship connecting user action to system outcome. Every artifact must either point to the physical control initiating the movement or demonstrate the exact multi-tier system response that satisfies the verification contract.",
    },
    {
      question:
        "How does Identity Correlation accelerate engineering defect remediation?",
      answer:
        "Capturing unique runtime tokens (such as Order IDs, User GUIDs, or Transaction Correlation IDs) creates an immediate bridge between the visual presentation and server telemetry. Engineers can query logs and trace request lifecycles without requiring extensive exploratory recreation steps.",
    },
    {
      question:
        "What operational vulnerability occurs when documenting a 'Pass' without technical telemetry?",
      answer:
        "Visual interfaces can produce a Blind Pass—rendering a green 'Changes Saved' notification banner while background API network calls fail with HTTP 500 errors or database transactions roll back silently. Integrating DevTools and SQL snapshots validates the entire integrated stack rather than superficial browser pixels.",
    },
  ];

  return (
    <>
      <Heading
        heading="Visual Evidence: The Functional Blueprint"
        headingLevel="h2"
        id="visuals-strategy-heading"
      />

      <CourseContent
        imageSrc="images/lms/issue/screenshot/Screenshot.png"
        imageAlt="Visual evidence serving as a functional blueprint for test execution"
        imagePosition="right"
        colorClass="lite-blue-r"
        id="visuals-strategy"
      >
        <p>
          In traditional testing workflows, visual artifacts serve as{" "}
          <strong>reactive crime-scene evidence</strong>—captured only after a
          failure occurs to prove to developers that a defect exists. The POT
          architecture inverts this model entirely.
        </p>

        <p>
          Visual evidence in Check Cases shifts from merely proving a failure to{" "}
          <strong>defining the empirical standard</strong>. Rather than
          recording breakages, the Check Case documents the{" "}
          <strong>Product Truth</strong>, immortalizing the correct, settled
          behavior of working software as an authoritative functional blueprint.
        </p>

        <h4>The Concept of the &quot;Golden State&quot;</h4>
        <p>
          Check Case visual artifacts represent the <strong>Golden State</strong>
          —the verified, production-grade baseline of working software. While an
          issue report focuses on what broke, the Check Case visual defines what
          the running binary must deliver.
        </p>
        <p>
          This visual asset establishes an immutable source of truth for dynamic
          views. When styling tokens shift, elements misalign, or DOM nodes
          unmount unexpectedly, the visual blueprint highlights the divergence
          immediately—even when the application fails to throw a formal exception
          code.
        </p>

        <Callout type="info">
          <strong>The Functional Contract:</strong> Unlike defect evidence that
          documents an anomaly, Check Case visual artifacts define the{" "}
          <strong>Functional Contract</strong> of the system. They represent the
          visual baseline of software truth against which all future releases
          are evaluated.
        </Callout>

        <h4>Eliminating Cognitive and Procedural Friction</h4>
        <p>
          Integrating structured visual assets directly into Check Cases
          accelerates delivery velocity and hardens system understanding:
        </p>
        <ul>
          <li>
            <strong>Eliminating Interpretation Gaps:</strong> Visual anchors
            remove ambiguity from written actions. Directives such as &quot;Click
            button Save&quot; become indisputable when paired with a cleanly
            annotated control boundary.
          </li>
          <li>
            <strong>Accelerating Execution Velocity:</strong> Executors spend
            zero cognitive energy verifying whether the application is resting on
            the correct view, focusing immediately on functional evaluation.
          </li>
          <li>
            <strong>Establishing a Universal Baseline:</strong> Visual assets
            provide an objective frame of reference across architects,
            developers, and product leaders, transcending language differences
            and domain silos.
          </li>
          <li>
            <strong>The Playwright Automation Bridge:</strong> Visual blueprints
            provide automation engineers with explicit locator coordinates, page
            objects, and assertion targets, eliminating speculative clarifying
            sessions.
          </li>
        </ul>

        <Callout type="tip">
          <strong>The Settled Truth Axiom:</strong> If the running interface
          diverges from the Golden State blueprint, the functional contract is
          breached and the state is invalid—regardless of whether the application
          surfaced a visible error message.
        </Callout>
      </CourseContent>

      <Table
        heading="Strategic Placement: Where Visuals Deliver Maximum Fidelity"
        headingLevel="h3"
        id="visual-instances-table"
        colorClass="lite-blue"
        headers={strategicPlacementHeaders}
        accessors={strategicPlacementAccessors}
        rows={strategicPlacementRows}
      />

      <CourseContent
        imageSrc="images/lms/checkcase/visual/Anchoring.png"
        imageAlt="Anchoring visual evidence with environment and identity context"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Anchoring Visual Evidence in System Reality"
        headingLevel="h3"
        id="environment-anchors"
      >
        <p>
          An isolated image snippet without operational context is meaningless.
          To function as an architectural blueprint, visual artifacts must be
          firmly anchored to the host environment:
        </p>
        <ul>
          <li>
            <strong>The Address Bar Landmark:</strong> Capture the host URL and
            environment indicator (e.g., DEV, QA, STAGING) in foundational
            views to establish the exact system tier under evaluation.
          </li>
          <li>
            <strong>Identity Correlation (Entity Identifiers):</strong> Display
            explicit entity markers—such as Order IDs, Account Numbers, or UUIDs.
            This establishes a direct correlation between the presentation tier
            and server telemetry logs.
          </li>
          <li>
            <strong>Internationalization &amp; Localization (I18n / L10n):</strong>{" "}
            Maintain visual records of localized view variations to verify
            layout integrity across varying string lengths and right-to-left
            (RTL) text flows.
          </li>
        </ul>

        <Callout type="warning">
          <strong>The Over-Cropping Trap:</strong> Over-cropping renders visual
          evidence untrustworthy. Always preserve adjacent navigation headings
          and structural boundaries so reviewers can orient the view within the
          wider application architecture.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Visual Evidence Architectural"
        id="cc-visual-intro-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(CCVisualEvidenceIntro);