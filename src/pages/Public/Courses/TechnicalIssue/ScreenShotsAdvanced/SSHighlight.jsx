// src/pages/LMS/IssueEvidence/SSHighlight.jsx
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";
import { memo } from "react";

function SSHighlight() {
  return (
    <>
      {/* Highlighting Guidelines Overview */}
      <CourseContent
        id="highlighting-guidelines"
        dataTestId="highlighting-guidelines"
        ariaLabel="Guidelines for highlighting issues in screenshots"
        heading="Highlighting Issues in Screenshots"
        headingLevel="h1"
      >
        <section aria-labelledby="highlighting-guidelines">
          <p>
            Use a <strong>consistent visual language</strong> so reviewers can
            grasp the problem at a glance. Apply these conventions in
            screenshots and annotated evidence:
          </p>
          <ul>
            <li>
              <span className="anno-red">Red Boxes</span> → Mark problems or
              defects.
            </li>
            <li>
              <span className="anno-blue">Blue Boxes</span> → Highlight
              correct/setup context (what’s working or reference areas).
            </li>
            <li>
              <span className="anno-green">Green Boxes</span> → Show fixed or
              expected behavior after resolution.
            </li>
            <li>
              <span className="anno-red">Red Arrows</span> → Illustrate cause →
              effect for how the issue is created.
            </li>
            <li>
              <span className="anno-green">Green Arrows</span> → Illustrate
              cause → effect for how the issue is resolved.
            </li>
            <li>
              <span className="anno-gray">Short annotation text</span> → Add 2–5
              words for clarity (avoid long sentences).
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Red Boxes — explanation with image */}
      <CourseContent
        id="red-boxes"
        dataTestId="red-boxes"
        ariaLabel="Red boxes — problem areas"
        heading={<span className="anno-red">Red Boxes — Problem Areas</span>}
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-RedBox.png`}
        imageAlt="Red Boxes — Problem Areas"
        imagePosition="right"
      >
        <section aria-labelledby="red-boxes">
          <p>
            Use red to enclose the exact element or region that is incorrect,
            broken, or unexpected.
          </p>
          <ul>
            <li>
              <strong>Overlap:</strong> Button covering part of a form field.
            </li>
            <li>
              <strong>Text bleed:</strong> Labels spilling out of their
              container or cut off.
            </li>
            <li>
              <strong>Wrong data:</strong> Invoice subtotal not matching line
              items.
            </li>
            <li>
              <strong>Incomplete data:</strong> Required email/phone field left
              blank after submission.
            </li>
            <li>
              <strong>Loading issues:</strong> Persistent placeholders/blank
              regions after page loads.
            </li>
            <li>
              <strong>Accessibility issues:</strong> Low-contrast text or
              missing alt text on images.
            </li>
          </ul>

          <h3>Tips</h3>
          <ul>
            <li>
              <strong>Be precise:</strong> Enclose only the relevant area.
            </li>
            <li>
              <strong>Disambiguate multiples:</strong> If several problems
              appear, number them (①, ②, ③).
            </li>
            <li>
              <strong>Keep contrast:</strong> Pick a red that remains visible
              over the background.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Red Boxes — Do vs Don't */}

      <HeroTable
        heading="Red Boxes — Do vs Don’t"
        id="table-red-boxes"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Box only the defective element/region.</li>
                <li>Number multiple issues on the same screen (①, ②, ③).</li>
                <li>Ensure red remains visible over the background.</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Outline the entire screen for a small problem.</li>
                <li>
                  Use red to mark correct/reference areas (use blue instead).
                </li>
                <li>Stack overlapping red boxes that create visual clutter.</li>
              </ul>
            ),
          },
        ]}
      />
      <CourseContent
        id="red-boxes-dovsdont"
        dataTestId="red-boxes-dovsdont"
        ariaLabel="Red boxes — do versus don't"
      >
        <Callout type="tip" compact>
          If one image feels crowded, split into a short sequence (A, B, C…) and
          reference each by label in the ticket.
        </Callout>
      </CourseContent>

      {/* Blue Boxes — explanation with image */}
      <CourseContent
        id="blue-boxes"
        dataTestId="blue-boxes"
        ariaLabel="Blue boxes — correct or setup context"
        heading={
          <span className="anno-blue">
            Blue Boxes — Correct / Setup Context
          </span>
        }
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-BlueBox.png`}
        imageAlt="Blue Boxes — Correct / Setup Context"
        imagePosition="right"
      >
        <section aria-labelledby="blue-boxes">
          <p>
            Use blue to provide contrast around <em>correct</em> values or{" "}
            <em>setup/expected</em> elements that help explain the scenario.
          </p>
          <ul>
            <li>
              <strong>Correct reference:</strong> Blue around the correct{" "}
              <em>Total</em>, with red around the incorrect <em>Subtotal</em>.
            </li>
            <li>
              <strong>Setup artifacts:</strong> Feature flags, environment
              banners (DEV/QA/PROD), or config toggles.
            </li>
            <li>
              <strong>Contextual anchors:</strong> Date/time or time-zone
              display when the issue is time-sensitive.
            </li>
          </ul>
          <p>
            This separation (red = problem, blue = reference/setup) reduces
            ambiguity and makes your narrative self-evident.
          </p>
        </section>
      </CourseContent>

      {/* Blue Boxes — Do vs Don't */}

      <HeroTable
        heading="Blue Boxes — Do vs Don’t"
        id="table-blue-boxes"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Mark correct references adjacent to the broken item.</li>
                <li>
                  Box setup elements (env banners, feature flags, toggles).
                </li>
                <li>
                  Include anchors like date/time for time-sensitive issues.
                </li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Use blue to mark the defective element (that’s red).</li>
                <li>Overcrowd the screen with multiple blue boxes.</li>
                <li>Mix blue and red on the same tiny region.</li>
              </ul>
            ),
          },
        ]}
      />
      <CourseContent
        id="blue-boxes-dovsdont"
        dataTestId="blue-boxes-dovsdont"
        ariaLabel="Blue boxes — do versus don't"
      >
        <Callout type="tip" compact>
          Keep labels short (3–7 words). If more explanation is needed, put it
          in the ticket body next to the image reference.
        </Callout>
      </CourseContent>

      {/* Red Arrows — explanation with image */}
      <CourseContent
        id="red-arrows"
        dataTestId="red-arrows"
        ariaLabel="Red arrows — cause and effect"
        heading={<span className="anno-red">Red Arrows — Cause → Effect</span>}
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-RedArrow.png`}
        imageAlt="Red Arrows — Cause to Effect"
        imagePosition="right"
      >
        <section aria-labelledby="red-arrows">
          <p>
            Use red arrows to connect the action that triggers the problem to
            the visible outcome.
          </p>
          <ul>
            <li>
              <strong>Form validation:</strong> Submit button → inline error.
            </li>
            <li>
              <strong>Navigation break:</strong> Menu link → wrong page/URL.
            </li>
            <li>
              <strong>Console/API failure:</strong> Control → error toast or
              console trace.
            </li>
            <li>
              <strong>Timeout:</strong> “Fetch Data” → “Request Timed Out.”
            </li>
          </ul>

          <h3>Why it works</h3>
          <ul>
            <li>
              <strong>Clarity:</strong> Shows cause/effect without long
              explanations.
            </li>
            <li>
              <strong>Focus:</strong> Guides the eye along the defect path.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Red Arrows — Do vs Don't */}
      <HeroTable
        heading="Red Arrows — Do vs Don’t"
        id="table-red-arrows"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Connect user action to the visible error or failure.</li>
                <li>Keep arrow paths short and unambiguous.</li>
                <li>Use a single arrow per causal step in sequence.</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Decorate the screen without a clear cause/effect pair.</li>
                <li>Cross arrows over each other, creating visual noise.</li>
                <li>Point to outcomes that aren’t shown on screen.</li>
              </ul>
            ),
          },
        ]}
      />
      <CourseContent
        id="red-arrows-dovsdont"
        dataTestId="red-arrows-dovsdont"
        ariaLabel="Red arrows — do versus don't"
      >
        <Callout type="tip" compact>
          Mirror the sequence in your steps: “A → B → C”. Label images (A, B, C)
          and refer to them in the description.
        </Callout>
      </CourseContent>

      
    </>
  );
}

export default memo(SSHighlight);
