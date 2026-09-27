import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ActiveInactive() {
  return (
    <>
      {/* Inactive Tickets */}
      <CourseContent
        colorClass="head-color"
        heading="Inactive (Closed) Tickets"
        headingLevel="h2"
        id="inactive-tickets-head"
        data-testid="course-content--inactive-tickets-head"
      />

      <CourseContent
        imageSrc={`images/lms/issue/search/Closed-tickets.png`}
        imageAlt="Closed tickets list illustrating how to reference past issues"
        colorClass="lite-blue-r"
        heading="Handling Inactive (Closed) Tickets for the Matching Issue"
        headingLevel="h3"
        id="inactive-tickets"
        data-testid="course-content--inactive-tickets"
      >
        <section
          aria-labelledby="inactive-tickets"
          data-testid="section--inactive-tickets"
        >
          <p>
            Search both active and closed tickets to avoid duplicates and to add
            historical context to the report. Knowing how to handle closed
            tickets correctly prevents confusion, keeps history intact, and
            ensures the new issue is tracked accurately.
          </p>

          <ul data-testid="list--inactive-rules">
            <li>
              📌 <strong>Closed in a Past Release:</strong> Open a new ticket
              and 🔗 link the old one.
            </li>
            <li>
              🔄 <strong>Closed as Not Reproducible:</strong> Open a new ticket;
              do not reopen the old one.
            </li>
            <li>
              🚫 <strong>Closed as “Won’t Fix”:</strong> If disagreed, open a
              new ticket (don’t link).
            </li>
          </ul>

          <Callout
            type="note"
            title="Link or don’t? 🧷"
            compact
            data-testid="callout--linking-closed"
          >
            Link past tickets when they are relevant history (past release fix).
            Don’t link when you’re reopening debates (e.g., Won’t Fix you
            disagree with).
          </Callout>

          <h4>Closed in a Past Release</h4>
          <p>
            If the issue was resolved in an earlier release but has resurfaced,
            create a new ticket and link it to the original. Clearly reference
            the connection in the description or comments to support
            investigation and tracking.
          </p>
          <p className="what-not-to-do">
            <strong>What Not to Do:</strong> Don’t assume the previous fix was
            permanent and skip linking the past ticket—this loses valuable
            debugging history.
          </p>

          <h4>Closed as Not Reproducible</h4>
          <p>
            If a previously non-reproducible issue now occurs, create a new
            ticket instead of reopening the old one. Note that it was observed
            before and document what changed to make it reproducible this time.
          </p>
          <p className="what-not-to-do">
            <strong>What Not to Do:</strong> Don’t simply reopen the old ticket
            without showing new reproducible steps—this risks the issue being
            closed again without proper review.
          </p>

          <h4>Closed as “Won’t Fix”</h4>
          <p>
            <strong>If you agree with the rationale:</strong> Add a brief
            comment to the old ticket and move on.
          </p>
          <p>
            <strong>If you disagree:</strong> Open a new ticket, but do not link
            to the old one. Monitor the new ticket’s discussion and outcome.
          </p>
          <p className="what-not-to-do">
            <strong>What Not to Do:</strong> Don’t reopen the old ticket or
            debate in its comments—this can derail the discussion and confuse
            the record.
          </p>
        </section>

        <Callout
          type="tip"
          title="Best Practices for Handling Closed Tickets"
          compact
          data-testid="callout--inactive-best-practices"
          listItems={[
            "Review both active and closed tickets before logging a new ticket.",
            "Link to old ticket if it was closed in a past release.",
            "Open a new ticket if issue was previously marked “Not Reproducible.",
            "Open a new ticket (without linking) if disagreeing with a “Won’t Fix.” ",
            "Avoid reopening old tickets without new, reproducible evidence.",
          ]}
        />
      </CourseContent>

      {/* Active Tickets */}
      <CourseContent
        colorClass="head-color"
        heading="Active Tickets"
        headingLevel="h1"
        id="active-issue-tickets-head"
        data-testid="course-content--active-issue-tickets-head"
      />

      <CourseContent
        imageSrc={`images/lms/issue/search/ActiveTicket.png`}
        imageAlt="Handling active issue tickets with collaboration and clarity"
        id="active-issue-tickets"
        heading="How to Contribute to Active Tickets"
        headingLevel="h3"
        data-testid="course-content--active-issue-tickets"
      >
        <section
          aria-labelledby="active-issue-tickets"
          data-testid="section--active-issue-tickets"
        >
          <p>
            Active issues are living conversations. How you interact with them
            determines whether the backlog grows into a knowledge base or
            dissolves into noise. The goal is to enrich, not clutter. Every
            contribution should either confirm, clarify, or extend the original
            report.
          </p>

          <h4>✅ Ample Information Available</h4>
          <p>
            If the ticket already has sufficient details, keep your input lean:
          </p>
          <ul data-testid="list--active-sufficient">
            <li>💬 Comment to confirm you also encountered the issue.</li>
            <li>
              🖥️ Note the data, environment, build, or conditions where you
              observed the issue.
            </li>
            <li>📎 Avoid duplicating evidence if it adds no new value.</li>
            <li>
              ⚡ The more support an issue gets, the sooner it will get
              attention.
            </li>
          </ul>

          <Callout
            type="info"
            title="Why This Matters"
            data-testid="callout--active-why-matters"
          >
            Active issues are opportunities to strengthen the backlog. Each
            thoughtful contribution — whether confirming, enriching, or
            re-documenting — builds a stronger knowledge base. Shallow comments,
            incomplete notes, or confrontations weaken trust and waste team
            cycles.
          </Callout>

          <h4>📝 Not Enough Information Available</h4>
          <p>If the ticket is missing details, raise its quality:</p>
          <ul data-testid="list--active-missing">
            <li>
              🧩 Expand the description with missing symptoms, triggers, or
              impact.
            </li>
            <li>📷 Attach screenshots, logs, or videos as fresh artifacts.</li>
            <li>
              🌐 Clarify the environment and test data used for reproduction.
            </li>
            <li>📢 Tag the ticket owner to notify them of the updates.</li>
          </ul>

          <Callout
            type="danger"
            title="Common Drawbacks"
            compact
            dataTestId="callout--active-drawbacks"
            listItems={[
              "Adding “me too” comments without context or evidence.",
              "Leaving tickets incomplete instead of enriching them with missing details.",
              "Engaging in unproductive conflicts with reporters instead of creating a new linked ticket.",
            ]}
          />

          <h4>🤕 When the Reporter is Difficult</h4>
          <p>
            Not every collaboration is smooth. If the reporter is uncooperative,
            unresponsive, or passive-aggressive:
          </p>
          <ul data-testid="list--active-difficult">
            <li>🆕 Create a new ticket with your evidence and context.</li>
            <li>
              🔗 Link the new ticket to the original ticket for traceability.
            </li>
            <li>
              🙅‍♂️ Avoid unproductive back-and-forth with the difficult reporter.
            </li>
          </ul>

          <Callout
            type="info"
            title="Remember"
            data-testid="callout--active-remember"
          >
            Active tickets are opportunities to build clarity and trust. Keep
            interactions concise, add value with evidence, and avoid conflicts
            that dilute focus.
          </Callout>

          <Callout
            type="tip"
            title="Best Practices for Active Tickets"
            compact
            dataTestId="callout--active-best-practices"
            listItems={[
              "Confirm the ticket truly matches the issue before adding input.",
              "Avoid creating duplicates—comment instead when details are sufficient.",
              "Add missing context (steps, screenshots, logs) if needed.",
              "Tag the ticket owner to ensure visibility of updates.",
              "If collaboration stalls, create a new ticket and link the original.",
            ]}
          />
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Active Ticket found with the issue"
        id="active-inactive-qa"
        qaPairs={[
          {
            question:
              "Why should I search closed tickets before creating a new one?",
            answer:
              "Closed tickets hold valuable history. They show past fixes, regressions, or decisions like 'Won’t Fix.' Linking or referencing them prevents wasted effort, maintains continuity, and helps developers trace patterns.",
          },
          {
            question:
              "What’s the right action if a ticket was closed in a past release?",
            answer:
              "Open a new ticket and link to the old one. This shows the issue resurfaced, provides historical context, and helps engineers investigate whether the original fix regressed.",
          },
          {
            question:
              "How should I handle a ticket that was closed as Not Reproducible?",
            answer:
              "Don’t reopen it. Instead, create a new ticket with your updated, reproducible steps. Include what changed — environment, data, or build — so developers see why it’s now verifiable.",
          },
          {
            question: "What about a ticket closed as 'Won’t Fix'?",
            answer:
              "If you agree, leave it as is. If you disagree, open a new ticket without linking back. This avoids reigniting debates in old threads while still documenting your case for a fix.",
          },
          {
            question:
              "How should I contribute to an active ticket that already has ample details?",
            answer:
              "Keep input lean but valuable. Confirm the issue, note your environment, or add a quick comment that supports reproducibility. Avoid flooding the ticket with duplicate evidence.",
          },
          {
            question: "What if an active ticket lacks enough information?",
            answer:
              "Raise its quality. Add missing symptoms, triggers, or artifacts like screenshots and logs. Clarify environment and test data. Tag the owner to ensure the update is seen.",
          },
          {
            question:
              "How should I respond if the original reporter is uncooperative?",
            answer:
              "Don’t argue in the same thread. Create a new ticket with your evidence, then link it back for traceability. This preserves professionalism and keeps the backlog organized.",
          },
          {
            question: "Why does my behavior on active tickets matter?",
            answer:
              "Every contribution either strengthens or weakens the backlog. High-quality input turns tickets into a shared knowledge base, while vague or confrontational comments erode trust and slow progress.",
          },
        ]}
      />
    </>
  );
}

export default memo(ActiveInactive);
