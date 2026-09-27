import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SDLCCheatsheet() {
  return (
    <>
      <hr />

      <PrintButton
        target="#cheat-sdlc-final"
        label="🖨 Print SDLC Models & Stages Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-sdlc-final">
        <CourseContent
          heading="📑 SDLC Models & Stages Cheat Sheet"
          id="sdlc-cheatsheet"
        >
          <p>
            The <strong>Software Development Life Cycle (SDLC)</strong> is the essential blueprint that guides a project from an initial idea to a polished, functional system. Its evolution reflects the industry's continuous effort to mitigate risk and build high-quality software faster.
          </p>
        </CourseContent>

        <HeroTable
          heading="📜 SDLC Evolution: Six Decades of Change"
          id="cheatsheet-sdlc-timeline"
          colorClass="default"
          headers={["Decade/Era", "Core Focus & Key Model", "Risk Mitigation Strategy"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "1970s - 1980s",
              col2: "Reaction & Formalization (Iterative, Spiral Model)",
              col3: "Explicit risk analysis (Spiral Model) and early learning (Prototyping) to address late discovery cost.",
            },
            {
              col1: "1990s",
              col2: "Speed & Adaptability (RAD)",
              col3: "Prioritized building functional prototypes and user involvement over exhaustive, rigid documentation.",
            },
            {
              col1: "New Millennium (2001)",
              col2: "Agile Revolution (Scrum, Kanban)",
              col3: "Frequent collaboration and incremental delivery to minimize the risk of building the wrong product.",
            },
            {
              col1: "Today",
              col2: "Continuous SDLC (DevOps, CI/CD)",
              col3: "Automation of delivery pipeline to eliminate human error and ensure continuous quality ('shift left').",
            },
          ]}
        />
        
        <HeroTable
          heading="📊 Major SDLC Models: Focus and Use Case"
          id="cheatsheet-sdlc-models"
          colorClass="default"
          headers={["Model", "Flow Structure", "Ideal Project Use Case"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "Waterfall",
              col2: "Linear, Sequential",
              col3: "Small, simple projects with 100% fixed requirements (e.g., specific hardware firmware).",
            },
            {
              col1: "Spiral",
              col2: "Iterative, Cyclical",
              col3: "Large, complex, mission-critical projects where risk is the primary concern (e.g., defense systems).",
            },
            {
              col1: "Agile",
              col2: "Iterative, Incremental",
              col3: "Projects with high uncertainty, evolving requirements, and fast market feedback cycles.",
            },
            {
              col1: "DevOps",
              col2: "Continuous (CI/CD)",
              col3: "Modern software that requires frequent, reliable deployments and high uptime (e.g., SaaS platforms).",
            },
          ]}
        />

        <HeroTable
          heading="🔄 Waterfall vs. Agile: Key Differences"
          id="cheatsheet-waterfall-agile"
          colorClass="default"
          headers={["Aspect", "Waterfall Model", "Agile Model"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "Philosophy",
              col2: "Sequential and rigid. Single stream flowing downwards.",
              col3: "Iterative and flexible. Series of repeating cycles (sprints).",
            },
            {
              col1: "Requirements",
              col2: "Comprehensive and fixed from the start.",
              col3: "Evolving and flexible. Can be modified throughout the project.",
            },
            {
              col1: "Risk Handling",
              col2: "High risk; major issues discovered late (expensive to fix).",
              col3: "Lower risk; issues identified and addressed early in each iteration.",
            },
            {
              col1: "Product Delivery",
              col2: "Single delivery at the very end of the project.",
              col3: "Incremental delivery of working software in short cycles (e.g., every 2-4 weeks).",
            },
          ]}
        />

        <Callout type="warning" title="🚨 The Greatest Challenge: Agile Theater" compact>
          The biggest failure today is <strong>cultural misapplication</strong>. This occurs when rigid management forces the linear thinking of Waterfall onto the flexible structure of Agile, leading to the failures seen in "Agile Theater" where the process is followed without delivering the intended adaptive value.
        </Callout>

        <PrsnUttar
          heading="Quick Reference: SDLC Fundamentals"
          id="cheatsheet-sdlc-qacontent"
          qaPairs={[
            {
              question: "What is the primary function of the SDLC?",
              answer:
                "The SDLC is a project governance tool that provides structure, predictability, and risk management for building and maintaining software systems.",
            },
            {
              question: "What is the 'great misconception' about the Waterfall Model?",
              answer:
                "The misconception is that its creator, Winston W. Royce, intended the rigid, sequential flow as a good idea. He actually warned it was flawed and high-risk, immediately recommending iteration and feedback loops.",
            },
            {
              question: "What are the four critical benefits of the SDLC?",
              answer:
                "Structure and Predictability; Stakeholder Alignment; Risk Management; and Efficiency and Quality (enforcing quality gates).",
            },
            {
              question: "How does DevOps create the 'Continuous SDLC'?",
              answer:
                "By automating the delivery pipeline (CI/CD), it connects development and operations, embedding quality early ('shift left') and transforming the cycle into an infinite loop of continuous improvement.",
            },
            {
              question: "What are the main roles emphasized in modern Agile/DevOps teams?",
              answer:
                "Product Owner (owns vision/backlog), Scrum Master (coaches process/removes blockers), and a cross-functional Development Team (designs/codes/ensures quality).",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(SDLCCheatsheet);