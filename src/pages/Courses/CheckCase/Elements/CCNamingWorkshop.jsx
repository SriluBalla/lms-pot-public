import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import HeroTable from "@/components/Course/HeroTable";
import HeroColumn from "@/components/Course/Columns";
import { memo } from "react";

function CCNamingWorkshop() {
    return (
        <>
            <CourseContent
                colorClass="head-color"
                heading="Workshop: The Naming Architecture"
                headingLevel="h1"
                id="naming-workshop-intro"
            >

            </CourseContent>

            <CourseContent
                heading="The Naming Pattern"
                id="naming-pattern-definition"
            >
                <p>
                    In this workshop, we move from <strong>Sentential Instructions</strong> (sentences)
                    to <strong>Hierarchical Addresses</strong>. A Check Case name must be machine-readable,
                    sortable, and environment-agnostic.
                </p>
                <Callout type="tip" title="The POT Formula" compact>
                    <code>Product : Component / Feature : Scenario : Verification</code>
                </Callout>

                <p>
                    A well-structured name establishes the <strong>Where</strong> and the <strong>What</strong>
                    before the executor even opens the file.
                </p>
            </CourseContent>

            {/* Comparison Column */}
            <HeroColumn
                heading="Workshop: Refactoring Legacy Names"
                id="naming-refactor"
                notes="A Check Case name is not a sentence; it is a coordinate on the functional map."
                columns={[
                    {
                        title: "🚫 Sentential (Avoid)",
                        colorClass: "red-c",
                        content: (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li style={{ marginBottom: '1rem' }}>
                                    <em>"Check if the login works for valid users."</em>
                                </li>
                                <li style={{ marginBottom: '1rem' }}>
                                    <em>"Verify that the quantity button adds items on Android."</em>
                                </li>
                                <li style={{ marginBottom: '1rem' }}>
                                    <em>"Test #405 login bug fix."</em>
                                </li>
                                <li>
                                    <em>"Check if error appears when password is wrong."</em>
                                </li>
                            </ul>
                        ),
                    },
                    {
                        title: "✅ Hierarchical (Standard)",
                        colorClass: "green-c",
                        content: (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li style={{ marginBottom: '1rem' }}>
                                    <strong>App: Auth / Login : Valid User : redirects to Dashboard</strong>
                                </li>
                                <li style={{ marginBottom: '1rem' }}>
                                    <strong>Retail: Cart / Quantity : Increase : persists total to DB</strong>
                                </li>
                                <li style={{ marginBottom: '1rem' }}>
                                    <strong>LMS: Auth / Login : MFA : accepts 6-digit token</strong>
                                </li>
                                <li>
                                    <strong>Portal: Profile / Password : Invalid : displays "Incorrect Password"</strong>
                                </li>
                            </ul>
                        ),
                    },
                ]}
            />

            <HeroTable
                heading="The 'Naming Sins' Checklist"
                id="naming-sins-table"
                colorClass="drawback"
                headers={["The Sin", "Why it Fails", "The POT Correction"]}
                accessors={["sin", "fail", "correction"]}
                rows={[
                    {
                        sin: <strong>Instructional Tone</strong>,
                        fail: "Words like 'Check' or 'Verify' are redundant.",
                        correction: "Start with the Product/Module."
                    },
                    {
                        sin: <strong>Environmental Bloat</strong>,
                        fail: "Including 'Android' or 'Chrome' makes it brittle.",
                        correction: "Focus on functional logic; keep it agnostic."
                    },
                    {
                        sin: <strong>Ticket Dependency</strong>,
                        fail: "Referencing Bug #405. Tickets are temporary.",
                        correction: "Document the permanent Product Truth."
                    },
                    {
                        sin: <strong>Flat Sentences</strong>,
                        fail: "Sentences aren't machine-sortable.",
                        correction: "Use Colons (:) and Slashes (/) for hierarchy."
                    }
                ]}
            />

            <CourseContent heading="Practice: Identify the Address" id="naming-practice">
                <Callout type="info" title="The POT Gem" compact>
                    Exclude all non-functional variables. Keep the name strictly focused on the
                    <strong> Functionality</strong> so it remains an immortal record.
                </Callout>

                <p>
                    When you name a Check Case, you aren't just labeling a file; you are assigning
                    a <strong>Coordinate on the Map</strong>.
                </p>
            </CourseContent>
        </>
    );
}

export default memo(CCNamingWorkshop);