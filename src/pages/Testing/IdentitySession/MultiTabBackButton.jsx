import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function MultiTabBackButton() {
  const sessionHeaders = ["Scenario Pattern", "The User Action", "Common Defect (The Zombie Session)", "Expected POT Behavior"];
  const sessionRows = [
    [
      "The Zombie Back Button",
      "Login => View sensitive billing page => Click Logout => Click browser 'Back' button",
      "Browser renders cached billing details from disk cache or memory history",
      "Browser redirects immediately to Login page or renders an empty Unauthorized state",
    ],
    [
      "The Two-Tab Tango",
      "Open App in Tab A and Tab B => Log out in Tab A => Switch to Tab B and click 'Save'",
      "Tab B appears to succeed or hangs in an infinite spinner; fails to alert user that session ended",
      "Tab B intercepts the 401 Unauthorized response, cancels the action, and redirects to Login",
    ],
    [
      "The Session Clobber",
      "Tab A: Log in as User 1 => Tab B: Log in as User 2 => Return to Tab A and click Refresh",
      "Tab A silently swaps identities, showing User 2's sensitive records without warning",
      "Tab A alerts the user that active identity changed, prompting re-authentication or cleanly updating state",
    ],
    [
      "Mid-Session Token Wipe",
      "Log in => Open DevTools => Delete session cookie manually => Click any navigation link",
      "Frontend continues rendering views using local memory while background API calls silently fail",
      "Frontend detects missing credentials on the next request, terminates client state, and navigates to Login",
    ],
  ];

  return (
    <>
      <CourseContent
        heading="The Multi-Tab & Back-Button Dilemma: Session Continuity"
        headingLevel="h2"
        colorClass="blue"
        id="multitab-back-button"
        imageSrc="images/why/bomb.png"
        imagePosition="left"
        imageAlt="Multi-tab concurrency and back-button session caching issues"
      >
        <p>
          Users do not use web applications in single, sterile browser tabs. They open three tabs at once, leave dashboards open overnight, navigate using the browser&apos;s forward and back buttons, and share computers at work.
        </p>
        <p>
          This is where modern frontend architectures frequently fall apart. Single Page Applications (SPAs) maintain client-side routing and in-memory global state (Redux, Pinia, React Context). When a user clicks &quot;Log Out,&quot; the application may clear its local state, but the browser&apos;s disk cache and history stack still hold the rendered screens.
        </p>
        <p>
          A POT systematically stresses session continuity. If pressing the browser&apos;s Back button after logging out reveals financial figures or customer records, you have uncovered a high-severity data leakage issue.
        </p>
      </CourseContent>

      <Table
        headers={sessionHeaders}
        rows={sessionRows}
        caption="Session Continuity & Multi-Context Inspection Scenarios"
      />

      <Callout variant="warning">
        <strong>The Cache-Control Mandate:</strong> Preventing the &quot;Zombie Back Button&quot; requires correct HTTP headers from the server. Authenticated endpoints must return <code>Cache-Control: no-store, no-cache, must-revalidate, private</code>. Without these headers, the browser will pull cached HTML and API responses straight out of memory when the user navigates backward.
      </Callout>

      <PrsnUttar
        heading="Real Talk: Multi-Tab & Session Testing"
        id="prsn-session-dilemma"
        qaPairs={[
          {
            question: "Why does the browser show old data when I hit the Back button after logging out?",
            answer:
              "Because the browser&apos;s back-forward cache (bfcache) restores the DOM from memory without re-requesting the page from the network. If the application does not configure strict no-store headers or listen to browser window 'pageshow' events, sensitive data remains visible on the monitor.",
          },
          {
            question: "How do I test the 'Two-Tab Tango' efficiently?",
            answer:
              "Open two tabs side-by-side in the same browser profile. Log out in Tab 1, then immediately attempt a state-changing action in Tab 2 (like editing a profile or adding an item). Tab 2 must return an explicit 401 Unauthorized network response and redirect to the login screen.",
          },
        ]}
      />
    </>
  );
}

export default memo(MultiTabBackButton);