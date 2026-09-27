import TicketTemplate from "@components/LMS/TicketTemplate";
import CourseContent from "@/components/Course/CourseContent";

export default function EmailNotification() {
  return (
    <>
      <CourseContent
        colorClass="head-color"
        heading="Email or Notification Issue"
        headingLevel="h1"
        id="email-notification-issue"
      ></CourseContent>
      <CourseContent colorClass="lite-blue-r">
        <section aria-labelledby="email-notification-issue">
          <p>
            For issues related to emails or application notifications, capture
            <strong> both sides of the flow</strong>—the user action that
            triggers the message and the message that was (or wasn’t) delivered.
            Clear, paired evidence helps developers reproduce the problem
            quickly and verify the fix with confidence.
          </p>

          <h3>What to Capture (Evidence)</h3>
          <ul>
            <li>
              <strong>Trigger screenshot:</strong> The exact page, form, or
              button that initiates the email/notification (e.g., “Forgot
              Password”, “Invite User”, “Submit Order”).
            </li>
            <li>
              <strong>Result screenshot:</strong> The received
              email/notification showing the problem (wrong content,
              placeholders, missing data, delayed timestamp, wrong locale).
            </li>
            <li>
              <strong>Non‑delivery proof (if nothing arrived):</strong> Filtered
              inbox view, spam/junk folder, quarantine, and system status
              showing the trigger executed.
            </li>
            <li>
              <strong>Technical context (if available):</strong> Message headers
              (Message‑ID, From, To, Subject, Date), SMTP provider logs,
              webhook/queue logs, or API responses.
            </li>
            <li>
              <strong>Environment details:</strong> Env (Dev/QA/UAT/Prod), app
              version/build, user role/account, and time of action (UTC + local
              time).
            </li>
          </ul>

          <h3>Common Failure Modes (What to Look For)</h3>
          <ul>
            <li>
              <strong>Dynamic content not populated:</strong> Placeholders such
              as
              <code>[FirstName]</code> or <code>{` link `}</code> appear in the
              message.
            </li>
            <li>
              <strong>Wrong or broken links:</strong> 404 links, staging URLs in
              production, missing tokens, or expired tokens.
            </li>
            <li>
              <strong>Formatting issues:</strong> HTML emails rendering as plain
              text, broken line breaks, or missing images due to blocked remote
              content.
            </li>
            <li>
              <strong>Incorrect recipients:</strong> CC/BCC missing,
              notifications sent to the wrong user or to all users.
            </li>
            <li>
              <strong>Duplication or delay:</strong> Multiple identical
              messages, or excessive delay (e.g., <code>{` >10`}</code> minutes
              for “instant” events).
            </li>
            <li>
              <strong>Localization errors:</strong> Wrong language, wrong
              date/time/number format.
            </li>
            <li>
              <strong>Compliance/content issues:</strong> Missing unsubscribe
              link, incorrect legal footer, or non‑branded sender.
            </li>
          </ul>

          <h3>Quick Reproduction Checklist</h3>
          <ul>
            <li>
              Record exact steps and data used (email address, user role, form
              values).
            </li>
            <li>
              Note the <strong>expected subject/body</strong> vs. the{" "}
              <strong>actual</strong>.
            </li>
            <li>
              Capture the <strong>send time</strong> and the{" "}
              <strong>receive time</strong> (with timezone).
            </li>
            <li>
              Check <strong>spam/junk</strong>, <strong>promotions</strong>, and{" "}
              <strong>quarantine</strong> folders.
            </li>
            <li>
              Save message <strong>headers</strong> or provider logs (if
              accessible).
            </li>
            <li>
              Retest with a second recipient (e.g., different domain like
              @gmail.com vs. @company.com).
            </li>
          </ul>

          <h3>Examples</h3>
          <ul>
            <li>
              <strong>Password reset link incorrect:</strong> User triggers
              “Forgot Password”.
              <em>Expected:</em> Email link points to{" "}
              <code>https://app.example.com/reset?token=…</code>.
              <em>Actual:</em> Link points to{" "}
              <code>http://localhost:3000/reset</code> (dev URL) or returns 404.
              <em>Evidence:</em> Screenshot of the “Forgot Password” page at
              submit, plus the email showing the wrong link.
            </li>
            <li>
              <strong>Placeholder shows in production:</strong> Notification
              reads
              <code>"[FirstName] has commented"</code> instead of the user’s
              real name.
              <em>Evidence:</em> Screenshot of the comment action + the received
              message with placeholder visible.
            </li>
            <li>
              <strong>Missing email entirely:</strong> “Invite User” shows
              success toast in the app, but the invitee receives nothing.
              <em>Evidence:</em> App “success” state, filtered inbox/Spam view,
              and—if possible—mail provider log showing a 550 bounce due to
              DMARC/SPF.
            </li>
            <li>
              <strong>Delayed notification:</strong> “Order Shipped”
              notification received 45 minutes late.
              <em>Evidence:</em> Action timestamp vs. message Date header +
              queue/worker logs indicating backlog.
            </li>
            <li>
              <strong>Localization mismatch:</strong> User locale set to German,
              but email arrives in English.
              <em>Evidence:</em> Profile locale screenshot + email content
              showing wrong language/code path.
            </li>
          </ul>

          <h3>Helpful Developer Notes (If You Can Access Them)</h3>
          <ul>
            <li>
              <strong>Message headers:</strong> Paste <em>Message‑ID</em>,{" "}
              <em>Return‑Path</em>, <em>Received</em> chain,
              <em>SPF/DKIM/DMARC</em> results to diagnose deliverability.
            </li>
            <li>
              <strong>Provider events:</strong> SendGrid/Mailgun/SES logs
              (accepted, delivered, deferred, bounced, dropped).
            </li>
            <li>
              <strong>Template ID + variables:</strong> Which template rendered,
              and the key/value pairs passed to it.
            </li>
            <li>
              <strong>Queue/worker info:</strong> Job ID, enqueue time,
              start/end time (spot delays/retries).
            </li>
          </ul>

          <h3>Good Issue Titles (Samples)</h3>
          <ul>
            <li>
              <strong>Email:</strong> Prod: Password Reset — Link points to
              localhost instead of HTTPS reset URL
            </li>
            <li>
              <strong>Notification:</strong> Web: Comment Notification —
              Placeholder <code>[FirstName]</code> not replaced
            </li>
            <li>
              <strong>Deliverability:</strong> Invite Email — Not delivered to{" "}
              <code>@company.com</code> domains (SPF/DMARC fail)
            </li>
            <li>
              <strong>Delay:</strong> Order Shipped Notification — Delivered 45+
              minutes after event (queue backlog)
            </li>
            <li>
              <strong>Localization:</strong> Account Alerts — Email sent in
              English when locale = de-DE
            </li>
          </ul>

          <h3>Expected vs. Actual (Write Them Like This)</h3>
          <ul>
            <li>
              <strong>Expected:</strong> Email subject “Reset your password”,
              body contains a single‑use HTTPS link valid for 30 minutes.
              <br />
              <strong>Actual:</strong> Subject correct, but body link points to
              staging domain and returns 404.
            </li>
            <li>
              <strong>Expected:</strong> Push notification uses user’s first
              name and comment excerpt (max 80 chars).
              <br />
              <strong>Actual:</strong> Notification shows{" "}
              <code>[FirstName]</code> and no excerpt.
            </li>
            <li>
              <strong>Expected:</strong> Invite email delivered within 2 minutes
              and passes SPF/DKIM/DMARC.
              <br />
              <strong>Actual:</strong> Not delivered; provider log shows DMARC
              fail and policy=reject.
            </li>
          </ul>
        </section>
      </CourseContent>

       <CourseContent
        colorClass="lite-blue-r"
        heading="Email or Notification Example"
        id="email-notification-issue"
      >
        <TicketTemplate
          title="Password Reset Email — Wrong Link"
          environment="Prod"
          subtype="email"
          actor="User: jane.doe@example.com (Customer)"
          triggerDescription="Clicked “Forgot Password” on /login at 2025-08-13 14:12 (ET)."
          expected="Email with HTTPS reset link for production domain; link valid for 30 minutes."
          actual="Email received with link to http://staging.example.com/reset which returns 404."
          triggerTimeUtc="2025-08-13T18:12:05Z"
          receiveTimeUtc="2025-08-13T18:12:11Z"
          subject="Reset your password"
          from="no-reply@example.com"
          to="jane.doe@example.com"
          locale="en-US"
          snippet="Click the link to reset your password…"
          headers={{
            "Message-ID": "<abc123@send.example.com>",
            "Return-Path": "<bounce@send.example.com>",
            "Authentication-Results": "spf=pass dkim=pass dmarc=pass",
            Date: "Wed, 13 Aug 2025 18:12:11 +0000",
            Received: "from smtp.sendgrid.net by mx.google.com with ESMTPS …",
          }}
          provider="SendGrid"
          providerEvents={[
            { ts: "18:12:06Z", event: "queued" },
            { ts: "18:12:07Z", event: "processed" },
            {
              ts: "18:12:09Z",
              event: "delivered",
              meta: { mx: "gmail-smtp-in.l.google.com" },
            },
          ]}
          images={[
            {
              alt: "Forgot Password form submit",
              src: `${
                import.meta.env.BASE_URL
              }images/lms/defect-report/SS-Email1.png`,
            },
            {
              alt: "Received email with wrong link",
              src: `${
                import.meta.env.BASE_URL
              }images/lms/defect-report/SS-Email2.png`,
            },
          ]}
          links={[
            { label: "Network log — reset POST", href: "#" },
            { label: "Provider dashboard event", href: "#" },
          ]}
          notes={`Steps:
1) Go to /login and click "Forgot Password"
2) Enter jane.doe@example.com and submit
3) Open email; link points to staging domain and 404s`}
        />
      </CourseContent> 

       <TicketTemplate
        title="Push: Comment Notification shows placeholder"
        subtype="push"
        environment="Prod"
        actor="User: 42 (iOS)"
        triggerDescription="User A commented on post 991."
        expected='Push title uses display name, e.g., "Marta commented on your post"'
        actual='Shows "[FirstName] commented on your post"'
        receiveTimeUtc="2025-08-13T18:45:12Z"
        provider="Firebase"
        providerEvents={[
          { ts: "18:45:10Z", event: "send" },
          { ts: "18:45:12Z", event: "notification_opened" },
        ]}
        images={[
          {
            alt: "Push notification with placeholder text",
            src: `${
              import.meta.env.BASE_URL
            }images/lms/defect-report/SS-Email3.png`,
          },
        ]}
        notes="Template variables likely missing: displayName not passed to renderer."
      /> 

      <TicketTemplate
        issueId="ISSUE-1042"
        title="Checkout: tax not applied for NC"
        status="in_progress"
        priority="high"
        severity="high"
        labels={["checkout", "tax", "regression"]}
        component="Checkout/Tax"
        version="2.14.3"
        build="a1b2c3d"
        reporter="Srilu"
        assignee="Dev Lead – Alex"
        environment="Production"
        device="MacBook Pro"
        os="macOS 13.6"
        browser="Chrome 127"
        network="Wi‑Fi"
        locale="en-US"
        preconditions="User logged in; cart contains taxable item."
        frequency="always"
        steps={[
          "Add taxable item to cart",
          "Proceed to checkout",
          "Enter NC address 28277",
          "Review order summary",
        ]}
        expected="Tax should be calculated for NC."
        actual="Tax line is missing; total equals subtotal."
        images={[
          {
            alt: "Expected - Order summary no tax",
            src: `${
              import.meta.env.BASE_URL
            }images/lms/defect-report/SS-Email1.png`,
          },
          {
            alt: "Actual - Order summary has tax",
            src: `${
              import.meta.env.BASE_URL
            }images/lms/defect-report/SS-Email2.png`,
          },
        ]}
        
        links={[{ label: "Tax rules spec", href: "/docs/tax-rules" }]}
      />
      <TicketTemplate
        title="Password reset: placeholder in subject"
        subtype="email"
        environment="Prod"
        from="no-reply@example.com"
        to="user@example.com"
        subject="[UserName], reset your password"
        snippet="Hello [UserName], click here..."
        expected="Subject should show recipient first name."
        actual="Subject shows placeholder [UserName]."
        triggerDescription="User clicked 'Forgot Password'"
        triggerTimeUtc="2025-08-13T18:42:10Z"
        receiveTimeUtc="2025-08-13T18:42:12Z"
        headers={{
          "Message-ID": "<abc@provider>",
          Date: "Wed, 13 Aug 2025 18:42:12 +0000",
        }}
        images={[
          {
            alt: "Inbox subject with placeholder",
            src: `${
              import.meta.env.BASE_URL
            }images/lms/defect-report/SS-Email3.png`,
          },
        ]}
      />
    </>
  );
}
