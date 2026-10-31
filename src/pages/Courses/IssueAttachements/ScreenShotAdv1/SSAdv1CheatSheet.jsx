import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

function SSAdv1CheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-screenshots-advanced-1"
        label="🖨 Print Advanced Screenshots (Part 1) Reference"
      />

      <article className="pcs-content" id="cheat-screenshots-advanced-1">
        {/* Module Title */}
        <CourseContent
          heading="📸 Advanced Screenshots Reference: Workflows & Interface State"
          headingLevel="h1"
          colorClass="white"
          id="ss-adv1-title"
        >
          <p>
            An operational reference for capturing{" "}
            <strong>complex, multi-screen, and multi-system</strong> visual
            evidence: single-page route identity, multi-page user journeys,
            cross-application admin-to-portal chains, design token UI/UX
            discrepancies, and ephemeral error messaging. Optimized for{" "}
            <strong>reproducibility</strong>, <strong>spatial context</strong>,
            and <strong>rapid defect isolation</strong>.
          </p>
        </CourseContent>

        {/* 1. Core Capture Domains */}
        <HeroTable
          heading="1️⃣ Capture Domains (Part 1 Scope)"
          id="ss-adv1-domains"
          colorClass="course-color"
          headers={["Forensic Scenario", "What to Capture (at a glance)"]}
          accessors={["scenario", "evidence"]}
          rows={[
            {
              scenario: "📄 Single-Page Isolation",
              evidence:
                "Complete page canvas with URL address bar and tab title visible; paired cropped inset focusing on the defect area.",
            },
            {
              scenario: "📑 Multi-Page Progression",
              evidence:
                "Sequential composite (1 → 2 → 3) maintaining consistent zoom and aligned headers/totals rows across route transitions.",
            },
            {
              scenario: "🧭 End-to-End Workflow Collage",
              evidence:
                "Multi-step journey (≤4 screens) showing state progression, shared entity IDs, and directional cause-and-effect vectors.",
            },
            {
              scenario: "🧱 Multi-App Integration Chain",
              evidence:
                "Canonical chain: Admin Configuration → Integration/Sync Job → Front-End Portal UI; highlights cross-tier data drops.",
            },
            {
              scenario: "🎨 UI/UX Token & Layout Deltas",
              evidence:
                "Live build contrasted against design spec or design tokens; explicit pixel calipers for spacing, padding, typography, and color values.",
            },
            {
              scenario: "❗ Error Messages & Ephemeral Dialogs",
              evidence:
                "Trigger action, exact verbatim text, visual placement (inline, banner, modal, toast), and nearby contextual field anchors.",
            },
          ]}
        />

        {/* 2. Capture Patterns & Composition Formats */}
        <HeroTable
          heading="2️⃣ Capture Patterns (Choose the Right Pattern)"
          id="ss-adv1-patterns"
          colorClass="course-color"
          headers={["Pattern", "Use When", "Operational Rules"]}
          accessors={["pattern", "useWhen", "rules"]}
          rows={[
            {
              pattern: "🧭 Workflow Collage (Annotated)",
              useWhen:
                "Short, linear multi-step journeys (≤4 screens) where state transitions require immediate visibility.",
              rules:
                "Maintain uniform zoom and color themes; use concise directional arrows; align identical entity IDs across panels.",
            },
            {
              pattern: "🔢 Numbered Sequential Stills",
              useWhen:
                "Journeys exceeding 4 screens, branching decision flows, or high-density forms.",
              rules:
                "Number each capture chronologically (Step 1, Step 2); retain address bar and active form controls in every frame.",
            },
            {
              pattern: "🔗 Cross-App Integration Panel",
              useWhen:
                "Administrative setup directly determines customer portal permissions, pricing, or visibility.",
              rules:
                "Follow the canonical chain (Admin → Sync/Job → Portal); correlate identical record keys across both interfaces.",
            },
            {
              pattern: "📏 Build vs. Mock Spec Overlay",
              useWhen:
                "Container collisions, margin collapses, typography drift, or component size discrepancies.",
              rules:
                "Place live screen side-by-side with design spec; annotate numerical deltas in pixels (px) or spacing tokens (rem).",
            },
            {
              pattern: "⚠️ Anchored Error Capture",
              useWhen:
                "Form validation failures, modal error dialogs, or system alert banners.",
              rules:
                "Preserve surrounding input fields and form headers; never crop to an isolated floating error badge.",
            },
          ]}
        />

        {/* 3. Essential Forensic Signals */}
        <HeroTable
          heading="3️⃣ Environmental Context & Traceability Signals"
          id="ss-adv1-signals"
          colorClass="course-color"
          headers={["Diagnostic Signal", "Operational Value", "Location"]}
          accessors={["signal", "value", "location"]}
          rows={[
            {
              signal: "Address Bar URL & Query Params",
              value:
                "Eliminates ambiguity regarding route paths, deep links, and environment tier (DEV, QA, STAGING, PROD).",
              location: "Browser chrome / address bar.",
            },
            {
              signal: "Browser Tab Title",
              value:
                "Confirms document title and active workspace or multi-tab context.",
              location: "Browser tab strip.",
            },
            {
              signal: "Persistent Entity Identifiers",
              value:
                "Enables engineering to correlate records across admin views and user-facing screens (e.g., Order ID, SKU, User ID).",
              location: "UI form headers, breadcrumbs, data tables.",
            },
            {
              signal: "Design Token / Computed Values",
              value:
                "Replaces subjective aesthetic opinion with verifiable numerical measurements.",
              location: "Figma specs, CSS computed dimensions.",
            },
            {
              signal: "System Clock & Timestamps",
              value:
                "Correlates UI interactions with background synchronization schedules or batch jobs.",
              location: "Application timestamp banner, OS taskbar.",
            },
          ]}
        />

        <Callout type="danger" title="Redaction and Data Protection">
          Redact Personally Identifiable Information (PII), customer credit
          cards, session tokens, and internal hostnames prior to uploading.
          Preserve data structure (field labels, table headers, primary key
          prefixes) so engineers can reproduce the scenario deterministically.
        </Callout>

        <Callout type="info" title="Ephemeral Message Handling">
          For transient toasts that dismiss automatically in under 3 seconds,
          capture the triggering action immediately or record a focused short
          video clip to verify appearance and dismissal timing.
        </Callout>

        {/* 4. Standardized Visual Markup Legend */}
        <HeroTable
          heading="4️⃣ Standardized Visual Markup Legend"
          id="ss-adv1-legend"
          colorClass="course-color"
          headers={["Visual Marking", "Semantic Meaning", "Operational Application"]}
          accessors={["marking", "meaning", "application"]}
          rows={[
            {
              marking: "🟥 Red Box / Border",
              meaning: "Defective Component / Error",
              application:
                "Surrounds failing form fields, misaligned containers, or error banners.",
            },
            {
              marking: "🟦 Blue Box / Border",
              meaning: "Reference / Context Anchor",
              application:
                "Identifies route markers, valid admin settings, or reference tokens.",
            },
            {
              marking: "🟩 Green Box / Border",
              meaning: "Expected / Verified Baseline",
              application:
                "Highlights expected values or post-fix verification states.",
            },
            {
              marking: "➡️ Red Arrow",
              meaning: "Defective Causal Flow",
              application:
                "Points from triggering action to resulting UI failure or collision.",
            },
            {
              marking: "➡️ Blue / Gray Arrow",
              meaning: "Journey Sequence",
              application:
                "Connects sequential steps across panels in a workflow collage.",
            },
            {
              marking: "🔢 Step Number Badges",
              meaning: "Chronological Order",
              application:
                "Enforces reproduction order (1, 2, 3) across multi-screen flows.",
            },
          ]}
        />

        {/* 5. Canonical Filename Pattern */}
        <CourseContent
          colorClass="course-color"
          heading="5️⃣ Canonical File Naming Standard"
          headingLevel="h2"
          id="ss-adv1-naming"
        >
          <p>
            Filename metadata must communicate execution context, component
            identity, and sequence when assets are downloaded locally or
            reviewed outside the issue tracker.
          </p>
          <p>
            <strong>Pattern:</strong>{" "}
            <code>
              App_Area_ScreenOrObject_Symptom[_State|StepN].ext
            </code>
          </p>
          <ul>
            <li>
              <strong>Single Page Insets:</strong>{" "}
              <code>Web_Checkout_CartSummary_DisabledSubmitButton_Full.png</code>{" "}
              and <code>..._Inset.png</code>.
            </li>
            <li>
              <strong>Multi-Page Workflows:</strong>{" "}
              <code>Retail_OrderFlow_CartToPayment_DiscountMissing_Step01.png</code>,{" "}
              <code>..._Step02.png</code>.
            </li>
            <li>
              <strong>Multi-App Chains:</strong>{" "}
              <code>01_Admin_TaxRuleSet_7Pct.png</code> &rarr;{" "}
              <code>02_Checkout_TaxRenders_10Pct.png</code>.
            </li>
            <li>
              <strong>UI/UX Discrepancies:</strong>{" "}
              <code>Portal_Navbar_PrimaryCTA_PaddingOverflow_SpecDelta.png</code>.
            </li>
          </ul>
        </CourseContent>

        {/* 6. Execution Verification Checklist */}
        <CourseContent
          colorClass="check-list"
          heading="✅ Verification Checklist (Before Attaching Evidence)"
          headingLevel="h2"
          id="ss-adv1-checklist"
        >
          <ul>
            <li>
              Browser address bar, URL route, and tab title remain visible in
              full-page captures.
            </li>
            <li>
              Single-page issues provide both a full context capture and a
              focused inset for the defect.
            </li>
            <li>
              Multi-page composites maintain chronological order (1 &rarr; 2
              &rarr; 3) with aligned headers and consistent zoom.
            </li>
            <li>
              Cross-application evidence follows the canonical sequence (Admin
              &rarr; Sync/Job &rarr; User UI).
            </li>
            <li>
              Shared entity IDs (order numbers, account IDs) remain visible
              across all workflow panels.
            </li>
            <li>
              UI/UX issues document numerical measurements (px, rem, hex)
              against the design spec.
            </li>
            <li>
              Error messages capture the triggering action, surrounding
              fields, and exact verbatim text.
            </li>
            <li>
              Annotations follow the organization-wide color legend without
              obscuring critical UI elements.
            </li>
            <li>
              All sensitive customer data, credentials, and authentication
              tokens are sanitized.
            </li>
          </ul>
        </CourseContent>

        {/* 7. Pragmatic Inquiry-Driven Dialogue */}
        <PrsnUttar
          id="qa-screenshots-advanced-1"
          dataTestId="qa-screenshots-advanced-1"
          ariaLabel="Q&A on Workflows and Interface State Visual Evidence"
          heading="Advanced Screenshots: Workflows & Interface State"
          qaPairs={[
            {
              question:
                "Why should full-page captures be retained when an inset crop is clearer?",
              answer:
                "A tight crop isolates the visual symptom but removes the address bar, route parameters, and parent landmarks. Pairing a full-window capture with a cropped inset ensures reviewers verify the active environment and page identity while examining the defect in detail.",
            },
            {
              question:
                "When should a workflow collage be preferred over sequential individual screenshots?",
              answer:
                "Use a single annotated collage for short, linear journeys of four screens or fewer. If the journey branches, contains extensive form steps, or text becomes illegible when merged, transition to a numbered sequence of individual screenshots.",
            },
            {
              question:
                "How does multi-application evidence prevent cross-team finger-pointing?",
              answer:
                "Capturing the administrative configuration, the background synchronization event, and the end-user interface in a single narrative identifies the exact layer where data diverged, preventing frontend and backend teams from disputing ownership.",
            },
            {
              question:
                "What makes UI/UX discrepancy evidence actionable for developers?",
              answer:
                "Replacing subjective descriptions like 'button spacing looks wrong' with an overlay or side-by-side comparison that lists exact numerical deltas (e.g., 24px actual vs. 16px design token) against the design specification.",
            },
            {
              question:
                "How should error messages be captured when they appear inside modal dialogs?",
              answer:
                "Capture the entire modal along with the background interface to show the context of the user action that triggered the modal, ensuring error codes, correlation IDs, and form inputs are clearly visible.",
            },
            {
              question:
                "How should files be organized when a single workflow produces multiple screenshots?",
              answer:
                "Prefix each filename with a zero-padded chronological step index (e.g., Step01, Step02) and include the application domain and screen name to preserve execution order when files are downloaded locally.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(SSAdv1CheatSheet);