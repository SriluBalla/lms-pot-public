import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function ConfigEnvFiles() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/fileslogs/Config-Env.png`}
        imagePosition="right"
        colorClass="lite-blue-r"
        imageAlt="Configuration and environment files troubleshooting"
        heading="Config / Env Files: Explains Environment-Specific Issues"
        headingLevel="h2"
        id="config-env-files"
      >
        <p>
          Some issues only occur in <strong>specific environments</strong>.
          Attaching relevant config/env files explains why a feature works in
          one place but fails in another.
        </p>

        <h4>Why Config / Env Files Matter</h4>
        <ul>
          <li>
            Show differences in API base URLs, feature toggles, or build flags.
          </li>
          <li>
            Expose misconfigured keys, missing secrets, or incorrect endpoints.
          </li>
          <li>
            Clarify environment-only failures that can’t be reproduced
            elsewhere.
          </li>
          <li>Provide reproducible setup steps for developers/DevOps.</li>
        </ul>

        <h4>Attach Config Files When…</h4>
        <ul>
          <li>
            Feature works in <em>QA</em> but not in <em>Production</em>.
          </li>
          <li>
            API calls fail due to mismatched <code>BASE_URL</code> or proxy
            config.
          </li>
          <li>
            Flags/toggles enabled in one environment but disabled in another.
          </li>
          <li>
            Builds differ due to missing env variables or outdated configs.
          </li>
        </ul>

        <IssueExample
          heading="Example Scenario 1 — Wrong API Endpoint in Production"
          headingLevel="h4"
          labels={{ evidence: "Config:", why: "Why It Matters:" }}
          symptom={<>File upload works in staging, but fails in production.</>}
          evidence={
            <>
              <code>.env.prod</code> shows{" "}
              <code>API_BASE_URL=https://old-api.company.com</code>
            </>
          }
          impact={
            <>
              Should point to <code>https://api.company.com</code>.
            </>
          }
          why={<>Proves misconfigured endpoint in prod env (not code).</>}
          attach={
            <>
              <code>.env.prod</code> snippet with base URL + failing request log
            </>
          }
          issueTitle={
            <>
              “File uploads fail in prod due to outdated API_BASE_URL in env
              config.”
            </>
          }
        />

        <IssueExample
          heading="Example Scenario 2 — Feature Flag Missing in QA"
          headingLevel="h4"
          labels={{ evidence: "Config:", why: "Why It Matters:" }}
          symptom={<>“New Dashboard” feature visible in staging but not QA.</>}
          evidence={
            <>
              <code>FEATURE_NEW_DASHBOARD=true</code> exists in staging config
              but missing in QA.
            </>
          }
          impact={
            <>QA team cannot validate feature → delays release readiness.</>
          }
          why={
            <>
              Attaching both configs explains environment inconsistency
              instantly.
            </>
          }
          attach={
            <>
              <code>config.qa.json</code> + <code>config.staging.json</code>{" "}
              (redacted)
            </>
          }
          issueTitle={
            <>
              “New Dashboard not available in QA due to missing feature flag.”
            </>
          }
        />

        <Callout
          type="tip"
          title="Best Practices for Config Attachments"
          listItems={[
            "Only share relevant snippets (e.g., base URLs, flags) — redact secrets.",
            "Always include environment name + build version with configs.",
            "If configs differ, highlight differences with diff or side-by-side comparison.",
            "Pair config evidence with timestamped logs for clarity.",
          ]}
        />

        <p>
          Config/env files make “works on my machine” visible and actionable.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Attaching Files and Logs to Issues"
        id="qa-config-env"
        qaPairs={[
          {
            question:
              "Why do config/env files often explain environment-specific issues?",
            answer:
              "They capture the actual runtime setup—API endpoints, feature flags, secrets, and build variables—that differ between environments. This makes them the fastest way to expose environment-only bugs.",
          },
          {
            question:
              "What’s the minimum evidence I should attach for a config issue?",
            answer:
              "Include a timestamped snippet of the relevant config keys plus logs showing the failure. Redact secrets but make sure the evidence proves the mismatch.",
          },
          {
            question: "Why not attach the whole config file?",
            answer:
              "Full configs often contain sensitive data. Sharing targeted diffs or redacted snippets keeps evidence safe while still useful.",
          },
          {
            question:
              "How do config attachments support developers and DevOps?",
            answer:
              "They provide reproducible setup details and clarify what’s misconfigured. This saves time otherwise wasted chasing ‘works on my machine’ scenarios.",
          },
        ]}
      />
    </>
  );
}

export default memo(ConfigEnvFiles);
