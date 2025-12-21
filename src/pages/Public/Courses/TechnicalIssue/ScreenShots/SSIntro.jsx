// src/pages/LMS/IssueEvidence/ScreenshotsIntro.jsx
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function ScreenshotsIntro() {
  return (
    <>
      {/* Screenshots — Intro (h1) */}
      <CourseContent
        id="screenshots-intro"
        dataTestId="screenshots-intro"
        ariaLabel="Screenshots — page introduction"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/Screenshot.png`}
        imageAlt="Screenshots"
      >
        <section aria-labelledby="screenshots-intro">
          <p>
            Screenshots are the most common and effective form of{" "}
            <strong>issue evidence</strong>. A single clear image can capture
            what words often struggle to explain—showing the{" "}
            <strong>problem</strong>, its <strong>context</strong>, and its{" "}
            <strong>impact</strong> instantly.
          </p>

          <p>
            In this module, you’ll learn{" "}
            <strong>when screenshots are most valuable</strong>,{" "}
            <strong>how much of the screen to capture</strong>,{" "}
            <strong>how to highlight issues consistently</strong>, and{" "}
            <strong>how to name files descriptively</strong>. These practices
            ensure your screenshots add clarity, reduce ambiguity, and help
            anyone reproduce and verify the issue quickly.
          </p>

          <p>
            By the end, you’ll know how to provide{" "}
            <strong>trustworthy, self-explanatory visual evidence</strong> that
            strengthens your issue reports and accelerates triage and
            resolution.
          </p>

          <p>
            It shows exactly what the reporter saw, in the exact environment, at
            the exact moment. Screenshots capture details that words often miss:
            the placement of an error, a layout shift, or timing cues that
            disappear quickly.
          </p>

          <p>
            Screenshots reduce ambiguity, shorten back-and-forth, and give every
            team member—tester, developer, or product owner—a shared view of the
            problem. In many cases,{" "}
            <strong>
              one screenshot can replace paragraphs of explanation
            </strong>
            , ensuring the issue is not only described but also{" "}
            <strong>demonstrated</strong>.
          </p>

          <Callout type="note" title="Picture speaks a thousand words">
            <p>
              —so does a <strong>screenshot</strong> for an issue. Where written
              descriptions can become vague, misunderstood, or incomplete, a
              screenshot provides <strong>immediate clarity</strong>.
            </p>
          </Callout>
        </section>
      </CourseContent>
      {/* Why Include Screenshots (h2) */}
      <CourseContent
        id="why-screenshots"
        dataTestId="why-screenshots"
        ariaLabel="Why include screenshots"
        heading="Why Include Screenshots for screenshots"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-ui.png`}
        imageAlt="Why Include Screenshots"
      >
        <section aria-labelledby="why-screenshots">
          <ul>
            <li>
              <strong>Reduces ambiguity:</strong> Instead of relying on long
              descriptions or subjective wording, a screenshot shows the exact
              state of the interface at that moment. Reviewers don’t have to
              guess which button, field, or message was meant, and
              misunderstandings drop dramatically.
            </li>
            <li>
              <strong>Accelerates triage:</strong> With visual proof, developers
              and support staff can often spot the issue immediately without
              back-and-forth clarification. A screenshot highlights the trigger,
              the location, and the outcome in one glance, making it faster to
              reproduce and isolate the defect.
            </li>
            <li>
              <strong>Creates an objective record:</strong> A screenshot freezes
              what was seen, where it occurred, and when it happened. This
              becomes a reference point that survives environment resets, code
              changes, or shifting memory—useful for audits, compliance, and
              regression tracking later.
            </li>
          </ul>
          <p>
            Screenshots work as clear, verifiable evidence. They reduce
            confusion, speed up investigation, and preserve context—often saving
            significant time and effort on the path to resolution.
          </p>
        </section>
      </CourseContent>
      {/* When a Screenshot Helps Most (h2) */}
      <CourseContent
        id="when-screenshot-helps"
        dataTestId="when-screenshot-helps"
        ariaLabel="When a screenshot helps most"
        heading="When does a Screenshot help the most"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-CrossDevice.png`}
        imageAlt="When a Screenshot Helps Most"
      >
        <section aria-labelledby="when-screenshot-helps">
          <ul>
            <li>
              <strong>When the layout breaks:</strong> A screenshot makes
              misaligned text, overlapping buttons, or scaling issues
              immediately visible, so reviewers see exactly what is out of
              place.
            </li>
            <li>
              <strong>When error messages appear:</strong> Capturing the full
              message (with codes and surrounding context) helps others search
              logs, correlate failures, and reproduce the issue precisely.
            </li>
            <li>
              <strong>When data displays incorrectly:</strong> Screenshots show
              missing or wrong values right next to their labels, making it
              clear how the UI is binding or formatting the data.
            </li>
            <li>
              <strong>When actions fail visually:</strong> A before/after pair
              demonstrates that clicking, submitting, or navigating didn’t yield
              the expected change.
            </li>
            <li>
              <strong>When platforms differ:</strong> Side-by-side captures
              across browsers or devices reveal rendering and behavior
              differences that may not surface in logs alone.
            </li>
          </ul>
        </section>
      </CourseContent>
      {/* Illustrative Examples (h2) */}
      <CourseContent
        id="screenshot-examples"
        dataTestId="screenshot-examples"
        ariaLabel="Illustrative examples for screenshots"
        colorClass="examples"
        heading="Illustrative Examples for screenshots"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Intermittent.png`}
        imageAlt="Illustrative Examples"
      >
        <section aria-labelledby="screenshot-examples">
          <ul>
            <li>
              <strong>Visual confirmation of UI layout:</strong>
              <p>
                A screenshot shows a misaligned button and overlapping labels on
                smaller screens. Keeping the header and section labels visible
                confirms page identity and makes the broken placement obvious.
              </p>
            </li>
            <li>
              <strong>Error messages and pop-ups:</strong>
              <p>
                A screenshot captures <code>404 Not Found</code> with the URL
                visible. The combination of message + address bar speeds up
                tracing and correlation in logs.
              </p>
            </li>
            <li>
              <strong>Data display issues:</strong>
              <p>
                A form screenshot highlights missing “Email” and incorrect
                “Total” values with nearby labels in frame, pointing to a
                data-binding or formatting defect.
              </p>
            </li>
            <li>
              <strong>Styling and formatting errors:</strong>
              <p>
                A single image shows inconsistent font size and color compared
                with the rest of the app, helping design and engineering align
                tokens and styles.
              </p>
            </li>
            <li>
              <strong>Cross-browser/device differences:</strong>
              <ul>
                <li>
                  <strong>Example 1:</strong> On mobile, the navigation menu
                  overlaps content; a screenshot demonstrates obstruction and
                  severity.
                </li>
                <li>
                  <strong>Example 2:</strong> A modal blocks the page after a
                  specific action; the screenshot shows its position and trigger
                  context.
                </li>
                <li>
                  <strong>Example 3:</strong> Low-contrast link color; the
                  screenshot makes the accessibility impact visible.
                </li>
              </ul>
            </li>
          </ul>

          <Callout type="info" compact>
            For intermittent behavior, include a short sequence (before → during
            → after) to show progression. If timing is crucial, attach a brief
            video as complementary evidence.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Issue Screenshots"
        id="screenshots-intro-qacontent"
        qaPairs={[
          {
            question:
              "When should I choose a screenshot over a long description?",
            answer:
              "When the issue is visual or stateful: layout shifts, error messages, incorrect data rendering, or anything where placement and context matter. A single clear image often replaces multiple paragraphs.",
          },
          {
            question: "How much of the screen should I capture?",
            answer:
              "Include the full page region that proves identity and context: visible URL or screen title, the affected component, and any nearby labels or totals. Avoid tight crops that hide context.",
          },
          {
            question: "Should the URL be visible?",
            answer:
              "Yes for web issues. Show the address bar and environment markers (DEV/QA/PROD). For native apps, show the screen title or route equivalent that proves location.",
          },
          {
            question: "What if the problem needs multiple steps to understand?",
            answer:
              "Provide a short, ordered sequence (A → B → C). Use minimal labels and keep each frame uncluttered. Reference each image by label in the ticket steps.",
          },
          {
            question: "When is a video better than screenshots?",
            answer:
              "For timing-dependent or transient defects (spinners, flicker, race conditions) where a sequence happens too fast. Keep clips short and focused on one flow.",
          },
          {
            question: "What should I highlight and how?",
            answer:
              "Use a consistent system: red for problems, blue for context/reference, green for expected or post-fix outcomes. Keep arrows short and avoid overlaps. Add 2–5 word labels when necessary.",
          },
          {
            question:
              "How do I name screenshot files so they are self-explanatory?",
            answer:
              "Mirror the issue title and include where, what, and state: App_Area_Object_Symptom[_State|StepN].ext. Example: Web_Checkout_CartSummary_PromoRejects_Step2.png.",
          },
          {
            question: "What are common mistakes in screenshots?",
            answer:
              "Tight crops that remove identity, missing URL or screen title, heavy annotations that cover the UI, default system filenames, and mixing many colors or styles.",
          },
          {
            question: "How do I show the impact clearly?",
            answer:
              "Keep the relevant totals, labels, or calls to action in frame. If impact is numerical, show both the broken and the correct reference side by side or as Before/After.",
          },
          {
            question: "Do I need timestamps or timezone?",
            answer:
              "Include visible time when the defect is time-sensitive (token expiry, cache TTL, cron windows, DST). Align evidence with server or API timestamps when possible.",
          },
          {
            question: "How do I handle cross-browser or device differences?",
            answer:
              "Capture comparable views with the same scenario and viewport. Present side-by-side with clear labels (Chrome, Safari, iOS). Call out the anomaly with subtle highlights.",
          },
          {
            question: "What about privacy and sensitive data?",
            answer:
              "Redact PII, secrets, tokens, and customer identifiers before sharing. Prefer test accounts and synthetic data. Never expose credentials in address bars or dev tools.",
          },
          {
            question: "Should I include developer tools or console output?",
            answer:
              "Yes if it strengthens the claim. Place console or network panels in view when errors correlate with the visible issue. Keep them readable and not covering key UI.",
          },
          {
            question:
              "How can I make the screenshot accessible to everyone on the team?",
            answer:
              "Use high-contrast annotations, readable zoom (about 75–100%), and concise captions in the ticket. Avoid color-only signaling when possible; pair color with labels.",
          },
          {
            question: "What resolution or DPI works best?",
            answer:
              "Capture at native resolution with legible text. Avoid ultra-high-DPI images that become heavy to load; downscale only if text remains crisp and identifiers stay readable.",
          },
          {
            question: "When should I not use a screenshot?",
            answer:
              "When the issue is purely backend or data-only with no visible effect. In such cases attach logs, queries, or API responses and describe the expected vs actual result.",
          },
          {
            question: "How do I keep annotations from cluttering the image?",
            answer:
              "Prefer minimal boxes and short labels near, not on top of, the element. If the image gets busy, split into two or three focused frames.",
          },
          {
            question: "How do I ensure reproducibility from my screenshot?",
            answer:
              "Show identity (URL or screen title), state (user, env, feature flags), and trigger (what action led here). Pair the image with a clear step list and expected vs actual.",
          },
          {
            question: "Can I reuse the same screenshot in multiple tickets?",
            answer:
              "Only if the context is identical and the file name and caption still make sense. Otherwise, recapture or duplicate with a renamed, context-specific file.",
          },
          {
            question: "What is a good caption format inside the ticket?",
            answer:
              "Short and explicit: “Screenshot B — Cart Summary after applying SAVE10; subtotal unchanged; expected discount missing.” Keep captions near the referenced step.",
          },
          {
            question: "How do I compare Before vs After effectively?",
            answer:
              "Use two images with consistent framing and labels: Before and After. Alternatively, a single composite with columns works if legible and not crowded.",
          },
          {
            question: "How should I store or archive screenshots?",
            answer:
              "Use descriptive filenames, keep them in the issue tracker or a versioned folder, and avoid renaming after others reference them. Link from the ticket body.",
          },
          {
            question: "How do screenshots help audits and compliance?",
            answer:
              "They preserve an objective, time-bound visual record that survives code changes and provides traceability for reviews and post-mortems.",
          },
        ]}
      />
    </>
  );
}

export default memo(ScreenshotsIntro);
