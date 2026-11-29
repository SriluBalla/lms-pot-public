import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import CourseSnippet from "@components/Course/CourseSnippet";
import { memo } from "react";

function BrowserJS() {
  return (
    <>
      <CourseContent
        colorClass="lite-blue-r"
        id="browser-js-intro"
      >
        <p>
          Modern single-page applications manage critical state—feature flags, draft forms, authentication tokens, and conditional UI locks—directly inside browser memory and the live DOM. Executing targeted JavaScript snippets inside the DevTools Console exposes client-side state, bypasses surface UI blocks to test backend validation, and extracts structured page telemetry in seconds.
        </p>
        <p>
          The commands below provide copy-paste browser snippets organized across client storage inspection, live DOM manipulation, bulk data extraction, and runtime performance diagnostics.
        </p>
      </CourseContent>

      <Callout
        type="tip"
        title="How to Use These Browser Console Snippets"
        colorClass="green"
        id="browser-js-callout"
      >
        Open browser Developer Tools (<code>F12</code> or <code>Cmd + Option + I</code>), switch to the <strong>Console</strong> tab, paste any snippet below, and press <code>Enter</code>. Replace bracketed or sample CSS selectors (such as <code>#username-input</code> or <code>.item-price</code>) with the target element identifiers from the active page. Note that <code>HttpOnly</code> cookies cannot be read or cleared via JavaScript by design and must be inspected under the <strong>Application &gt; Cookies</strong> panel.
      </Callout>

      {/* =========================================================
          1. CLIENT STORAGE & FEATURE FLAG MANAGEMENT
         ========================================================= */}
      <Heading
        
        heading="Client Storage & Feature Flag Management"
        id="js-section-storage"
      />

      <CourseSnippet
        heading="List All LocalStorage Keys & Values"
        snippetCode={`console.table(Object.entries(localStorage));`}
        commentExplanation="Renders every key-value pair currently persisted in localStorage as a clean, sortable console table. Useful for exposing unscoped draft keys, stale user profile caches, or leaked tokens across user sessions."
        id="snippet-list-local-storage"
      />

      <CourseSnippet
        heading="Wipe Active Tab Session Storage (sessionStorage.clear)"
        snippetCode={`sessionStorage.clear();`}
        commentExplanation="Purges all temporary key-value pairs bound to the active browser tab without clearing HTTP asset caches. Useful for resetting multi-step wizard answers or verifying cold-start behavior on page reload."
        id="snippet-clear-session"
      />

      <CourseSnippet
        heading="Wipe Persistent Local Storage (localStorage.clear)"
        snippetCode={`localStorage.clear();`}
        commentExplanation="Clears persistent origin storage across tabs. Helpful for verifying whether a logout sequence properly terminates client identity or leaves behind stale cached state that survives refreshes."
        id="snippet-clear-local"
      />

      <CourseSnippet
        heading="Inject Feature Flag or Beta Toggle (localStorage.setItem)"
        snippetCode={`localStorage.setItem('feature_A_enabled', 'true');`}
        commentExplanation="Stamps a client-evaluated feature flag or opt-in toggle directly into browser storage before reloading—eliminating multi-day waits on external flag dashboard approvals."
        id="snippet-set-local-flag"
      />

      <CourseSnippet
        heading="Inspect Accessible Non-HttpOnly Cookies (document.cookie)"
        snippetCode={`document.cookie.split('; ').map(c => c.trim());`}
        commentExplanation="Lists all cookies exposed to client-side JavaScript. If sensitive session identifiers or auth tokens appear in this output, they lack the HttpOnly security flag and are exposed to cross-site scripting (XSS)."
        id="snippet-inspect-cookies"
      />

      {/* =========================================================
          2. LIVE DOM INSPECTION & INTERACTION OVERRIDES
         ========================================================= */}
      <Heading
        
        heading="Live DOM Inspection & Interaction Overrides"
        id="js-section-dom"
      />

      <CourseSnippet
        heading="Read Raw Input Field Value by ID"
        snippetCode={`document.getElementById('username-input')?.value;`}
        commentExplanation="Retrieves the exact underlying value held by a form input, including hidden fields or masked values populated by browser autofill."
        id="snippet-dom-value"
      />

      <CourseSnippet
        heading="Verify Global Body State Class"
        snippetCode={`document.body.classList.contains('no-scroll-modal-active');`}
        commentExplanation="Returns true or false depending on whether a state class (such as scroll-lock or dark-theme) is applied to the document body—useful when verifying modal cleanup after closing overlays."
        id="snippet-dom-check-class"
      />

      <CourseSnippet
        heading="Force-Enable a Disabled Submit Button"
        snippetCode={`document.querySelector('.submit-button')?.removeAttribute('disabled');`}
        commentExplanation="Strips the HTML disabled attribute from a client-gated button so the form can be submitted with empty or invalid payloads—proving whether the backend API enforces validation independently of UI guards."
        id="snippet-dom-enable"
      />

      <CourseSnippet
        heading="Programmatically Trigger Element Click"
        snippetCode={`document.querySelector('#hidden-menu-button')?.click();`}
        commentExplanation="Dispatches a native click event directly on an element obscured by overlapping modals, sticky headers, or off-screen containers."
        id="snippet-dom-click"
      />

      <CourseSnippet
        heading="Inspect Computed CSS Property on Target Element"
        snippetCode={`getComputedStyle(document.querySelector('.primary-cta')).zIndex;`}
        commentExplanation="Reads the final resolved CSS value calculated by the browser rendering engine (such as zIndex, display, or pointerEvents) to diagnose unclickable elements or overridden stylesheet rules."
        id="snippet-dom-computed-style"
      />

      {/* =========================================================
          3. BULK DATA EXTRACTION & AUDIT SCRAPING
         ========================================================= */}
      <Heading
        
        heading="Bulk Data Extraction & Audit Scraping"
        id="js-section-scraping"
      />

      <CourseSnippet
        heading="Extract Text List from Matching Elements"
        snippetCode={`Array.from(document.querySelectorAll('.item-price'))
  .map(el => el.textContent.trim())
  .join(', ');`}
        commentExplanation="Collects trimmed text across every DOM node matching the target selector—useful for quickly totaling displayed line-item prices or auditing rendered table values against API payloads."
        id="snippet-collect-text"
      />

      <CourseSnippet
        heading="Audit All Image Assets for Broken Loads"
        snippetCode={`Array.from(document.images)
  .filter(img => !img.complete || img.naturalWidth === 0)
  .map(img => img.src);`}
        commentExplanation="Scans every <img> element on the active page and returns the source URLs of any image that failed to load (HTTP 404 or broken CDN path) without manual visual scanning."
        id="snippet-broken-images"
      />

      <CourseSnippet
        heading="Extract All Anchor Hrefs on Active View"
        snippetCode={`Array.from(document.querySelectorAll('a[href]'))
  .map(a => ({ text: a.textContent.trim(), href: a.href }));`}
        commentExplanation="Exports every hyperlink label and resolved destination URL on the page as an inspectable array—useful for spotting dead # placeholders, staging URL leaks, or missing route paths."
        id="snippet-extract-links"
      />

      {/* =========================================================
          4. RUNTIME PERFORMANCE & NETWORK RESOURCE TIMING
         ========================================================= */}
      <Heading
        
        heading="Runtime Performance & Resource Timing"
        id="js-section-performance"
      />

      <CourseSnippet
        heading="Measure Full Page Navigation Timing Breakdown"
        snippetCode={`(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  return {
    dnsMs: Math.round(nav.domainLookupEnd - nav.domainLookupStart),
    ttfbMs: Math.round(nav.responseStart - nav.requestStart),
    domInteractiveMs: Math.round(nav.domInteractive),
    totalLoadMs: Math.round(nav.duration)
  };
})();`}
        commentExplanation="Queries the W3C Navigation Timing API to separate DNS lookup, Time to First Byte (TTFB), and DOM processing times—isolating backend API slowness from frontend rendering delays."
        id="snippet-perf-navigation"
      />

      <CourseSnippet
        heading="Identify Slowest API & Asset Calls (> 500ms)"
        snippetCode={`console.table(
  performance.getEntriesByType('resource')
    .filter(r => r.duration > 500)
    .map(r => ({
      type: r.initiatorType,
      name: r.name.split('/').pop(),
      durationMs: Math.round(r.duration)
    }))
);`}
        commentExplanation="Filters the browser's live resource timeline to list every fetch/XHR endpoint, script, or asset taking longer than 500ms—pinpointing exact latency bottlenecks during single-page app transitions."
        id="snippet-perf-slow-resources"
      />
    </>
  );
}

export default memo(BrowserJS);