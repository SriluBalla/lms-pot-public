import PrintButton from "@components/Button/PrintButton";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";

function PLCheatSheet() {
    return (
        <article
            className="pcs-content"
            id="pot-entry-audit-cheatsheet"
            data-testid="pot-entry-audit-cheatsheet"
            aria-label="Product Life Cycle Cheat Sheet"
        >
            <PrintButton
                target="#pot-entry-audit-cheatsheet"
                label="🖨 Print Product Life Cycle Cheat Sheet"
            />

            <HeroTable
                heading="📑 Product Life Cycle Cheat Sheet"
                id="input-acquisition-table"
                headers={["PLC Phase", "Primary Input Sources", "Key Strategic Partners"]}
                accessors={["phase", "inputs", "partners"]}
                rows={[
                    {
                        phase: "🌱 Introduction",
                        inputs: "Project Charter, Lean Canvas, Figma Mocks, PRDs",
                        partners: "Product Manager (PM), UX Designer",
                    },
                    {
                        phase: "🚀 Growth",
                        inputs: "Jira/Linear Backlog, API Specs (Swagger), Roadmap, CI/CD Logs",
                        partners: "Lead Developer, DevOps Engineer",
                    },
                    {
                        phase: "⛰️ Maturity",
                        inputs: "Sentry/Datadog Logs, Amplitude Analytics, SLAs, Security Audits",
                        partners: "SREs, Data Analysts, Account Managers",
                    },
                    {
                        phase: "🌅 Decline",
                        inputs: "Migration Plans, Legacy Bug Backlog, Retention Policies",
                        partners: "Migration Team, Legal Counsel, Legacy SMEs",
                    },
                ]}
            />

            <HeroTable
                heading="📉 Audit Focus & Goals"
                id="audit-focus-table"
                headers={["Phase", "Audit Focus", "Goal of the Input Review"]}
                accessors={["phase", "focus", "goal"]}
                rows={[
                    {
                        phase: "Introduction",
                        focus: "Logical Ambiguity",
                        goal: "Prevent 'Invisible Scope' and define Success Criteria before coding.",
                    },
                    {
                        phase: "Growth",
                        focus: "Process Bottlenecks",
                        goal: "Stabilize the 'Golden Path' and optimize the delivery feedback loop.",
                    },
                    {
                        phase: "Maturity",
                        focus: "System Resilience",
                        goal: "Identify production 'silent failures' and prioritize high-traffic paths.",
                    },
                    {
                        phase: "Decline",
                        focus: "Data Integrity & Exit",
                        goal: "Ensure secure data offboarding and minimize maintenance liability.",
                    },
                ]}
            />

            <HeroTable
                heading="🚦 Immediate Action Items (First 30 Days)"
                id="action-items-table"
                headers={["Action Item", "Description / Target Output"]}
                accessors={["action", "description"]}
                rows={[
                    {
                        action: "Identify 'Truth Source'",
                        description:
                            "Determine if the current truth lies in the PRD (Intro), Jira (Growth), or Logs (Maturity).",
                    },
                    {
                        action: "Map the 'Golden Path'",
                        description:
                            "Identify the 3–5 critical user flows that represent core business value.",
                    },
                    {
                        action: "Establish 'Definition of Ready'",
                        description:
                            "Ensure requirements have objective Acceptance Criteria before entering development.",
                    },
                    {
                        action: "Locate 'Knowledge Anchors'",
                        description:
                            "Identify the Subject Matter Experts (SMEs) who hold the tribal knowledge of the system.",
                    },
                    {
                        action: "Review 'Invisible Scope'",
                        description:
                            "Audit Slack/Teams or 'Three Amigos' notes for undocumented requirements or pivots.",
                    },
                ]}
            />
            <PrsnUttar
                heading="Quick Reference: POT Entry Strategy"
                id="pot-entry-strategy-qa"
                qaPairs={[
                    {
                        question: "How does one determine which PLC phase a product is currently in?",
                        answer:
                            "By observing the team's primary friction point. If the friction is 'What should we build?', it is Introduction. If it is 'How do we ship faster?', it is Growth. If it is 'How do we stay stable?', it is Maturity. If it is 'How do we move users off this?', it is Decline.",
                    },
                    {
                        question: "What is the most common mistake a POT makes when joining during the Growth phase?",
                        answer:
                            "Trying to enforce heavy documentation or perfect PRDs (Intro-phase artifacts) in a high-velocity environment. In Growth, the POT should instead audit the Jira/Backlog and API specs to provide immediate stability to the delivery pipeline.",
                    },
                    {
                        question: "Why should a POT look at 'Usage Analytics' if they are not a Product Manager?",
                        answer:
                            "Analytics serve as a high-fidelity input for test prioritization. During Maturity, a POT uses usage data to focus 90% of testing efforts on the paths users actually travel, rather than wasting resources on low-traffic edge cases.",
                    },
                    {
                        question: "If a product has no documentation, how can a POT acquire knowledge of the system?",
                        answer:
                            "One must identify the 'Knowledge Anchors' (SMEs) and facilitate 'Three Amigos' sessions. Observing the developer's local environment or reviewing the code's README and API contracts provides the 'Technical Truth' that documentation may lack.",
                    },
                    {
                        question: "What is the importance of auditing the 'Golden Path' immediately upon entry?",
                        answer:
                            "The Golden Path represents the core business value. Regardless of the phase, the POT must first understand what *must* work for the product to be considered successful, allowing them to protect that path while learning the rest of the system.",
                    },
                    {
                        question: "When joining during Decline, why is the Migration Plan more important than the original PRD?",
                        answer:
                            "The original PRD describes what the product *was* meant to do, but the Migration Plan describes the current risks. The POT's inputs must shift to data mapping and integrity to ensure a safe transition without leaving a legacy liability.",
                    }
                ]}
            />
        </article>
    );
}

export default memo(PLCheatSheet);