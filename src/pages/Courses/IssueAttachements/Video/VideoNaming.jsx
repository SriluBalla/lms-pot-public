import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function VideoNaming() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="video-naming-heading"
        heading="Structured File Naming for Motion Evidence"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/video/V-Name.png"
        imageAlt="Structured file naming convention for video defect evidence"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Filenames as Structured Metadata"
        headingLevel="h3"
        id="video-naming-overview"
      >
        <section aria-labelledby="video-naming-overview">
          <p>
            A video filename is not a disposable label; it functions as an indexed forensic
            metadata record. An engineered file name conveys the target application, runtime
            environment, component boundary, and observed defect before playback begins.
          </p>

          <p>
            Unstructured names such as <code>screen_record_01.mp4</code> or <code>bug.mov</code> force
            reviewers to download and watch media files merely to identify their context. Standardized
            nomenclature ensures evidence remains discoverable across storage volumes, ticketing
            attachments, terminal sessions, and CI audit pipelines.
          </p>

          <Callout type="tip">
            <strong>The Canonical Token Pattern:</strong> Video assets adhere to the deterministic
            schema:
            <br />
            <code>App(Platform-OS/Env):Module-Feature:Symptom_StepNN[_Modifier].mp4</code>
          </Callout>
        </section>
      </CourseContent>

      {/* 3. Token Anatomy & Structural Standards */}
      <CourseContent
        colorClass="green"
        heading="Anatomy of the POT Video Naming Standard"
        headingLevel="h3"
        id="video-naming-anatomy"
      >
        <section aria-labelledby="video-naming-anatomy">
          <p>
            Every filename consists of four primary structural blocks separated by colons and
            underscores to allow deterministic string parsing:
          </p>

          <Table
            heading="Video Filename Component Breakdown"
            id="table-video-naming-tokens"
            colorClass="green"
            headers={["Token Segment", "Format & Delimiters", "Operational Function", "Concrete Example"]}
            accessors={["segment", "format", "function", "example"]}
            rows={[
              {
                segment: "Application & Runtime",
                format: "App(Platform-OS/Env)",
                function: "Identifies application surface, device OS, browser engine, and deployment tier.",
                example: "Retail(Web-Chrome128/QA)",
              },
              {
                segment: "Functional Boundary",
                format: ":Module-Feature:",
                function: "Locates the exact functional subsystem and UI component undergoing execution.",
                example: ":Cart-ItemQuantity:",
              },
              {
                segment: "Observable Symptom",
                format: "SymptomVerb",
                function: "Concise description of the system failure or state breakdown.",
                example: "StepperNotUpdating",
              },
              {
                segment: "Step & Sequence Token",
                format: "_StepNN",
                function: "Maps the recording directly to the corresponding step in the Check Case or ticket.",
                example: "_Step02",
              },
              {
                segment: "Forensic Modifier",
                format: "[_Speed2x|_Before|_After|_60fps]",
                function: "Identifies playback alterations, comparative fixes, or high-speed frame sampling.",
                example: "_Speed2x",
              },
            ]}
          />

          <Callout type="warning">
            <strong>Filesystem Safety:</strong> Filenames must strictly use alphanumeric characters,
            hyphens (<code>-</code>), underscores (<code>_</code>), and colons (or dot separators on
            restricted storage systems). Whitespace, slashes, and special characters break automated
            scripts, curl payloads, and terminal downloads.
          </Callout>
        </section>
      </CourseContent>

      {/* 4. Operational Best Practices */}
      <CourseContent
        colorClass="green"
        heading="Operational Standards for Motion Asset Naming"
        headingLevel="h3"
        id="video-naming-best-practices"
      >
        <section aria-labelledby="video-naming-best-practices">
          <ul>
            <li>
              <strong>Lead with Environment Context:</strong> Place the application title and
              runtime tier at the start of the string to enable alphabetical sorting by tier in shared storage.
            </li>
            <li>
              <strong>Use Specific Outcome Verbs:</strong> Replace vague phrases with concrete failure
              terms: <code>FreezeOnMount</code>, <code>NetworkTimeout</code>, <code>LayoutOverlap</code>,
              <code>UnmountedDropdown</code>.
            </li>
            <li>
              <strong>Trace Step Sequences:</strong> Append sequential step numbers (<code>_Step01</code>,
              <code>_Step02</code>) to isolate multi-part flows into individual reviewable clips.
            </li>
            <li>
              <strong>Mask Identifier References:</strong> Append synthetic or masked database record
              IDs (e.g., <code>_OrdA1B2</code>) when correlating video clips with log traces. Never place
              unmasked customer email addresses or personal identification in file names.
            </li>
            <li>
              <strong>Comparative Pair Suffixes:</strong> Use <code>_Before</code> and <code>_After</code>
              suffixes when pairing the failing recording with the verification run on the candidate build.
            </li>
            <li>
              <strong>Explicit Encoding Extensions:</strong> Always use lowercase standard file
              extensions matching the actual container codec (<code>.mp4</code>). Avoid generic <code>.mov</code>
              or <code>.avi</code> formats that fail to render natively in web-based issue trackers.
            </li>
          </ul>

          <Callout type="info">
            <strong>Standardized Production Examples:</strong>
            <ul>
              <li><code>Retail(Web-Chrome128/QA):Cart-ItemQuantity:StepperNotUpdating_Step02.mp4</code></li>
              <li><code>Wallet(iOS17.5/PROD):Auth-Passcode:BiometricToastMissing_Step01_Before.mp4</code></li>
              <li><code>Admin(Web-Firefox124/STAGE):Reports-CSVExport:GatewayTimeout_Step03_Speed2x.mp4</code></li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      {/* 5. Concrete Forensic Case Studies */}
      <CourseContent
        colorClass="examples"
        heading="Forensic Realities: Asset Naming in Action"
        headingLevel="h3"
        id="video-naming-examples"
      >
        <section aria-labelledby="video-naming-examples">
          <article>
            <h4>1. Rapid Environment Triage Routing</h4>
            <p>
              <strong>Observable Incident:</strong> An API timeout bug is reported during a major release cycle.
              <br />
              <strong>Forensic Filename:</strong> <code>Billing(Web-Firefox120/QA):Invoices-Load:Timeout_Step01.mp4</code>.
              <br />
              <strong>Triage Outcome:</strong> The release manager routed the issue directly to the QA infrastructure
              team based on the filename alone, confirming the defect stemmed from an unscaled mock server in QA
              rather than a production regression.
            </p>
          </article>

          <article>
            <h4>2. Deterministic Before-and-After Verification</h4>
            <p>
              <strong>Observable Incident:</strong> Animation frame flutter observed in mobile WebKit.
              <br />
              <strong>Forensic Filename:</strong> <code>Studio(Web-Safari17/DEV):Nav-Drawer:FrameJank_Step02_Before.mp4</code> paired
              with <code>Studio(Web-Safari17/DEV):Nav-Drawer:SmoothTransition_Step02_After_60fps.mp4</code>.
              <br />
              <strong>Triage Outcome:</strong> The frontend architect validated the pull request without having
              to clone the branch or deploy a preview environment.
            </p>
          </article>

          <article>
            <h4>3. Multi-Step Execution Isolation</h4>
            <p>
              <strong>Observable Incident:</strong> Multi-tier registration stalls only upon completing the payment step.
              <br />
              <strong>Forensic Filename:</strong> <code>Portal(Android14/STAGING):Onboarding-Profile:Success_Step01.mp4</code> and
              <code>Portal(Android14/STAGING):Onboarding-Payment:TokenExpiry_Step02.mp4</code>.
              <br />
              <strong>Triage Outcome:</strong> Engineering immediately bypassed profile validation logic and
              focused investigation on the payment gateway session token lifecycle.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* 6. Common Anti-Patterns & Pitfalls */}
      <CourseContent
        colorClass="drawback"
        heading="Common Video Naming Anti-Patterns"
        headingLevel="h4"
        id="video-naming-drawbacks"
      >
        <section aria-labelledby="video-naming-drawbacks">
          <ul>
            <li>
              <strong>Generic Nomenclature:</strong> Labels such as <code>recording.mp4</code>, <code>screen.mov</code>,
              or <code>test.mp4</code> introduce ambiguity and risk collision during automated file uploads.
            </li>
            <li>
              <strong>Missing Runtime Context:</strong> Omitting the environment or browser tier prevents engineers
              from determining whether an issue is platform-specific without opening ticket comments.
            </li>
            <li>
              <strong>Whitespace &amp; Illegal Characters:</strong> Spaces and shell control characters (<code>?</code>,
              <code>&amp;</code>, <code>*</code>) break CLI downloads, cURL scripts, and continuous integration webhooks.
            </li>
            <li>
              <strong>Unbounded Length:</strong> File names exceeding 120 characters get truncated in issue tracker
              previews and filesystem dialogs.
            </li>
            <li>
              <strong>PII Contamination:</strong> Including raw email addresses, account passwords, or production credit
              card numbers within the filename creates an immediate security compliance violation.
            </li>
            <li>
              <strong>Inconsistent Token Delimiting:</strong> Mixing delimiters unpredictably (e.g., alternating between
              spaces, dots, and hyphens) disables automated regex-based asset indexing.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 7. Execution Verification Checklist */}
      <CourseContent
        colorClass="green"
        heading="Checklist for Standardized Asset Naming"
        headingLevel="h4"
        id="video-naming-checklist"
      >
        <section aria-labelledby="video-naming-checklist">
          <ul>
            <li>Begins with application name and runtime brackets: <code>App(Platform-OS/Env)</code>.</li>
            <li>Contains colon-delimited subsystem boundary: <code>:Module-Feature:</code>.</li>
            <li>Includes a concise, passive failure verb (e.g., <code>Timeout</code>, <code>Misaligned</code>).</li>
            <li>Includes step sequence tracking: <code>_StepNN</code>.</li>
            <li>Forensic modifiers appended where applicable (<code>_Speed2x</code>, <code>_Before</code>, <code>_After</code>).</li>
            <li>Zero whitespace or unescaped shell characters used.</li>
            <li>Customer PII excluded; synthetic record identifiers masked.</li>
            <li>File length contained within standard limits (&lt; 120 characters).</li>
            <li>Standard lowercase extension matches container encoding (<code>.mp4</code>).</li>
          </ul>
        </section>
      </CourseContent>

      {/* 8. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-video-naming"
        heading="Video Naming Standards"
        qaPairs={[
          {
            question: "Why should environment and platform brackets be placed at the very start of the filename?",
            answer:
              "Front-loading the application name and environment ensures assets sort cleanly by platform in directory views, shared buckets, and CI artifact tabs. Reviewers can instantly differentiate mobile Safari failures from desktop Chrome runs without opening the files."
          },
          {
            question: "How should operating systems with filename character restrictions handle colon delimiters?",
            answer:
              "If local operating systems or shared network drives restrict colon characters, substitute double hyphens or periods (e.g., App(Env)--Module-Feature--Symptom_Step01.mp4). The key is maintaining a consistent, parseable delimiter pattern across the team."
          },
          {
            question: "Is it acceptable to include record IDs or user IDs in a video filename?",
            answer:
              "Masked or synthetic record IDs (such as Order_A1B2 or User_987) are acceptable because they allow engineers to correlate files with database logs. Real customer PII, unhashed email addresses, and production phone numbers must never appear in filenames."
          },
          {
            question: "When should the _Speed2x modifier be applied to a filename?",
            answer:
              "The _Speed2x modifier is reserved for recordings where long idle wait states, polling loops, or batch background processing periods were accelerated during post-processing to save review time."
          },
          {
            question: "Should the video filename match the defect ticket title exactly?",
            answer:
              "The filename should share the primary technical tokens (application, component, symptom) with the ticket title to support search indexing, but it remains shorter and more structured to comply with filesystem safety rules."
          }
        ]}
      />
    </>
  );
}

export default memo(VideoNaming);