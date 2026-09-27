import CourseContent from "@/components/Course/CourseContent";

export default function DataFailures() {
  return (
    <CourseContent
      imageSrc={`${import.meta.env.BASE_URL}images/lms/defect-report/SS-DataPer.png`}
      imageAlt="Capturing and Reporting Data Persistence Failures"
      imagePosition="right"
      colorClass="lite-blue-r"
      heading="Reporting Data Persistence Failures"
      id="data-persistence"
    >
      <section aria-labelledby="data-persistence">
        <p>
          Data persistence issues occur when saved information is lost, altered unexpectedly,
          or never written to the database. These failures can frustrate users, compromise
          data integrity, and cause serious business impact. A clear, chronological record
          allows developers to replay and diagnose the exact scenario from start to finish.
        </p>

        <h3>What to Capture (in Order)</h3>
        <ol>
          <li>
            <strong>Initial state:</strong> Show the data exactly as it appears <em>before</em> any action.
            <ul>
              <li>Filled form fields before clicking “Save”.</li>
              <li>Shopping cart contents before checkout.</li>
              <li>Existing profile data before editing.</li>
            </ul>
          </li>
          <li>
            <strong>Actions performed:</strong> Document precise steps that affect the data.
            <ul>
              <li>Form submissions, page reloads, or navigation events.</li>
              <li>Clicking “Save”, “Update”, “Submit”, or “Delete”.</li>
              <li>API-triggering actions like bulk imports or uploads.</li>
              <li>Any loaders, confirmation messages, or error toasts seen.</li>
            </ul>
          </li>
          <li>
            <strong>Final state:</strong> Show the result after the action, and highlight the discrepancy from the expected outcome.
            <ul>
              <li>Data missing from UI.</li>
              <li>Partial updates applied.</li>
              <li>Incorrect values after save (e.g., reset to default).</li>
            </ul>
          </li>
        </ol>

        <h3>Examples of Data Persistence Failures</h3>
        <article>
          <h4>Form Submission Not Saved</h4>
          <ul>
            <li><strong>Initial:</strong> Profile form fully populated.</li>
            <li><strong>Action:</strong> Click Save; success toast appears.</li>
            <li>
              <strong>Final:</strong> After reload, fields are blank (Network tab shows{" "}
              <code>200 OK</code> but response payload lacks updated entity).
            </li>
          </ul>
        </article>

        <article>
          <h4>Cart Quantity Resets</h4>
          <ul>
            <li><strong>Initial:</strong> Cart shows 3 items.</li>
            <li><strong>Action:</strong> Proceed to Checkout → navigate back.</li>
            <li>
              <strong>Final:</strong> Cart shows 1 item (DB snapshot still has quantity=3 → UI/session desync).
            </li>
          </ul>
        </article>

        <article>
          <h4>Profile Image Not Updating</h4>
          <ul>
            <li><strong>Initial:</strong> Old avatar visible.</li>
            <li><strong>Action:</strong> Upload new image; “Updated” confirmation appears.</li>
            <li>
              <strong>Final:</strong> Refresh still shows old image (Network{" "}
              <code>304 Not Modified</code>; likely missing cache-busting or stale CDN asset).
            </li>
          </ul>
        </article>

        <h3>Optional Context to Strengthen Reports</h3>
        <ul>
          <li><strong>Database snapshots:</strong> Before/after SQL queries or admin panel views confirming writes, updates, or rollbacks.</li>
          <li><strong>Browser DevTools (Network):</strong> Failed or partial API calls, missing/incorrect payload fields, caching headers.</li>
          <li><strong>Timestamps &amp; session info:</strong> Time of action, token expiry, session duration.</li>
          <li><strong>Environment details:</strong> App version, browser, OS, device, network type, feature flags, or A/B tests.</li>
          <li><strong>Reproduction rate:</strong> Always, sometimes, or only under certain conditions.</li>
        </ul>

        <h3>Capture Tips & Checklist</h3>
        <ul>
          <li>
            Use a combination of <strong>screenshots</strong> and a short <strong>video clip</strong> to show the action step. 
            Annotate with <span style={{ color: "red" }}>red boxes</span> for the problem area and 
            <span style={{ color: "blue" }}> blue boxes</span> for reference/setup.
          </li>
          <li>
            Record <strong>exact steps</strong> and relevant identifiers (record ID, email, order number) so the issue can be reproduced on the same entity.
          </li>
          <li>If possible, attach a minimal <strong>test dataset</strong> used during the scenario.</li>
          <li>Ensure the <strong>initial state</strong> is captured before any action.</li>
          <li>Show the <strong>action sequence</strong> clearly (submit / reload / navigate).</li>
          <li>Capture the <strong>final state</strong> with the discrepancy highlighted.</li>
          <li>Include optional <strong>DB/Network evidence</strong> and timestamps.</li>
          <li>Note <strong>environment details</strong> such as app build, browser/version, and OS.</li>
        </ul>
      </section>
    </CourseContent>
  );
}
