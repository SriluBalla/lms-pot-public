import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@/components/Course/Heading";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function TestFrameworksCheatSheet() {
  const masterMatrixHeaders = [
    "Framework Dimension",
    "Fragile E2E Clickers (Anti-Pattern)",
    "POT Standard (Playwright & Vitest)",
  ];

  const masterMatrixRows = [
    [
      "Core Purpose & Scope",
      "Attempts to automate testing across every screen with 100% end-to-end browser flows.",
      "Deterministic machine checking focused strictly on critical user paths and settled architecture.",
    ],
    [
      "Execution Stack",
      "Bloated, slow Selenium setups or forbidden headless wrappers with brittle sleep timers.",
      "Playwright for browser/system checks; Vitest + RTL test harnesses for isolated component contracts.",
    ],
    [
      "Locator Strategy",
      "Volatile CSS selectors, generated DOM paths, and deep XPath strings that break on CSS restyles.",
      "User-facing roles, semantic test IDs, and stable accessibility attributes tied to system behavior.",
    ],
    [
      "State & Data Management",
      "Hardcoded test credentials, static URLs, and dynamic IDs baked into step scripts.",
      "Decoupled test configs, environment secrets, and centralized data sheets / SQL seed wikis.",
    ],
    [
      "Verification Depth",
      "Surface-only assertions; turns green when a visual toast appears, masking silent failures.",
      "360° verification across the full stack: DOM state, API network payloads, and database records.",
    ],
    [
      "Maintenance ROI",
      "Crushing Checking Tax: a 3-line frontend change forces 100 lines of brittle script triage.",
      "Low maintenance overhead: fast component checks protect code units while targeted E2E checks guard real journeys.",
    ],
  ];

  const failureModesRows = [
    [
      "Surface Alert vs. API Crash",
      "Playwright fills out form and asserts banner has text <code>Saved Successfully</code>.",
      "PASS: Modal closes and green toast notification renders.",
      "Zombie Pass: Backend returned a 500 status code; payload dropped and no record was saved.",
    ],
    [
      "Dynamic Data Collision",
      "Script registers user with hardcoded email <code>user@example.com</code> on shared staging.",
      "PASS: Runs clean on the initial execution.",
      "Collision: Subsequent runs or parallel worker threads crash due to unique constraint DB errors.",
    ],
    [
      "Volatile CSS Restyle",
      "Script locates button using <code>div > .btn-primary-active-v2</code>.",
      "PASS: Verified across sprint checkouts.",
      "Fragile Trap: Design system updates styling class; test suite breaks despite zero logic changes.",
    ],
    [
      "Unmocked Provider Harness",
      "Vitest mounts component directly without wrapping needed context providers.",
      "FAIL: Throws unhandled React Context or Redux store runtime errors.",
      "Harness Fix: Centralize context providers and auth stubs inside a reusable Component Factory.",
    ],
  ];

  const capstoneQAPairs = [
    {
      question: "Q: Why does a 1,000-check green Playwright suite still miss critical production bugs?",
      answer:
        "A: Because automation only checks pre-programmed, binary assertions against conditions an engineer remembered to write. Passing checks only confirm that yesterday's expected answers still match. They cannot explore unexpected state interactions, broken responsive viewports, network latency, or emergent UX confusion.",
    },
    {
      question: "Q: What is the 'Checking Tax' and how do we prevent it?",
      answer:
        "A: The Checking Tax is the time spent babysitting brittle automation. When updating 3 lines of source code requires debugging 100 lines of flaky browser scripts, your framework has become a maintenance sinkhole. Keep suites resilient by using stable user-facing locators, offloading unit checks to fast Vitest harnesses, and keeping E2E Playwright runs focused strictly on critical paths.",
    },
    {
      question: "Q: When should a check live in Vitest versus Playwright?",
      answer:
        "A: Use Vitest with React Testing Library for fast, isolated component logic, provider states, and edge validations via a centralized Test Harness. Reserve Playwright for true end-to-end journeys that must prove multi-page workflows, cross-service network contracts, and live persistence.",
    },
    {
      question: "Q: Why must automated checking wait until the Settled Threshold?",
      answer:
        "A: As the POT principle states: 'You cannot weigh a baby before it is born.' Automating during rapid mid-sprint code churn forces engineers to rewrite brittle selectors and fluid step flows repeatedly. Checking delivers maximum ROI only after working, integrated software is tangible and deployed.",
    },
    {
      question: "Q: What does a 360° assertion look like in an automation script?",
      answer:
        "A: It verifies the whole system, not just the surface screen. Instead of stopping when a green checkmark appears in the DOM, a 360° check asserts that the API returned the expected HTTP status and payload, and confirms that the database record mutated to the correct state.",
    },
  ];

  return (
    <>
      <PrintButton
        label="🖨️ Print Test Frameworks"
        targetId="test-frameworks-cheatsheet"
      />

      <article className="pcs-content" id="test-frameworks-cheatsheet">
        <Heading
          heading="Automated Test Frameworks"
          headingLevel="h2"
          id="test-frameworks-cheatsheet-heading"
        />

        <Callout type="note" title="Executive Reference">
          <p>
            A field guide to engineering deterministic check suites without the maintenance trap. 
            Tools execute algorithmic assertions; humans explore software. Build frameworks that protect 
            stability without becoming technical sinkholes.
          </p>
        </Callout>

        <Table
          id="framework-architectural-matrix"
          heading="Comparative Master Matrix: Fragile Scripting vs. POT Framework Architecture"
          headingLevel="h3"
          headers={masterMatrixHeaders}
          rows={masterMatrixRows}
        />

        <Table
          id="framework-breakdown-scenarios"
          heading="Framework Realities: Green Checks vs. System Truth"
          headingLevel="h3"
          colorClass="lite-blue"
          headers={[
            "Scenario & Trap",
            "The Scripted Assertion",
            "The Runner Verdict",
            "The Underlying System Reality",
          ]}
          rows={failureModesRows}
        />

        <Callout type="warning" title="Core Framework Axioms">
          <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem", lineHeight: "1.6" }}>
            <li>
              <strong>Automation Only Checks; It Never Tests:</strong> Automated suites execute deterministic checks against anticipated outcomes. Only humans test through open exploration.
            </li>
            <li>
              <strong>The Checking Tax Must Not Exceed Feature Cost:</strong> If maintaining test scripts consumes more capacity than shipping source code, the framework is an operational drag, not a safety net.
            </li>
            <li>
              <strong>Decouple Data from Step Logic:</strong> Environment URLs, authentication tokens, and dynamic database seeds belong in external configs and data wikis, never hardcoded inside test scripts.
            </li>
            <li>
              <strong>Verify the 360° Truth:</strong> Never settle for a green DOM element. Validate HTTP payloads and check database mutations before marking a system check passed.
            </li>
            <li>
              <strong>Centralize Harnesses:</strong> Use the Component Factory pattern in Vitest to share providers and mocks, and use Page Objects with custom fixtures in Playwright. Never use deprecated or prohibited runners like Puppeteer.
            </li>
          </ul>
        </Callout>

        <PrsnUttar
          id="prsn-test-frameworks-capstone"
          heading="Test Frameworks: Architectural Doubts & Realities"
          qaPairs={capstoneQAPairs}
        />
      </article>
    </>
  );
}

export default memo(TestFrameworksCheatSheet);