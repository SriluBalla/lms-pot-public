import CourseSnippet from "@components/Hero/CourseSnippet";
import HeroHeading from "@components/Hero/HeroHeading";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function BrowserJS() {
  return (
    <>
      <HeroHeading
        heading="Local Storage Management"
      />
      <CourseSnippet
        heading="Clear Session Storage"
        snippetCode={`sessionStorage.clear();`}
        commentExplanation="Wipes all data stored in the current browser session. Useful for testing logouts or starting fresh user journeys."
        id="snippet-clear-session"
      />

      <CourseSnippet
        heading="Set a Local Storage Flag"
        snippetCode={`localStorage.setItem('feature_A_enabled', 'true');`}
        commentExplanation="Set a feature flag or persistence setting. Useful for debugging specific product features toggled via storage."
        id="snippet-set-local-flag"
      />

      <HeroHeading
        heading="DOM Manipulation for Debugging"
      />
      <CourseSnippet
        heading="Check Element Value by ID"
        snippetCode={`document.getElementById('username-input').value;`}
        commentExplanation="Quickly retrieve the current text value entered into a form field using its ID."
        id="snippet-dom-value"
      />

      <CourseSnippet
        heading="Check for Body Class"
        snippetCode={`document.body.classList.contains('no-scroll-modal-active');`}
        commentExplanation="Verify if a global class (often used for modals or dark mode) is correctly applied to the page body."
        id="snippet-dom-check-class"
      />

      <CourseSnippet
        heading="Enable a Disabled Button"
        snippetCode={`document.querySelector('.submit-button').removeAttribute('disabled');`}
        commentExplanation="Forces a disabled button (or any element) to become active for testing error paths or form submission."
        id="snippet-dom-enable"
      />

      <CourseSnippet
        heading="Click Event"
        snippetCode={`document.querySelector('#hidden-menu-button').click();`}
        commentExplanation="Triggers a click event on an element that might be hard to interact with manually (e.g., hidden behind a modal or obscured)."
        id="snippet-dom-click"
      />
      <HeroHeading
        heading="Data Collection (Quick Scraping)"
      />
      <CourseSnippet
        heading="Collect Text Content"
        snippetCode={`Array.from(document.querySelectorAll('.item-price'))
    .map(el => el.textContent)
    .join(', ');`}
        commentExplanation="Collects the text from all elements matching the CSS selector '.item-price' and returns them as a comma-separated string."
        id="snippet-collect-text"
      />

    </>
  );
}

export default memo(BrowserJS);
