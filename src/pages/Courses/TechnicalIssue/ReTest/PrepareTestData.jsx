import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function PrepareTestData() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/retest/PrepData.png`}
        imageAlt="Preparing precise, intentional test data for retest"
        heading="Prepare Test Data"
        headingLevel="h1"
        id="retest-prepare-data"
      >
        <section aria-labelledby="retest-prepare-data">
          <p>
            Even with the fix deployed, the test is only as good as the data
            used to trigger the behavior. A retest cannot rely on generic or
            convenient accounts. Data must be crafted or selected intentionally
            so it mirrors the original failure conditions. Without precision,
            retests risk validating the wrong thing or missing regressions that
            surface only with specific data combinations.
          </p>

          <p>
            Test data is not static — it ages and changes. An account that was 3
            months old during the original failure might now be 6 months old; a
            coupon valid yesterday might now be expired. Unless data freshness
            is checked, results can be misleading. Recording exact identifiers
            in the ticket (usernames, order IDs, product SKUs, coupon codes)
            makes the retest reproducible months later and turns it into a
            durable knowledge artifact.
          </p>

          <h4>Key actions include:</h4>
          <ul>
            <li>
              Trigger the fix with intentional, precise data that reflects the
              original failure conditions.
            </li>
            <li>
              Create or load data that reproduces the issue exactly, including
              edge cases (expired coupon, locked account, duplicates).
            </li>
            <li>
              Record identifiers in notes (usernames, order IDs, product SKUs,
              coupon codes, session IDs if applicable).
            </li>
            <li>
              Validate time-based conditions (for example, account age &gt; 90
              days, promotion windows, SLA timers).
            </li>
            <li>
              Include role/permission and localization variations when relevant
              to the defect.
            </li>
            <li>
              Avoid reusing stale data that no longer triggers the condition;
              regenerate or refresh as needed.
            </li>
          </ul>

          <Callout type="tip" title="Data naming pattern">
            Name artifacts predictably to aid traceability:{" "}
            <strong>ISSUEID_ENV_AREA_YYYYMMDD-HHMM</strong>. Apply consistently
            to files, screenshots, exported CSVs, and seed scripts.
          </Callout>

          <Callout type="warning" title="Precision prevents false results">
            Vague inputs (for example, “valid account”) hide critical variables.
            Precision in data and identifiers prevents false passes and false
            failures.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Test Data Preparation"
        headingLevel="h2"
        id="retest-prepare-data-qacontent"
        qaPairs={[
          {
            question: "What defines intentional test data for a retest?",
            answer:
              "Data that mirrors the original failure conditions, including exact inputs, states, and timing. It should be capable of reproducing the defect before verifying the fix.",
          },
          {
            question:
              "Which identifiers should be captured for reproducibility?",
            answer:
              "Usernames, order IDs, product SKUs, coupon/promo codes, invoice IDs, session or correlation IDs, and any seed script names or dataset versions used.",
          },
          {
            question: "How should time-sensitive data be handled?",
            answer:
              "Re-validate freshness (e.g., account age thresholds, promo validity windows, token expirations) and regenerate or adjust data when aging alters behavior.",
          },
          {
            question: "What risks come from reusing generic or stale accounts?",
            answer:
              "They can mask the original defect, create false passes, or fail to trigger edge conditions, leading to incomplete validation and missed regressions.",
          },
          {
            question:
              "How should roles, permissions, and locale affect data choice?",
            answer:
              "Select or construct data sets per relevant role/permission and locale to ensure the fix holds under real access constraints and formatting rules.",
          },
          {
            question: "What belongs in retest notes regarding data?",
            answer:
              "Exact identifiers used, how the data was created or loaded, any preconditions (feature flags, config), and confirmations of time-based criteria.",
          },
        ]}
      />

      <CourseContent
        imageSrc={`images/lms/issue/retest/SPrepData.png`}
        imageAlt="Story about wrong data breaking the retest"
        heading="Story: The Wrong Data Breaks the Retest"
        headingLevel="h2"
        colorClass="purple"
        id="story-prepare-data"
      >
        <p>
          An issue was reported where a coupon expired on checkout caused a
          server error. The developer fixed the flow so expired coupons would
          display a proper error message.
        </p>
        <p>
          The tester retested using a “valid” coupon code — checkout succeeded,
          and the ticket was marked <strong>Fixed</strong>. But production users
          kept reporting crashes with expired coupons. When support escalated,
          it turned out the tester had never recreated the original failing
          condition (an expired code).
        </p>

        <h4>Lesson learned</h4>
        <p>
          If the data doesn’t match the bug, the retest doesn’t match the fix.
          Finance had to issue refunds, Tester's credibility took a hit, and a
          hotfix had to be deployed.
        </p>
      </CourseContent>
    </>
  );
}

export default memo(PrepareTestData);
