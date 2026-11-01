import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function SetUpEnv() {
  const environmentDisciplineColumns = [
    {
      title: "Ad-Hoc Environment Assumptions",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Jumping into any available lower tier without checking the active commit hash.",
        "Assuming QA and Stage share identical feature flags, database schemas, and ingress routes.",
        "Ignoring browser caching, Cloudflare/CDN edge propagation, and service worker states.",
        "Filing 'Not Fixed' defect bounces against code that was never actually deployed to that instance.",
        "Executing verification during active CI/CD deployment runs, triggering 'The Blind Pass'.",
      ],
    },
    {
      title: "POT Deterministic Environment Audit",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Verifying git commit SHA, build version, and pipeline ID before touching running binaries.",
        "Auditing runtime configuration toggles, LaunchDarkly flags, and tier-specific parameters.",
        "Purging client caches, validating CDN invalidation, and executing hard browser refreshes.",
        "Confirming environment isolation so test runs never cross-wire with production databases.",
        "Attaching explicit environment provenance to the retest record for audit reproducibility.",
      ],
    },
  ];

  const verificationMatrixHeaders = [
    "Verification Vector",
    "Underlying Failure Mode",
    "Audit Protocol",
    "Diagnostic Artifact",
  ];

  const verificationMatrixAccessors = [
    "vector",
    "failureMode",
    "protocol",
    "artifact",
  ];

  const verificationMatrixRows = [
    {
      vector: "Build & Commit Provenance",
      failureMode: "Testing stale binaries before release pipeline finishes deploying.",
      protocol: "Inspect /health or /version JSON endpoints to confirm target commit hash.",
      artifact: "Active Git SHA, pipeline build number, deployment timestamp.",
    },
    {
      vector: "Runtime Feature Flags",
      failureMode: "Target code is merged but suppressed by an inactive toggle rule.",
      protocol: "Query feature flag provider API or inspect browser bootstrap payload.",
      artifact: "Flag state payload, user targeting allocation rule.",
    },
    {
      vector: "Edge CDN & Static Caching",
      failureMode: "Browser executes stale JavaScript bundles while backend services run new code.",
      protocol: "Execute cache-busting network reload and audit asset hash query strings.",
      artifact: "Network response headers (CF-Cache-Status, ETag, Cache-Control).",
    },
    {
      vector: "Database Schema Parity",
      failureMode: "Code expects newly added columns, but migration script failed to execute.",
      protocol: "Verify table schema definitions and foreign key constraints directly in SQL.",
      artifact: "Database migration table row, query schema snapshot.",
    },
    {
      vector: "Ingress / Route Configuration",
      failureMode: "API gateway points to deprecated microservice host in lower tier.",
      protocol: "Trace outbound HTTP request URL and inspect reverse proxy forwarding.",
      artifact: "HAR log, base service URL config diff.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is environment verification the non-negotiable first step in a retest?",
      answer:
        "Executing verification steps against an unconfirmed tier invalidates all subsequent findings. If the remediated build is absent, a working fix appears broken; if configuration flags diverge, a broken fix appears to pass. Verification confirms the target software binary is actually under test before time is invested.",
    },
    {
      question: "What specific identifiers must be documented in retest evidence?",
      answer:
        "The retest record must include the target environment tier (QA, Stage), explicit git commit SHA, CI/CD pipeline build number, deployment completion timestamp, and the evaluated state of all relevant runtime feature toggles.",
    },
    {
      question: "How does a practitioner prevent false defect re-openings caused by deployment lag?",
      answer:
        "By never relying on verbal 'it is ready' statements. The practitioner checks deployment pipeline logs or queries application version metadata endpoints directly, confirming the specific release candidate finished deploying before launching test runs.",
    },
    {
      question: "Why do configuration discrepancies between QA and Stage produce false retest results?",
      answer:
        "Lower tiers often differ in API base URLs, mock server toggles, authentication realms, or worker polling intervals. A defect resolved against QA mocks may fail immediately in Staging when connected to real upstream service contracts.",
    },
    {
      question: "How does browser and edge caching disguise unresolved defects?",
      answer:
        "When static assets (JavaScript, CSS) are cached locally or across CDN edges, the browser executes pre-fix bundle logic against remediated backend endpoints. Auditing response cache headers and using clean browser profiles guarantees verification runs against updated assets.",
    },
    {
      question: "What is the operational risk of running a retest during active CI/CD deployments?",
      answer:
        "Deploying during verification causes dirty state collisions, intermediate 502 Bad Gateway responses, and broken database locks. Testing must occur only after deployment pipelines settle completely.",
    },
    {
      question: "How do blue/green and canary deployments complicate retest verification?",
      answer:
        "Canary deployments route only a fraction of user requests to the new build. Without verifying that test sessions are explicitly pinned to the updated container instance, a practitioner might validate the older container without realizing it.",
    },
    {
      question: "What should be done if a bug reproduces in QA but passes in Stage?",
      answer:
        "Retest status is suspended. The practitioner performs a configuration diff between QA and Stage manifests, comparing build versions, database migration levels, and environment flags to isolate the operational discrepancy.",
    },
    {
      question: "Why should database connection strings be audited before testing state-heavy fixes?",
      answer:
        "To verify environment isolation. A misconfigured lower tier pointing to a shared database cluster can mutate live staging records or cross-contaminate unrelated sprint testing.",
    },
    {
      question: "How does the POT standard handle 'Works in Dev, Broken in QA' disputes?",
      answer:
        "Disputes are resolved using empirical telemetry: side-by-side git SHAs, runtime configuration dumps, database snapshots, and network traces. Factual system state replaces developer-tester friction.",
    },
  ];

  return (
    <>
      <Heading
        heading="Set Up the Right Environment"
        id="set-up-the-right-environment"
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/RightEnv.png"
        imageAlt="Setting up the correct environment before retesting"
        heading="Set Up the Right Environment"
        colorClass="lite-blue-r"
        id="retest-right-environment"
      >
        <p>
          Retesting in an unverified environment is the fastest route to
          invalidated engineering results. Even when execution steps are
          deterministic and input datasets are verified, validating against an
          outdated build or mismatched configuration distorts system reality: a
          functional fix appears broken, or a flawed fix appears resolved.
          Every disciplined retest starts with rigorous environment
          verification.
        </p>

        <p>
          Environment verification requires confirming the exact deployment tier
          (Dev, QA, Stage), validating active git commit SHAs, and checking
          pipeline IDs before executing test actions. Modern architectures rely
          on runtime configuration: feature flags, canary percentages, edge CDN
          rules, and blue/green container routings. Documenting these
          variables directly within the retest record ensures findings are
          repeatable and defendable across engineering audits.
        </p>

        <h4>Core Verification Protocols:</h4>
        <ul>
          <li>
            <strong>Verify Build Provenance:</strong> Confirm the software
            binary under test incorporates the exact pull request merge or
            commit hash.
          </li>
          <li>
            <strong>Validate Tier Designation:</strong> Execute against the
            intended environment rather than unaligned adjacent sandboxes.
          </li>
          <li>
            <strong>Audit Configuration Flags:</strong> Inspect active runtime
            toggles, feature flags, and environment variables.
          </li>
          <li>
            <strong>Bust Client Caching:</strong> Invalidate CDN edge caches,
            clear service workers, and inspect asset hashes.
          </li>
          <li>
            <strong>Guard the Settled Threshold:</strong> Ensure deployment
            pipelines have terminated cleanly before initiating execution.
          </li>
        </ul>

        <Callout type="danger" title="False Failure Waste">
          Environment misalignments are the primary cause of false defect
          bounces. Every invalid &quot;Not Fixed&quot; status wastes engineering
          bandwidth and erodes organizational trust.
        </Callout>
      </CourseContent>

      <Columns
        heading="Environment Verification Paradigms"
        id="environment-verification-paradigms"
        colorClass="lite-blue"
        columns={environmentDisciplineColumns}
      />

      <Table
        heading="Environment Verification Matrix"
        id="environment-verification-matrix"
        colorClass="lite-blue-r"
        headers={verificationMatrixHeaders}
        accessors={verificationMatrixAccessors}
        rows={verificationMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SRightEnv.png"
        imageAlt="Story: Testing the wrong build"
        heading="The Stale Build Trap"
        colorClass="story-course"
        id="the-stale-build-trap"
      >
        <p>
          A high-severity calculation defect in an invoice generation engine
          caused summary totals to misalign with line-item aggregates. The
          backend engineer committed a patch, merging the remediation under
          build <strong>2025.09.07-114</strong>.
        </p>
        <p>
          The assigned verifier accessed the QA environment and immediately
          executed verification steps. The calculation error reproduced,
          prompting the verifier to mark the ticket <strong>Not Fixed</strong>{" "}
          and return it to the development queue. The engineering team spent
          hours debugging application code, unable to reproduce the failure in
          their local branches.
        </p>
        <p>
          A release engineer later reviewed deployment logs and revealed that the
          QA environment was still running build{" "}
          <strong>2025.09.07-109</strong>—the CI/CD pipeline had staged the fix
          in the preview tier instead. Bypassing environment verification
          created false-negative reporting, delayed release timelines, and
          burned valuable engineering capacity.
        </p>

        <Callout type="warning" title="Binary Verification First">
          Never assume an environment has updated simply because a pull request
          merged. Always confirm the active git SHA and build version
          directly from the deployment container.
        </Callout>

        <Callout type="info" title="Systemic Consequence">
          A missing build check turns valid engineering solutions into phantom
          regressions. Inspecting build provenance protects release cadence
          and preserves team credibility.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Set Up the Right Environment"
        id="environment-verification-inquiry"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SetUpEnv);