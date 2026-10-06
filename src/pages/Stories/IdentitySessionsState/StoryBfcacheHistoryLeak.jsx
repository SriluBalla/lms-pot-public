import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryBfcacheHistoryLeak() {
  return (
    <article className="story-module" id="story-bfcache-history-leak">
      <Heading
        heading="NovaHealth: Patient Record Portal: Logout: Back button: shows Sensitive Session Data"
        headingLevel="h2"
        id="bfcache-leak-heading"
      />

      <CourseContent
        imageSrc="images/story/LogoutBackButton.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Browser Back button retrieving sensitive patient health records directly from local bfcache memory after session logout"
      >
        <p>
          A healthcare provider launched an online patient portal displaying diagnostic records and prescription histories. 
          The compliance requirement was unambiguous: <em>&quot;When a patient clicks &apos;Log Out&apos;, the active session 
          must terminate immediately, and all private health data must be inaccessible without re-authentication.&quot;</em>
        </p>
        <p>
          The automated test suite executed in headless Chrome. The runner logged in, navigated to the medical summary view, 
          clicked &quot;Log Out,&quot; confirmed the application routed to <code>/login</code>, and asserted that the session cookie 
          was deleted. The check was marked green and certified compliant.
        </p>
        <p>
          In hospital waiting areas and shared clinic terminals, patient privacy was completely compromised.
        </p>
        <p>
          A patient reviewed their blood test panels on a shared library terminal and clicked &quot;Log Out.&quot; The application 
          destroyed the cookie and redirected the screen to <code>/login</code>. The patient stood up and walked away. Minutes later, 
          another visitor sat at the terminal and clicked the browser&apos;s native Back button.
        </p>
        <p>
          Because the server failed to send explicit <code>Cache-Control: no-store</code> headers on dynamic HTML responses, the 
          browser&apos;s native Back-Forward Cache (bfcache) restored the complete DOM tree directly from operating system memory. 
          The browser never sent a network request, completely bypassing the backend authentication check. The second visitor was 
          presented with the previous patient&apos;s full medical history, prescription details, and lab diagnoses in plain view.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Dynamic document responses lacked <code>Cache-Control: no-store</code> directives, allowing 
          modern browser Back-Forward Caches (bfcache) to preserve and restore rendered DOM snapshots from client memory.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing logout exclusively through forward redirects rather than challenging 
          post-logout browser history, bfcache memory, and native navigation controls.
        </p>
      </Callout>

      <Columns
        heading="The Forensic Divergence"
        headingLevel="h3"
        columns={[
          {
            title: "QA Checking",
            colorClass: "red-c",
            itemsAs: "ul",
            items: [
              <><strong>Terminal Redirect Check:</strong> Asserted that clicking Log Out returned the browser URL to /login and cleared cookies.</>,
              <><strong>Headless History Absence:</strong> Ran test cases in single-operation browser contexts that did not simulate physical browser Back/Forward traversal.</>,
              <><strong>Network-Centric Assumption:</strong> Assumed clearing the backend token protected client-side rendered views from offline DOM restoration.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates privacy enforcement inside live browser runtimes with native navigation engines and memory caches active.</>,
              <><strong>Physical Traversal Testing:</strong> Exercises post-logout hardware Back buttons, history replays, and window restoration to expose cached PII.</>,
              <><strong>The Release Demo:</strong> Demonstrates post-logout Back button navigation live on physical browsers, proving client-side memory clears completely.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-bfcache-history-leak"
        heading="The Post-Logout History Exposure"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why does clicking the browser Back button bypass server-side authentication checks?",
            answer:
              "Modern browsers use a Back-Forward Cache (bfcache) that stores a complete snapshot of the page in memory, including its JavaScript state and DOM tree. When a user navigates Back, the browser loads the snapshot directly from memory without making a network request, bypassing server-side auth validation completely.",
          },
          {
            question: "What headers and client-side listeners are required to defeat bfcache data retention?",
            answer:
              "Sensitive pages must return Cache-Control: no-store, private. Additionally, SPAs should listen to the window pageshow event: if event.persisted is true, the application must immediately verify the session and purge sensitive data from the DOM or force a location reload if the user is unauthenticated.",
          },
          {
            question: "How does the POT approach expose bfcache data leakage prior to release?",
            answer:
              "A POT does not stop testing once the logout redirect occurs. By stepping backward through browser history, evaluating bfcache persistence, and inspecting memory state on real browser profiles, the POT confirms that private customer data cannot be retrieved by unauthorized subsequent users.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryBfcacheHistoryLeak);