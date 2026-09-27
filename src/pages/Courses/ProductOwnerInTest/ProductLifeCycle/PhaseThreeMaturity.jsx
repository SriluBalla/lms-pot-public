import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import HeroTable from "@/components/Course/HeroTable";
import HeroColumn from "@/components/Course/Columns";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function PhaseThreeMaturity() {
    return (
        <>
            <CourseContent
                colorClass="head-none"
                heading="Phase 3: Maturity (The Peak)"
                headingLevel="h1"
                id="phase-3-maturity-heading"
            >
            </CourseContent>
            
            <CourseContent
                imageSrc={`images/lms/checkcase/productlife/Phase3.png`}
                imageAlt="Product Maturity Phase"
                id="phase-3-maturity"
            >
                <p>
                    In the Maturity phase, the product has achieved a stable market position with a 
                    consistent user base. The focus transitions from rapid feature addition to 
                    <strong> operational excellence</strong> and <strong>long-term reliability</strong>. 
                    In this stage, the POT acts as the <strong>"Guardian of Experience"</strong> and 
                    the <strong>"Efficiency Expert."</strong>
                </p>

                <p>
                    Acquiring knowledge in Maturity requires looking beyond "what was intended" and 
                    focusing on <strong>what is actually happening</strong> in the live environment. 
                    The POT consumes telemetric data and performance metrics to identify hidden 
                    fragilities in the legacy core.
                </p>

                <Callout type="info" title="The POT Mission" compact>
                    The objective is to ensure "Peak Performance and Resilience," protecting the 
                    established brand by preventing regression in complex, high-traffic system areas.
                </Callout>

                <h3>Production Telemetry (Datadog, New Relic, Sentry)</h3>
                <p>
                    Real-time monitoring tools become the primary source of truth. The POT audits 
                    error rates, latency spikes, and "silent failures" that may not be caught by 
                    traditional test environments. These inputs allow for the creation of 
                    "Production-informed" test cases that mirror actual user struggles.
                </p>

                <h3>Usage Analytics (Amplitude, Mixpanel, Google Analytics)</h3>
                <p>
                    Data regarding user behavior reveals the "Critical Path." The POT analyzes 
                    which features are most frequently utilized and which are ignored. This 
                    input is essential for prioritizing testing efforts—ensuring that the 90% 
                    of users on the "Main Street" of the app have a flawless experience.
                </p>

                <h3>Service Level Agreements (SLAs) & Objectives (SLOs)</h3>
                <p>
                    These documents define the legal and business promises regarding uptime and 
                    performance. The POT consumes these to set benchmarks for non-functional 
                    testing, ensuring the system consistently meets the promised 99.9% availability 
                    under peak load conditions.
                </p>

                <h3>Security Audit & Compliance Reports</h3>
                <p>
                    In Maturity, products are subject to rigorous audits (GDPR, SOC2, etc.). The 
                    POT reviews these reports to identify vulnerabilities that require regression 
                    monitoring. This input ensures that security patches do not disrupt 
                    existing functional logic.
                </p>

                <h3>Customer Support & Incident Post-Mortems</h3>
                <p>
                    The history of what went wrong provides a map for future prevention. By 
                    studying "Post-mortems" and support ticket trends, the POT identifies 
                    "brittle" modules within the system that require deeper architectural 
                    investigation or refactored automation.
                </p>

                <Callout type="info" title="Information" compact>
                    During Maturity, the POT moves from "Testing for Presence" (does the feature exist?) 
                    to "Testing for Performance" (does the feature scale?). The inputs are empirical, 
                    derived from real-world usage rather than requirements documents.
                </Callout>

            </CourseContent>

            

            <HeroColumn
                heading="Operational Focus in the Maturity Phase"
                colorClass="course-color"
                notes={<>The POT shifts focus to non-functional requirements and ecosystem resilience.
                    <Callout type="tip" title="Output Summary" compact>
                        In this phase, the primary outputs are <strong>Synthetic Monitoring Probes</strong>, 
                        <strong>Performance Benchmarks</strong>, and <strong>Automated Compliance Checks</strong>.
                    </Callout></>}
                columns={[
                    {
                        title: "Reliability & Resilience",
                        colorClass: "blue-c",
                        content: (
                            <>
                                <ul>
                                    <li>
                                        <strong>Incident Analysis:</strong> Reviewing production 
                                        failures to strengthen the "Safety Net" against 
                                        recurring edge cases.
                                    </li>
                                    <li>
                                        <strong>Efficiency Optimization:</strong> Streamlining 
                                        the automation suite (e.g., parallelization) to 
                                        provide faster feedback as the codebase grows.
                                    </li>
                                </ul>
                            </>
                        ),
                    },
                    {
                        title: "User Experience Preservation",
                        colorClass: "green-c",
                        content: (
                            <>
                                <ul>
                                    <li>
                                        <strong>Usage-Based Testing:</strong> Aligning test 
                                        priorities with actual high-traffic user paths 
                                        identified in analytics.
                                    </li>
                                    <li>
                                        <strong>Accessibility (a11y) & Security:</strong> Ensuring 
                                        the product remains inclusive and compliant through 
                                        standardized regression audits.
                                    </li>
                                </ul>
                            </>
                        ),
                    },
                ]}
            />

            <HeroTable
                colorClass="course-color"
                heading="Input Audit: Monitoring System Maturity"
                id="maturity-artifact-table"
                headers={["Artifact", "Relevance to POT", "Audit Focus"]}
                accessors={["artifact", "relevance", "focus"]}
                rows={[
                    {
                        artifact: "Error Logs / Telemetry",
                        relevance: "Provides real-time failure data.",
                        focus: "Identifying high-frequency 'silent' errors in production.",
                    },
                    {
                        artifact: "User Analytics",
                        relevance: "Defines the 'Critical Path' for users.",
                        focus: "De-prioritizing tests for unused legacy features.",
                    },
                    {
                        artifact: "SLA / SLO Docs",
                        relevance: "Sets legal performance benchmarks.",
                        focus: "Verifying system response times under heavy load.",
                    },
                    {
                        artifact: "Security Audits",
                        relevance: "Highlights systemic vulnerabilities.",
                        focus: "Ensuring compliance logic remains intact after updates.",
                    },
                    {
                        artifact: "Incident Reports",
                        relevance: "Details past system failures.",
                        focus: "Implementing 'Preventative Regressions' based on post-mortems.",
                    },
                ]}
            />

            <PrsnUttar
                heading="Quick Reference: Navigating Maturity Inputs"
                id="maturity-input-acquisition"
                qaPairs={[
                    {
                        question: "Who are the primary strategic partners for a POT during the Maturity phase?",
                        answer:
                            "Site Reliability Engineers (SREs) for infrastructure health, Data Analysts for user behavior insights, and Account Managers for long-term customer pain points.",
                    },
                    {
                        question: "How does the 'Source of Truth' change when entering a product in the Maturity phase?",
                        answer:
                            "It shifts from human intent (PRDs) to digital evidence (Telemetry). The POT relies on logs and analytics to understand what the product *is*, rather than what it was *meant to be*.",
                    },
                    {
                        question: "What is 'Usage-Based Testing' in the context of Maturity?",
                        answer:
                            "It is the practice of auditing analytics to identify where 90% of users spend their time, allowing the POT to focus rigorous testing on those paths while minimizing effort on low-traffic legacy modules.",
                    },
                    {
                        question: "How can a POT use 'Incident Post-Mortems' as an input?",
                        answer:
                            "By analyzing the root cause of past failures, the POT identifies 'brittle' areas of the architecture and ensures that the automation suite is updated to catch those specific failure patterns in the future.",
                    }
                ]}
            />
        </>
    );
}

export default memo(PhaseThreeMaturity);