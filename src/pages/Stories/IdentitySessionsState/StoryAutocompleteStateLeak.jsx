import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryAutocompleteStateLeak() {
  return (
    <article className="story-module" id="story-autocomplete-state-leak">
      <Heading
        heading="CareSync: Employee Portal: Browser Autofill: Overwrites Collapsed Form State"
        headingLevel="h2"
        id="autocomplete-state-heading"
      />

      <CourseContent
        imageSrc="images/story/BrowserAutofill.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Browser autofill mechanism populating unrendered or collapsed input elements across an HR profile form"
      >
        <p>
          An enterprise HR platform revamped its profile management screen into an accordion-based layout. 
          The delivery specification was concise: <em>&quot;Organize employee profile into collapsed sections Personal 
          Details, Emergency Contacts, and Banking to reduce visual clutter.&quot;</em>
        </p>
        <p>
          Unit tests verified that each accordion collapsed and expanded on click. Component integration suites 
          simulated entering a new phone number into the &quot;Personal Details&quot; section, verified the JSON payload 
          sent to the API, and confirmed that only modified fields were submitted. All automated verification passed.
        </p>
        <p>
          In production, personal records began mysteriously corrupting related contact profiles.
        </p>
        <p>
          When an employee focused the &quot;Personal Phone&quot; input, their browser autofill engine suggested their 
          saved contact card. The user clicked the suggestion to populate their phone number. However, modern browser 
          autofill engines scan the entire DOM tree, including elements hidden with CSS <code>display: none</code> inside 
          collapsed accordion panels.
        </p>
        <p>
          The browser matched the hidden &quot;Emergency Contact Phone&quot; input inside the collapsed panel and silently 
          injected the employee&apos;s personal mobile number into it. Because the accordion was closed, the employee never 
          saw the change. When they clicked &quot;Save,&quot; the form serialized both visible and hidden fields, completely 
          erasing the employee&apos;s spouse as the designated emergency contact.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Hidden DOM elements inside closed UI accordions remained fully targetable by native 
          browser autofill heuristics, persisting unreviewed values directly into application state.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing forms exclusively via synthetic keyboard typing events rather than 
          exploring native browser autofill and password manager behaviors.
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
              <><strong>Synthetic Keystrokes:</strong> Tested inputs using programmatic typing helpers that never trigger browser autofill engines.</>,
              <><strong>Accordion Isolation:</strong> Tested each section independently without observing cross-section DOM interaction during autofill.</>,
              <><strong>DOM Blindness:</strong> Assumed CSS <code>display: none</code> shielded inputs from browser-level document interaction.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates complex forms inside fully configured browsers with active autofill and password manager profiles.</>,
              <><strong>Heuristic Exploration:</strong> Triggers address and identity autofill, inspecting collapsed sections and serialized network payloads for phantom entries.</>,
              <><strong>The Release Demo:</strong> Demonstrates profile updates using native autofill live, validating that hidden form controls are unmounted or sanitized.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-autocomplete-state-leak"
        heading="The Hidden Autofill Overwrite"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why does browser autofill affect inputs that are hidden or collapsed?",
            answer:
              "Browsers evaluate forms at the DOM tree level, not the visible viewport level. Unless an input is completely removed from the DOM or given explicit autocomplete tokens, browser autofill algorithms match field names, IDs, and label text across the entire form, silently injecting data into inputs hidden with CSS display: none or opacity: 0.",
          },
          {
            question: "How should modern web applications architect multi-section forms to prevent this?",
            answer:
              "Forms should unmount hidden panel inputs from the DOM entirely when collapsed, or partition distinct workflows into separate HTML form elements. Inputs should also specify explicit, granular autocomplete attributes (e.g., autocomplete='tel' vs. autocomplete='off') to prevent generic heuristic matching.",
          },
          {
            question: "How does the POT approach detect silent autofill state corruption?",
            answer:
              "Rather than using programmatic keypress scripts that bypass browser extensions and autofill engines, a POT uses a real browser equipped with standard user profiles. By triggering native autofill prompts and auditing network mutation payloads, the POT uncovers hidden field injections before users submit corrupted data.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryAutocompleteStateLeak);