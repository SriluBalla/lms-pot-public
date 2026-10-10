import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";

function QAvsSDETvsPOTCheatSheet() {
  return (
    <div id="chapter4-cheatsheet" className="cheatsheet-container">
      <div className="cheatsheet-header">
        <PrintButton
          label="🖨️ Print Chapter 4 Cheat Sheet"
          target="#chapter4-cheatsheet"
        />
      </div>

      <Table
        id="triad-comparison-matrix"
        heading="Chapter 4: The Quality Triad &amp; Independence Reference"
        headingLevel="h2"
        headers={[
          "Dimension",
          "Quality Assurance (QA)",
          "SDET",
          "Product Owner in Test (POT)",
        ]}
        rows={[
          [
            "Primary Mandate",
            "In-sprint tactical checking and story card AC verification.",
            "Test infrastructure, automation frameworks, and CI/CD runners.",
            "Whole-product truth, software integrity, and data sanctity.",
          ],
          [
            "Organizational Scope",
            "Embedded directly inside the Scrum sprint pod.",
            "Shared platform engineering, DevOps, or test tooling squads.",
            "Autonomous custodian aligned directly with the product.",
          ],
          [
            "Operational Method",
            "Deterministic checks of active user story branches.",
            "Writing Playwright automation code, API harnesses, and pipeline gates.",
            "Human exploratory testing across the full 360° stack (UI, API, DB).",
          ],
          [
            "Primary Deliverable",
            "Jira status updates, sprint defect tickets, and local checklists.",
            "Test repos, CI pipeline gates, and test execution telemetry.",
            "Living Check Cases, test data wikis, and live product demos.",
          ],
          [
            "Entry Timing",
            "During active sprint development on local branches.",
            "Once APIs, contracts, and DOM locators are exposed and stable.",
            "At the Settled Threshold—when working software is tangible and deployed.",
          ],
          [
            "View of Defects",
            "Local defects to log against developer story cards.",
            "Pipeline script failures, broken locators, or execution timeouts.",
            "Systemic issues and structural opportunities for improvement.",
          ],
          [
            "Governing Ratio",
            "1–2 QAs per engineering sprint pod.",
            "Shared platform resource across multiple teams.",
            "Exactly One POT per Product (or Component POT per sub-product).",
          ],
        ]}
      />

      <Callout
        type="tip"
        heading="Core Axioms to Remember"
        id="cheatsheet-axioms"
      >
        <ul>
          <li><strong>The Blender Model Fails:</strong> Combining in-sprint checking, test platform coding, and product integrity into a single role creates conflicting incentives and collapses quality.</li>
          <li><strong>Beyond the Card:</strong> A product can satisfy every Acceptance Criteria on a Jira ticket and still completely fail in production. Real testing explores whole-system behavior.</li>
          <li><strong>Autonomous Shield:</strong> The POT operates parallel to sprint teams to ensure evaluation remains objective and unhurried by sprint burndown quotas.</li>
          <li><strong>The Singular Custodian:</strong> Exactly One POT per Product. When scaling, decompose the enterprise into sub-products using Modular Product Sovereignty.</li>
        </ul>
      </Callout>
    </div>
  );
}

export default memo(QAvsSDETvsPOTCheatSheet);