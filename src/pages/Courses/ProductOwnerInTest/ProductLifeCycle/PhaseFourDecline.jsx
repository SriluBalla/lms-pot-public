import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import HeroTable from "@/components/Course/HeroTable";
import HeroColumn from "@/components/Course/Columns";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function PhaseFourDecline() {
    return (
        <>
            <CourseContent
                colorClass="head-none"
                heading="Phase 4: The Sunset (Decline)"
                headingLevel="h1"
                id="phase-4-decline-heading"
            >
            </CourseContent>
            
            <CourseContent
                imageSrc={`images/lms/checkcase/productlife/Phase4.png`}
                imageAlt="Product Decline Phase"
                id="phase-4-decline"
            >
                <p>
                    In the Decline phase, the product is being phased out, often in favor of a 
                    newer solution. The priority is <strong>cost reduction</strong> and 
                    <strong>safe offboarding</strong>. In this final stage, the POT acts as the 
                    <strong>"Knowledge Librarian"</strong> and the <strong>"Risk Conservator."</strong>
                </p>

                <p>
                    Inputs in this phase are centered around <strong>legacy stability</strong> and 
                    <strong>migration pathways</strong>. The POT must identify what is "critical to keep 
                    alive" versus what can be safely deprecated, ensuring that the sunset process 
                    does not result in data loss or security vulnerabilities.
                </p>

                <Callout type="warning" title="The Knowledge Gap" compact>
                    The primary challenge in the Decline phase is "Knowledge Erosion." As original 
                    team members move to newer projects, the POT must rely on archival artifacts 
                    and "Tribal Knowledge" to understand system quirks.
                </Callout>

                <h3>Migration Strategy & Data Mapping</h3>
                <p>
                    The Migration Plan is the most critical input at this stage. The POT audits 
                    how data (such as UIDs and user history) will be exported or transferred. 
                    Understanding these "exit paths" allows for testing that focuses on data 
                    integrity and portability rather than new feature functionality.
                </p>

                <h3>Legacy Bug Backlog (The "Known Issues" List)</h3>
                <p>
                    Rather than discovering new bugs, the POT reviews the accumulated backlog of 
                    deferred issues. This input provides a boundary for what the system "is" in its 
                    final state, preventing the team from wasting resources on non-critical fixes 
                    that do not impact the sunset or migration.
                </p>

                <h3>Integration & Dependency Maps</h3>
                <p>
                    A product in decline often serves as a dependency for other systems. The POT 
                    must audit the "Integration Map" to identify which external services still 
                    rely on this product's APIs. This ensures that turning off a module won't 
                    cause a cascading failure in the broader ecosystem.
                </p>

                <h3>Compliance & Retention Requirements</h3>
                <p>
                    Legal and regulatory documents specify how long data must be retained after a 
                    product is retired. The POT consumes these requirements to ensure the product 
                    remains compliant with laws like GDPR or HIPAA throughout the entire 
                    decommissioning process.
                </p>

                <Callout type="info" title="Information" compact>
                    In the Decline phase, the POT moves from "Peak Performance" to "Minimum Viable 
                    Quality." The goal is to maintain the product at the lowest possible cost 
                    while ensuring 100% security and compliance until the final shutdown.
                </Callout>

            </CourseContent>

            

            <HeroColumn
                heading="Operational Focus in the Decline Phase"
                colorClass="course-color"
                notes={<>The POT manages the graceful exit of the product from the ecosystem.
                    <Callout type="tip" title="Output Summary" compact>
                        In this phase, the primary outputs are <strong>Migration Validation Reports</strong>, 
                        <strong>Legacy Knowledge Bases</strong>, and <strong>Decommissioning Checklists</strong>.
                    </Callout></>}
                columns={[
                    {
                        title: "Preservation & Continuity",
                        colorClass: "blue-c",
                        content: (
                            <>
                                <ul>
                                    <li>
                                        <strong>Knowledge Capture:</strong> Extracting logic 
                                        and "quirks" from Subject Matter Experts (SMEs) 
                                        to document how the system behaves for the 
                                        skeleton maintenance crew.
                                    </li>
                                    <li>
                                        <strong>Passive Monitoring:</strong> Transitioning 
                                        from active testing to automated alerts that only 
                                        trigger if the core "Golden Path" heartbeat fails.
                                    </li>
                                </ul>
                            </>
                        ),
                    },
                    {
                        title: "Safe Transitioning",
                        colorClass: "green-c",
                        content: (
                            <>
                                <ul>
                                    <li>
                                        <strong>Exit Logic Validation:</strong> Ensuring 
                                        that account deletion, data export, and 
                                        offboarding flows work perfectly for the 
                                        remaining user base.
                                    </li>
                                    <li>
                                        <strong>Risk Triage:</strong> Recommending "Won't Fix" 
                                        for bugs that do not interfere with the 
                                        migration or safety of the legacy data.
                                    </li>
                                </ul>
                            </>
                        ),
                    },
                ]}
            />

            <HeroTable
                colorClass="course-color"
                heading="Input Audit: Managing the Product Sunset"
                id="decline-artifact-table"
                headers={["Artifact", "Relevance to POT", "Audit Focus"]}
                accessors={["artifact", "relevance", "focus"]}
                rows={[
                    {
                        artifact: "Migration Strategy",
                        relevance: "Defines how users leave the system.",
                        focus: "Verifying data integrity during the transfer process.",
                    },
                    {
                        artifact: "Dependency Map",
                        relevance: "Shows who else relies on this product.",
                        focus: "Identifying 'hidden' integrations that may break upon shutdown.",
                    },
                    {
                        artifact: "Retention Policy",
                        relevance: "Sets legal data-storage limits.",
                        focus: "Ensuring the system complies with data-deletion laws.",
                    },
                    {
                        artifact: "Legacy Bug List",
                        relevance: "Defines the 'Accepted State' of the product.",
                        focus: "Preventing rework on non-essential historical issues.",
                    },
                    {
                        artifact: "SME Interviews",
                        relevance: "Captures undocumented 'Tribal Knowledge'.",
                        focus: "Documenting complex legacy logic before the 'Old Guard' leaves.",
                    },
                ]}
            />

            <PrsnUttar
                heading="Quick Reference: Navigating Decline Inputs"
                id="decline-input-acquisition"
                qaPairs={[
                    {
                        question: "Who are the primary strategic partners for a POT during the Decline phase?",
                        answer:
                            "The Migration Team (building the replacement), Legal & Compliance (for retention rules), and the 'Old Guard' Developers/SMEs who hold the historical context.",
                    },
                    {
                        question: "What is the 'Golden Path' in a declining product?",
                        answer:
                            "The path shifts from 'Value Addition' to 'Value Extraction.' The new Golden Paths are typically Data Export, Account Closure, and Legacy Read-Only access.",
                    },
                    {
                        question: "How does the POT contribute to cost reduction in this phase?",
                        answer:
                            "By identifying and deprecating expensive, low-value test suites and refocusing efforts solely on the risks associated with the product's final exit.",
                    },
                    {
                        question: "Why is the 'Migration Plan' considered a testing input?",
                        answer:
                            "It serves as the 'Requirements Document' for the end-of-life stage. The POT uses it to ensure that the data leaving the system is accurate, complete, and formatted correctly for the next destination.",
                    }
                ]}
            />
        </>
    );
}

export default memo(PhaseFourDecline);