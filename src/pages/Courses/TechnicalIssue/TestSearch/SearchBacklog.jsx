import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SearchBacklog() {
  return (
    <>
      
      {/* Page title */}
      <Heading
        heading="🔎 Search the Backlog Before Logging a New Issue"
        headingLevel="h1"
        id="search-existing-tickets"
        data-testid="heading--search-existing-tickets"
      />

      {/* Intro */}
      <CourseContent
        imageSrc={`images/lms/issue/search/Search2.png`}
        imageAlt="Search existing tickets before creating a new one"
        heading="Searching the Backlog Before Logging a New Issue"
        id="search-backlog-intro"
        data-testid="course-content--search-backlog-intro"
      >
        <section
          aria-labelledby="search-backlog-intro"
          data-testid="section--search-backlog-intro"
        >
          <p>
            Before creating a new issue, the very first step is to{" "}
            <strong>search the backlog</strong> — not just active tickets, but
            also closed or resolved ones. The backlog is a shared memory of
            everything the team has faced: symptoms, fixes, regressions, and
            lessons learned. Skipping this step risks duplicating effort,
            fragmenting knowledge, and confusing both developers and product
            owners.
          </p>

          <p>A strong search usually leads to one of two outcomes:</p>

          <ul data-testid="list--search-outcomes">
            <li>
              <strong>Matching Active ticket:</strong> Instead of opening a
              duplicate, add your evidence, logs, or scenarios directly into the
              existing ticket. This enriches the thread and accelerates
              resolution.
            </li>
            <li>
              <strong>Matching Inactive (Closed) ticket:</strong> This shows the
              problem has appeared before. Check whether it’s a regression, a
              new variation, or an environment-specific difference. Link your
              findings to the older ticket to provide valuable continuity.
            </li>
          </ul>

          <Callout
            type="warning"
            title="Why This Matters"
            data-testid="callout--search-why-matters"
          >
            A poor backlog search can waste hours of engineering effort and
            damage trust within the team. Duplicates force developers to
            re-investigate old problems under new ticket numbers, confuse
            prioritization for product owners, and dilute the knowledge base. By
            searching first, you avoid friction and make your issue report more
            credible, connected, and useful.
          </Callout>

          <Callout
            type="tip"
            title="Best Practices for Backlog Search"
            compact
            dataTestId="callout--search-best-practices"
            listItems={[
              "🔤 Use concrete terms: feature + symptom + env (e.g., ‘checkout discount Chrome’).",
              "🧩 Try synonyms and module aliases (cart/checkout, price/discount).",
              "⏱️ Filter by last 30–90 days first; then widen if needed.",
              "🔗 Paste error IDs or log strings in quotes to match exactly.",
            ]}
          />
        </section>
      </CourseContent>

      {/* Effective vs Poor Search examples */}
      <CourseContent
        imageSrc={`images/lms/issue/search/SearchGood.png`}
        imageAlt="Effective backlog search using targeted keywords and filters"
        heading="Examples of an Effective Backlog Search"
        id="search-backlog-effective"
        data-testid="course-content--search-backlog-effective"
      >
        <section
          aria-labelledby="search-backlog-effective"
          data-testid="section--search-backlog-effective"
        >
          <p>
            Searching a backlog isn’t just typing a word into the bar — it’s
            about{" "}
            <strong>reconstructing the issue in the system’s language</strong>{" "}
            so you uncover both exact matches and related history. Effective
            backlog search is part detective work, part pattern recognition.
          </p>

          <ul data-testid="list--search-effective">
            <li>
              <strong>Use precise, descriptive terms:</strong> Instead of vague
              input like “checkout bug”, craft a query such as{" "}
              <code>“checkout discount not applied Chrome”</code> — this
              captures the feature, the failure, and the environment.
            </li>
            <li>
              <strong>Apply filters to narrow the field:</strong>
              <ul data-testid="list--search-filters">
                <li>
                  <strong>Status:</strong> Check both open and closed tickets —
                  the problem may have recurred.
                </li>
                <li>
                  <strong>Date range:</strong> Compare recent vs. older cases to
                  spot regressions.
                </li>
                <li>
                  <strong>Component/module:</strong> Restrict search to cart,
                  pricing, or checkout for focus.
                </li>
              </ul>
            </li>
            <li>
              <strong>Leverage exact signals:</strong> Include error codes
              (e.g., <code>500</code>, <code>ERR_TIMEOUT</code>), log snippets,
              or user-facing messages like “Your session has expired.”
            </li>
            <li>
              <strong>Think in synonyms and alternate phrasing:</strong> A
              “checkout discount” issue may also be logged as “coupon code” or
              “promo.” Variations prevent missing tickets due to wording
              differences.
            </li>
            <li>
              <strong>Cross-check related modules:</strong> Bugs rarely live
              alone — a discount failure in checkout may also impact invoice
              generation or cart preview. Search across connected modules to
              broaden coverage.
            </li>
          </ul>

          <Callout
            type="info"
            title="Why This Matters"
            data-testid="callout--search-effective-why"
          >
            A backlog is only useful if you can actually find what you need in
            it. Effective search avoids wasted time, duplicate tickets, and
            missed regressions. It transforms your backlog from a graveyard of
            tickets into a <strong>living knowledge base</strong>.
          </Callout>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/issue/search/SearchBad.png`}
        imageAlt="Poor backlog search showing vague keyword results"
        heading="Example of a Poor Backlog Search"
        id="search-backlog-poor"
        data-testid="course-content--search-backlog-poor"
      >
        <section
          aria-labelledby="search-backlog-poor"
          data-testid="section--search-backlog-poor"
        >
          <p>
            Poor backlog searches are the fastest way to waste time and
            credibility. They treat the backlog like a keyword dump instead of a
            knowledge base. The result? Irrelevant tickets, missed history, and
            duplicate issues that frustrate both developers and product owners.
          </p>

          <ul data-testid="list--search-poor">
            <li>
              <strong>Vague, one-word queries:</strong> Typing only “bug” or
              “error” floods the backlog with noise. These terms appear in
              almost every ticket and add no precision.
            </li>
            <li>
              <strong>Ignoring history:</strong> Assuming only active issues
              matter overlooks valuable context. Many regressions hide in
              tickets that were once “fixed.”
            </li>
            <li>
              <strong>Skipping synonyms or alternate phrasing:</strong>{" "}
              Searching for “checkout” but not “cart” misses related tickets
              describing the same problem in different words.
            </li>
            <li>
              <strong>Not using filters:</strong> Without filters (status, date,
              module), you get hundreds of irrelevant hits with no
              prioritization.
            </li>
            <li>
              <strong>False negatives by assumption:</strong> If the first
              search shows nothing, weak searchers assume “no history.” In
              reality, the issue may exist under slightly different terms or
              modules.
            </li>
          </ul>

          <Callout
            type="danger"
            title="Why This Matters"
            data-testid="callout--search-poor-why"
          >
            A poor backlog search doesn’t just waste minutes — it wastes entire
            cycles. Duplicates force developers to re-investigate solved
            problems, flood product owners with noise, and bury meaningful
            history under clutter. Testers lose credibility when leadership
            finds that a “new bug” was really an old, documented issue all
            along.
          </Callout>
        </section>
      </CourseContent>

      {/* Prasna Uttar — learning dialogue */}
      <PrsnUttar
      heading="Search Backlog"
        id="search-backlog-qa"
        qaPairs={[
          {
            question: "Why search the backlog before logging a new issue?",
            answer:
              "It prevents duplicate tickets, preserves history, and strengthens your credibility. Searching connects your observation to existing knowledge so the team can prioritize faster and avoid re-investigating old problems.",
          },
          {
            question: "What should I do if I find a matching active ticket?",
            answer:
              "Don’t open a duplicate. Add your screenshots, logs, and steps directly to the existing ticket. This enriches the evidence pool and accelerates resolution by showing that multiple users or testers have reproduced the issue.",
          },
          {
            question: "What if I find a closed or resolved ticket?",
            answer:
              "Check whether the problem is truly new or a regression. Reference the old ticket and describe the variation you see. Linking back gives developers valuable continuity and helps product owners assess severity.",
          },
          {
            question: "How do I make my searches more effective?",
            answer:
              "Think like the system. Combine feature + symptom + environment, try synonyms, and use filters (status, date range, component). Exact error codes or log snippets in quotes are especially powerful for surfacing matches.",
          },
          {
            question: "Why is a poor backlog search risky?",
            answer:
              "It creates duplicates, wastes engineering time, and undermines trust. Product owners may downgrade your reports if they discover you overlooked existing history. Teams expect testers to respect the backlog as a shared knowledge base.",
          },
          {
            question: "How does backlog search support product decisions?",
            answer:
              "Patterns in the backlog reveal recurring pain points, modules with chronic instability, or areas where fixes fail to hold. Surfacing these trends supports roadmap planning and helps product owners prioritize investments.",
          },
          {
            question: "What mindset should I adopt when searching?",
            answer:
              "Be a detective, not a keyword dumper. Treat the backlog as a living library. Reframe your symptom in multiple ways, explore adjacent modules, and verify context before concluding the issue is truly new.",
          },
        ]}
      />
    </>
  );
}

export default memo(SearchBacklog);
