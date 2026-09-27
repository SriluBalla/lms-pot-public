import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function ToolsAccessResources() {
  return (
    <>
      <CourseContent
        heading="POT Tools, Access, and Resources"
        headingLevel="h1"
        id="tools-access"
      >
        <section
          aria-labelledby="tools-access"
          data-testid="section--tools-access"
        >
          <p>
            The organization must provide the POT with essential tools and comprehensive access to ensure success. Independent access allows the POT to operate strategically and without organizational bottlenecks.
          </p>
        </section>
      </CourseContent>

      <HeroTable
        heading="Essential System Access Requirements"
        id="system-access-table"
        colorClass="lite-blue-r"
        headers={["Access Type", "Requirement", "Why It Matters"]}
        accessors={["type", "requirement", "why"]}
        rows={[
          {
            type: "Product & Environments",
            requirement: "Full access to the product in a clean, dedicated environment for thorough testing.",
            why: "Enables holistic and comprehensive testing of all features and administrative functions.",
          },
          {
            type: "Database & Data",
            requirement: "Access to a functional database and training to create and manage data independently.",
            why: "Allows the POT to verify data integrity and flow, a core part of their demonstration.",
          },
          {
            type: "Codebase",
            requirement: "Grant direct (read-only) access to the codebase.",
            why: "Enables the POT to gain a deep understanding of the product’s architecture and verify technical behavior.",
          },
        ]}
      />

      <CourseContent
        heading="Comprehensive Information & Knowledge Transfer"
        headingLevel="h2"
        id="info-transfer"
      >
        <section aria-labelledby="info-transfer">
          <p>
            The POT needs a map of the product ecosystem, not just isolated feature notes.
          </p>
          <ul>
            <li>
              <strong>Ecosystem Map:</strong> Provide a detailed list of all services and applications involved in the product for a complete picture of its ecosystem.
            </li>
            <li>
              <strong>Provisioned Users:</strong> Ensure the POT has access to provisioned users or accounts specifically for testing purposes, enabling realistic scenarios (e.g., standard users, premium users, regional users).
            </li>
            <li>
              <strong>Product Walkthrough:</strong> A comprehensive walkthrough of the product by the Product Owner or Project Manager is crucial for a holistic understanding of all features and functionalities.
            </li>
          </ul>
        </section>
      </CourseContent>

      <Callout type="warning" title="Restricted Access Kills the Role" compact>
        Any systemic restriction that forces the POT to rely on other team members for basic access (DB queries, log files, test users) effectively restricts the POT's function back to the limited scope of the traditional QA, negating the role's purpose.
      </Callout>
    </>
  );
}

export default memo(ToolsAccessResources);