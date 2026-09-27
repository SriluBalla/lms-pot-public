import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SegragatedTeams() {
  return (
    <>
      <hr />

      <CourseContent
        colorClass="head-color"
        heading="Segregated Teams — Mindset Matters"
        headingLevel="h1"
        id="why-mindset-head"
        data-testid="segregated-head"
      ></CourseContent>

      <CourseContent
        imageSrc={`images/lms/issue/retest/SegragatedTeams.png`}
        imageAlt="Bridging the gap between development and testing"
        id="why-mindset-matters"
        data-testid="segregated-mindset"
      >
        <section aria-labelledby="why-mindset-matters">
          <p>
            When development and testing happen in separate silos, the handoff is
            rarely clean. Developers document what they changed in their own
            shorthand, while testers must figure out what it means for users,
            environments, and business rules. This gap is where quality can either
            be lost or strengthened.
          </p>
          <p>
            Segregated setups demand more than box-ticking. Testers are not simply
            verifying a checklist — they are translators and investigators. Every
            pull request, commit note, and deploy guide is a clue, not a
            conclusion. The real job is to turn these fragments into a coherent
            story:
          </p>
          <ul>
            <li>What was broken?</li>
            <li>Why was it fixed now?</li>
            <li>How could the fix ripple into other parts of the system?</li>
            <li>What proof will show future readers that the outcome matched the intent?</li>
          </ul>
          <p>
            In this model, effective testing is less about trusting documentation
            and more about <strong>challenging</strong> it. The tester becomes the
            narrator of the issue’s journey — from symptom → fix → validation →
            verified outcome — leaving behind evidence that builds trust across teams.
          </p>
        </section>
      </CourseContent>

      {/* Step 1 */}
      <CourseContent
        colorClass="blue"
        heading="🔍 Step 1. Read the Dev’s Documentation"
        id="step-1-read-dev-docs"
        data-testid="segregated-step1"
      >
        <section aria-labelledby="step-1-read-dev-docs">
          <ul>
            <li><strong>PR (pull request):</strong> what changed and why.</li>
            <li><strong>Files touched:</strong> surface area (UI, API, DB).</li>
            <li><strong>Tests added/modified:</strong> what the dev thought was critical.</li>
            <li><strong>Comments/reviews:</strong> risks reviewers flagged.</li>
            <li><strong>Commit messages:</strong> edge conditions or debt addressed.</li>
            <li><strong>Deploy notes:</strong> configs, feature toggles, migrations, rollouts.</li>
          </ul>
          <Callout type="tip" title="Why this matters">
            Devs write from their lens. Translate dev-language (“fixed null
            check”) into user/business impact (“app no longer crashes when input
            left blank”).
          </Callout>
        </section>
      </CourseContent>

      {/* Step 2 */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="🗂 Step 2. Reconstruct the Scope Yourself"
        headingLevel="h2"
        id="step-2-reconstruct-scope"
        data-testid="segregated-step2"
      >
        <section aria-labelledby="step-2-reconstruct-scope">
          <p>Do not take notes at face value. Build an independent scope map:</p>
          <ul>
            <li><strong>Expected outcome:</strong> how behavior should now differ.</li>
            <li><strong>Blast radius:</strong> realistic adjacent breakages by module.</li>
            <li><strong>Environment/data hooks:</strong> migrations, schema changes, toggles, cache/CDN steps.</li>
          </ul>
          <Callout type="info" title="Why this matters">
            Relying only on dev notes risks blind spots. Testers add value by
            bridging code-level detail with product-level behavior.
          </Callout>
        </section>
      </CourseContent>

      {/* Step 3 */}
      <CourseContent
        colorClass="blue"
        heading="🧭 Step 3. Validate the Path to the Fix"
        headingLevel="h2"
        id="step-3-validate-path"
        data-testid="segregated-step3"
      >
        <section aria-labelledby="step-3-validate-path">
          <p>Half the battle is reaching the changed behavior:</p>
          <ul>
            <li>Does the deploy note explain how to reach the feature in the UI/API?</li>
            <li>Are special roles, flags, or seeded data required?</li>
            <li>If details are missing, ask early — avoid guessing cycles.</li>
          </ul>
          <Callout type="note" title="Why this matters">
            Expect enough clarity to reproduce conditions. A quick clarifying
            question early saves time for everyone.
          </Callout>
        </section>
      </CourseContent>

      {/* Step 4 */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="🧪 Step 4. Align with the “Why” of the Fix"
        headingLevel="h2"
        id="step-4-align-why"
        data-testid="segregated-step4"
      >
        <section aria-labelledby="step-4-align-why">
          <p>Ask: Why was this issue fixed? Crash, compliance, data integrity, or UX?</p>
          <ul>
            <li><strong>Compliance:</strong> test across multiple environments/roles.</li>
            <li><strong>Data integrity:</strong> verify fix and downstream reporting/exports.</li>
            <li><strong>User experience:</strong> validate both new and old flows for consistency.</li>
          </ul>
          <Callout type="tip" title="Why this matters">
            Knowing the “why” sharpens where to invest deep vs shallow testing.
          </Callout>
        </section>
      </CourseContent>

      {/* Step 5 */}
      <CourseContent
        colorClass="blue"
        heading="📎 Step 5. Retest with Documentation as Evidence, not Truth"
        headingLevel="h2"
        id="step-5-retest-evidence"
        data-testid="segregated-step5"
      >
        <section aria-labelledby="step-5-retest-evidence">
          <ul>
            <li>Treat PR/deploy notes as inputs — not gospel.</li>
            <li>Validate in action: does the fix behave as described?</li>
            <li>If notes say “affects only module X,” probe adjacent module Y for silent change.</li>
          </ul>
          <Callout type="warning" title="Why this matters">
            Documentation can be outdated or incomplete. Actual behavior is the source of truth.
          </Callout>
        </section>
      </CourseContent>

      {/* Step 6 */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="📝 Step 6. Close the Loop with Clear Tester Notes"
        headingLevel="h2"
        id="step-6-close-loop"
        data-testid="segregated-step6"
      >
        <section aria-labelledby="step-6-close-loop">
          <p>Make validation auditable:</p>
          <ul>
            <li>Quote relevant lines from PR/deploy notes in the retest record.</li>
            <li>Attach artifacts (screenshots, logs, queries) at the validation point.</li>
            <li>State what matched expectations and what diverged.</li>
          </ul>
          <Callout type="info" title="Why this matters">
            Clear notes build transparency and a durable audit trail across releases.
          </Callout>
        </section>
      </CourseContent>

      {/* Common Drawbacks */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks in Segragated Teams"
        headingLevel="h2"
        id="common-drawbacks"
        data-testid="segregated-drawbacks"
      >
        <section aria-labelledby="common-drawbacks">
          <ul>
            <li><strong>Lost context:</strong> assuming notes cover everything and missing regressions.</li>
            <li><strong>Assumed data state:</strong> fix only works with undocumented seeded data.</li>
            <li><strong>Config drift:</strong> works in Dev but not QA due to flags/toggles/configs.</li>
            <li><strong>Rubber-stamp risk:</strong> marking Fixed because development “did their part.”</li>
          </ul>
          <Callout type="tip" title="Habits that mitigate the drawbacks">
            <ul>
              <li>Rebuild scope from artifacts; never assume notes are complete.</li>
              <li>Document required data, roles, and toggles explicitly in the retest.</li>
              <li>Cross-check environment differences before declaring success.</li>
              <li>Hold the line on evidence — Fixed requires proof.</li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      {/* Key Insight */}
      <CourseContent
        colorClass="best-practices"
        heading="🌟 Key Insight"
        headingLevel="h2"
        id="key-insight"
        data-testid="segregated-key-insight"
      >
        <section aria-labelledby="key-insight">
          <p>
            In segregated setups, the tester’s role is <strong>translation</strong>:
          </p>
          <ul>
            <li>Translate dev-language into user/business impact.</li>
            <li>Translate deploy notes into environment reality.</li>
            <li>Translate fix scope into a targeted regression strategy.</li>
          </ul>
          <Callout type="tip" title="The tester as narrator">
            The strongest testers are narrators — reconstructing the story of the
            issue → fix → validation → outcome and leaving a trail of evidence others can trust.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Segregated Teams Retest"
        headingLevel="h2"
        id="segregated-teams-qacontent"
        data-testid="segregated-qa"
        qaPairs={[
          {
            question: "What is the tester’s role in segregated setups?",
            answer:
              "Translator, investigator, and narrator — turning dev artifacts into a coherent validation story with reproducible evidence."
          },
          {
            question: "How should scope be established?",
            answer:
              "Independently reconstruct scope from PRs, commits, and deploy notes; document expected outcomes, blast radius, and environment/data hooks."
          },
          {
            question: "Why challenge documentation rather than trust it?",
            answer:
              "Notes can be incomplete or stale. Actual behavior is the source of truth; documentation is an input to verify."
          },
          {
            question: "What evidence belongs in the retest record?",
            answer:
              "Quoted PR/deploy snippets for context, artifacts captured at the validation point (screenshots, logs, queries), and clear statements of matched vs. diverged behavior."
          },
          {
            question: "What common pitfalls should be avoided?",
            answer:
              "Assuming notes cover everything, relying on undocumented seeded data, ignoring config drift across environments, and rubber-stamping Fixed without proof."
          },
          {
            question: "What habits strengthen outcomes?",
            answer:
              "Rebuild scope, document required data/roles/toggles, cross-check environment differences, and require evidence for Fixed."
          }
        ]}
      />
    </>
  );
}

export default memo(SegragatedTeams);
