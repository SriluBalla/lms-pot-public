import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryTwoTabTango() {
  return (
    <article className="story-module" id="story-two-tab-tango">
      <Heading
        heading="Apex Lending: Commercial Portal: Unscoped Storage Silently Corrupts Multi-Tab Drafts"
        headingLevel="h2"
        id="two-tab-tango-heading"
      />

      <CourseContent
        imageSrc="images/story/MultiTab.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Multiple browser tabs sharing un-namespaced browser storage and overwriting financial draft state"
      >
        <p>
          A commercial lending platform rolled out an auto-saving multi-step loan wizard. 
          The acceptance criteria specified: <em>&quot;Draft loan applications must automatically persist changes 
          to local browser storage every 10 seconds to safeguard users against accidental tab closures.&quot;</em>
        </p>
        <p>
          Automated end-to-end tests ran sequentially in isolated browser contexts. The test runner launched a single tab, 
          filled out Step 1 through Step 4, simulated a page reload, confirmed the draft restored cleanly from 
          <code>localStorage</code>, and marked the suite green. The deployment was signed off.
        </p>
        <p>
          In production, loan officers and small business owners operated across parallel tabs.
        </p>
        <p>
          A business owner opened Tab 1 to draft a $250,000 commercial equipment line. While waiting for a tax schedule 
          upload, they opened Tab 2 to initiate a separate $50,000 working capital loan under an affiliated entity. 
          Because the frontend development team hardcoded state persistence to a single, unscoped key <code>active_loan_draft</code> Tab 2 
          immediately began overwriting the local storage key on every keystroke.
        </p>
        <p>
          When the borrower switched back to Tab 1 and hit &quot;Submit Application,&quot; Tab 1 read the corrupted local 
          cache. The underwriter received an impossible hybrid application containing the corporate entity details of Company A 
          paired with the debt balance and guarantor signatures of Company B.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Single-keyed browser <code>localStorage</code> shared across an origin without entity 
          scoping or cross-tab synchronization listeners (<code>window.addEventListener(&apos;storage&apos;, ...)</code>).
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing exclusively in isolated single-tab runners instead of exploring concurrent, 
          multi-session user navigation within the same origin.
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
              <><strong>Single-Tab Sandbox:</strong> Ran Cypress and Playwright suites in isolated, clean contexts that wiped storage between runs.</>,
              <><strong>Linear Verification:</strong> Verified draft restoration exclusively by reloading a single active page.</>,
              <><strong>Siloed Boundaries:</strong> Confirmed the auto-save endpoint was receiving HTTP payloads without checking shared origin state.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates the application once authentication, routing, and persistence layers interact in a full browser runtime.</>,
              <><strong>Concurrent State Probing:</strong> Opens concurrent workflows in adjacent tabs, monitoring mutations across shared origin storage.</>,
              <><strong>The Release Demo:</strong> Demonstrates multi-tab drafting and active tab-switching live, proving session segregation before release.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-two-tab-tango"
        heading="The Multi-Tab Draft Collision"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why do standard automated test suites fail to catch cross-tab storage collisions?",
            answer:
              "Automated runners run each test case inside a hermetically sealed browser instance or single incognito context. They navigate linearly from page to page. Real users frequently open duplicate tabs or concurrent tasks within the same domain, sharing client-side storage keys that unit and single-page end-to-end scripts never simultaneously mutate.",
          },
          {
            question: "What technical mechanism isolates state when users run multiple browser tabs?",
            answer:
              "Storage keys must be namespaced to unique entity or session IDs rather than generic global keys. Frontend frameworks should bind to the window storage event or use BroadcastChannel APIs to broadcast cross-tab state invalidations, preventing an active tab from silently submitting stale or hijacked data.",
          },
          {
            question: "How does the POT approach expose this vulnerability before deployment?",
            answer:
              "Rather than trusting a green isolated test runner, a POT investigates realistic user behavior at the Settled Threshold. By deliberately opening concurrent transactions, altering data across sister tabs, and observing submission payloads, the POT uncovers cross-tab leaks before they compromise production records.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryTwoTabTango);