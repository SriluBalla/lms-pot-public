import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryZombieAccountLoop() {
  return (
    <article className="story-module" id="story-zombie-account-loop">
      <Heading
        heading="CloudDesk: Identity Gateway: Expired Users: Login Loops"
        headingLevel="h2"
        id="zombie-account-heading"
      />

      <CourseContent
        imageSrc="images/story/ExpiredUsers.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Web browser trapped in an infinite redirect loop between login and authenticated dashboard due to cached 304 responses"
      >
        <p>
          An enterprise collaboration tool rolled out aggressive performance optimizations to improve Core Web Vitals. 
          The infrastructure mandate read: <em>&quot;Implement aggressive HTTP caching headers across all API gateways 
          to reduce database load and cut client initial page render latency.&quot;</em>
        </p>
        <p>
          Synthetic CI/CD tests measured time-to-first-byte (TTFB) and lighthouse scores. Everything passed with 
          exceptional performance ratings. Login credentials passed, dashboard components rendered quickly, and the cache 
          hit ratio jumped to 85%.
        </p>
        <p>
          On Monday morning, corporate sessions expired and the login portal collapsed into an infinite redirect loop.
        </p>
        <p>
          When an employee whose session expired over the weekend attempted to access <code>/dashboard</code>, the client-side 
          router fired a <code>GET /api/v1/auth/me</code> request. The reverse proxy intercepted the request, evaluated the 
          cached <code>ETag</code>, and returned <code>304 Not Modified</code> with the cached unauthenticated payload. 
          The client router redirected the user to <code>/login</code>.
        </p>
        <p>
          The user entered valid credentials, the identity provider issued a fresh session cookie, and the app redirected 
          back to <code>/dashboard</code>. But upon landing, the browser re-read the still-cached <code>/api/v1/auth/me</code> 
          response from disk. The client router concluded the user was still unauthenticated and immediately bounced them 
          back to <code>/login</code>, trapping thousands of workers in an unbreakable redirect cycle.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Upstream reverse proxies applied heuristic HTTP caching (<code>ETag</code> / <code>304</code>) 
          to user-specific identity endpoints without enforcing <code>Cache-Control: no-store, private</code>.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing authentication only through immediate login/logout sequences rather 
          than probing session expiration, browser cache revalidation, and boundary transitions.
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
              <><strong>Linear Auth Checks:</strong> Verified that entering valid credentials returns a 200 OK and redirects to the landing view.</>,
              <><strong>Cache-Disabled Automation:</strong> Ran browser test scripts with default flags that disable HTTP caching on the automation profile.</>,
              <><strong>Metric Slices:</strong> Measured latency drop without verifying identity payload mutability under real network cache conditions.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates the gateway when frontend client, CDN, and backend identity tokens operate under live network constraints.</>,
              <><strong>Temporal State Transitions:</strong> Probes boundary states: expired tokens, idle tab re-entry, backward navigation, and re-authentication loops.</>,
              <><strong>The Release Demo:</strong> Demonstrates authentication recovery live after simulated token expiration, confirming cache directives perform correctly.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-zombie-account-loop"
        heading="The Stale Identity Cycle"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why did automated end-to-end tests miss this redirect loop entirely?",
            answer:
              "Default headless browser drivers run with ephemeral profiles and explicit cache-busting configurations to prevent test flakiness. Because the test browser never used a persistent HTTP disk cache, every request hit the backend server directly, masking the proxy's invalid 304 Not Modified caching headers.",
          },
          {
            question: "What headers must identity and session endpoints declare to avoid this loop?",
            answer:
              "Dynamic authentication and session endpoints must always declare Cache-Control: no-store, no-cache, must-revalidate, private, alongside Pragma: no-cache. This instructs browsers, CDNs, and intermediate reverse proxies never to store or serve cached responses for user identity checks.",
          },
          {
            question: "How does the POT approach uncover session caching traps before deployment?",
            answer:
              "A POT probes beyond the happy path login. By allowing sessions to time out, manipulating cookie states, and re-authenticating within an active browser session containing a populated disk cache, the POT exposes caching loops and redirect traps before they reach production.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryZombieAccountLoop);