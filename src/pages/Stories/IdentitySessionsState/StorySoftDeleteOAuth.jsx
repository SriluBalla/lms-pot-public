import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StorySoftDeleteOAuthZombie() {
  return (
    <article className="story-module" id="story-soft-delete-oauth-zombie">
      <Heading
        heading="VenturePulse: Investor Platform: OAuth Callback Resurrects Half-Dead Zombie Accounts"
        headingLevel="h2"
        id="soft-delete-zombie-heading"
      />

      <CourseContent
        imageSrc="images/story/OAuthCallback.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="OAuth callback workflow re-authenticating a soft-deleted account into an unrecoverable corrupted state"
      >
        <p>
          A syndication investment network added a GDPR-compliant account deletion workflow. 
          The acceptance criteria stated: <em>&quot;When a user confirms account deletion, set is_deleted = true, 
          revoke active authentication tokens, and redirect to the cancellation landing view.&quot;</em>
        </p>
        <p>
          Automated end-to-end tests clicked the deletion modal, confirmed the database flag changed to <code>is_deleted = true</code>, 
          verified that subsequent requests returned HTTP 401 Unauthorized, and marked the test suite green.
        </p>
        <p>
          A week later, hundreds of former users became trapped in an unrecoverable zombie state.
        </p>
        <p>
          A user who had previously deleted their account returned to the portal and clicked &quot;Sign in with Google.&quot; 
          The third-party OAuth provider verified the identity and returned the user&apos;s email address to the application&apos;s 
          callback endpoint. The backend service queried the user table by email, located the existing record, generated a fresh 
          session token, and redirected the browser to <code>/dashboard</code>.
        </p>
        <p>
          However, the OAuth login routine never evaluated the <code>is_deleted</code> column. The user landed on their dashboard, 
          but background worker processes had already permanently deleted their investment portfolio records, investor accreditation, 
          and payment profiles. The frontend attempted to read null objects, throwing continuous JavaScript runtime errors that 
          rendered the screen blank, while blocking the user from creating a fresh account or completing deletion.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> OAuth authentication callback handlers queried user entities without filtering for 
          soft-deletion flags (<code>WHERE email = ? AND is_deleted = false</code>), issuing valid tokens to decommissioned accounts.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing account deletion only as an exit point rather than evaluating re-entry 
          lifecycle paths and multi-provider authentication callbacks.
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
              <><strong>Exit-Only Focus:</strong> Checked that the deletion confirmation modal dispatched the mutation and showed a goodbye screen.</>,
              <><strong>Standard Auth Silo:</strong> Verified login rejection exclusively through standard username/password forms, ignoring OAuth pipelines.</>,
              <><strong>Immediate Assertions:</strong> Evaluated database state immediately after the request without checking post-deletion background job effects.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates identity state when third-party OAuth brokers, database records, and background queues interact.</>,
              <><strong>Lifecycle Exploration:</strong> Probes re-entry flows: social login re-authentication, invite redemptions, and password reset requests on soft-deleted rows.</>,
              <><strong>The Release Demo:</strong> Demonstrates OAuth sign-in against deleted profiles live, validating that re-entry routes to registration or reactivation.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-soft-delete-oauth-zombie"
        heading="The OAuth Resurrection Trap"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why do automated suites fail to catch authentication re-entry on soft-deleted accounts?",
            answer:
              "Automated scripts terminate their assertions at the end of the deletion user story. They confirm that the user was redirected and that the database flag was set. Unless an automated test suite explicitly tests signing in through alternate identity providers post-deletion, the gap in the OAuth callback goes completely unnoticed.",
          },
          {
            question: "How should authentication handlers manage soft-deleted account records during login?",
            answer:
              "Every authentication pipeline standard password, magic link, and third-party OAuth callbacks must query through an active user scope (is_deleted = false). If a soft-deleted record matches, the service must deny token generation, route to a recovery or reactivation flow, or instruct the user to re-register.",
          },
          {
            question: "How does the POT approach detect zombie account states before release?",
            answer:
              "A POT treats deletion as a lifecycle transition rather than a terminal event. By testing downstream re-entry scenarios including federated SSO, social OAuth callbacks, and token refreshes against soft-deleted databases the POT identifies account integrity failures before they corrupt production data.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StorySoftDeleteOAuthZombie);