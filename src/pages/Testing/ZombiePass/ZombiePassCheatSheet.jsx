import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ZombiePassCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-zombie-pass"
        label="🖨 Print 360° Audit & Zombie Pass Checklist"
      />

      <article className="pcs-content" id="cheat-zombie-pass">
        <CourseContent
          heading="📑 The 360° Audit & Zombie Pass Cheat Sheet"
          id="zombie-pass-cheatsheet"
        >
          <p>
            A green user interface is only cosmetic proof[cite: 2]. A <strong>Zombie Pass</strong> occurs 
            when the screen declares victory while the network, database, or backend services drop, 
            truncate, or reject the data[cite: 2]. Use this cheat sheet as your operational checklist 
            to audit software reality across the entire 360° stack[cite: 2].
          </p>
        </CourseContent>

        <HeroTable
          heading="🔍 360° Forensic Audit: Do’s & Don’ts"
          id="cheatsheet-audit-dodont"
          colorClass="dont"
          headers={["Do", "Don’t"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Inspect DevTools Network tab status codes and outgoing request payloads.",
              col2: "Don’t assume a green UI banner or toast message means the backend succeeded.",
            },
            {
              col1: "Run direct SQL queries against the replica to verify stored row state and column limits.",
              col2: "Don’t trust client-side DOM forms as proof of database persistence.",
            },
            {
              col1: "Inspect browser console logs and terminal server streams for unhandled exceptions.",
              col2: "Don’t overlook swallowed 500 errors masked by frontend try/catch blocks.",
            },
            {
              col1: "Formulate expected results across the full stack: UI => Network => Persistence.",
              col2: "Don’t write isolated assertions like 'verify user is saved' based solely on visible text.",
            },
          ]}
        />

        <HeroTable
          heading="⚙️ The 4 Layers of Audit Matrix"
          id="cheatsheet-four-layers"
          colorClass="blue"
          headers={["Layer", "Audit Surface", "Target Inspection", "Zombie Pass Warning Sign"]}
          accessors={["col1", "col2", "col3", "col4"]}
          rows={[
            {
              col1: "Layer 1: UI / Surface",
              col2: "Browser Window & DOM",
              col3: "Visual states, input focus, layout shifts, validation errors",
              col4: "Red console errors while a green confirmation modal renders on screen",
            },
            {
              col1: "Layer 2: Network / API",
              col2: "HTTP Gateways & Payloads",
              col3: "Status codes (200, 201, 400, 422, 500), payload JSON, auth headers",
              col4: "Swallowed 500s or HTTP 200 responses returning `{ success: false, error: ... }`",
            },
            {
              col1: "Layer 3: Persistence / DB",
              col2: "Relational Tables & Disk",
              col3: "Table row existence, column constraints, foreign keys, timestamps",
              col4: "Silent truncation (e.g., VARCHAR limits) or records routed to a null tenant pool",
            },
            {
              col1: "Layer 4: Code / Runtime",
              col2: "Repository PRs & Logs",
              col3: "Branch logic diffs, async job queues, error handling wrappers",
              col4: "Empty `catch (err) {}` blocks that suppress server failures to prevent UI crashes",
            },
          ]}
        />

        <Callout type="tip" title="📌 The POT Cardinal Rule" compact>
          A green user interface proves nothing on its own[cite: 2]. Software integrity is certified only when 
          the <strong>UI, the Network, and the Database tell the exact same story</strong>[cite: 2]. If any layer 
          stumbles, the feature is not ready[cite: 2].
        </Callout>

        <PrsnUttar
          heading="Quick Reference: The Zombie Pass"
          headingLevel="h2"
          id="cheatsheet-zombie-qacontent"
          qaPairs={[
            {
              question: "What exactly is a Zombie Pass?",
              answer:
                "A Zombie Pass is a test check that looks completely successful on the surface (green UI toast, passing automation assertion) while the underlying system failed—such as a dropped database record, truncated text, or swallowed 500 API call.",
            },
            {
              question: "Why do automated tests frequently produce Zombie Passes?",
              answer:
                "Most automation checks only assert DOM presence (e.g., `expect(page.getByText('Saved')).toBeVisible()`). If a developer's catch block renders that toast on an error, the automated test passes on a broken feature.",
            },
            {
              question: "How does the POT 360° stack prevent these failures?",
              answer:
                "By tying expected results across every seam. Every Check Case documents: Click button Save => UI renders active state, API returns 200/201 with matching payload, and direct SQL query confirms record row persistence.",
            },
            {
              question: "What core access must a POT secure to audit all 4 layers?",
              answer:
                "Lower-environment login access, read-only SQL database replica credentials, API documentation/Postman collections, and repository read access for PR and log tracing.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(ZombiePassCheatSheet);