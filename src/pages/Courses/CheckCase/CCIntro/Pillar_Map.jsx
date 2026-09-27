import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import HeroTable from "@/components/Course/HeroTable";
import Callout from "@/components/Course/Callout";
import { memo } from "react";

function PillarMap() {
    return (
        <>
            <CourseContent
                colorClass="head-color"
                heading="Pillar 3: The Pillar of The Map (The Coverage & Efficiency)"
                headingLevel="h1"
                id="pillar-three-map-heading"
            >

            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/checkcase/intro/Pillar3.png`}
                imageAlt="Pillar 3: The Map"
                id="pillar-3-architecture"
            >
                <p>
                    In the POT methodology, the final output is never a simple report or a spreadsheet;
                    it is a <strong>High-Resolution Diagnostic Map</strong>. If the first two pillars
                    ensure the "What" and the "How," the Pillar of The Map defines the
                    <strong> Architecture of Visibility</strong>.
                </p>
                <p>
                    It is designed to provide the maximum understanding of the product’s health with the
                    minimum amount of waste.
                </p>
                <h3>Optimized Pathing and Efficiency</h3>
                <p>
                    A Check Case suite is not a random collection of tests; it is a strategically ordered sequence.
                    In traditional QA, time is wasted re-verifying the same "Home Page" or "Login" steps for every single script.
                </p>
                <ul>
                    <li><strong>The Action:</strong> The execution order mirrors the natural flow of the application while eliminating <strong>Redundant Overlap</strong>. If "Case A" reaches a specific state, "Case B" begins from that point or branches off strategically.</li>
                    <li><strong>The Efficiency Engine:</strong> We treat the application as a continuous landscape, ordering cases so the "End State" of one naturally leads to the "Start State" of the next.</li>
                    <li><strong>The Goal:</strong> To cover the entire product surface area in the shortest possible time. Efficiency is baked into the map's architecture.</li>
                </ul>

                <h3>Visual Transparency and "Organic" Coverage</h3>
                <p>
                    The Map serves as a living dashboard. It moves the conversation from "Are we done testing?" to "Here is exactly what is protected."
                </p>
                <ul>
                    <li><strong>The Action:</strong> The application is organized into a clear hierarchy: <strong>Pages &gt; Elements &gt; Flows &gt; Functions &gt; Features.</strong></li>
                    <li><strong>The Identification of "Dark Spots":</strong> Because the map is structured logically, it organically reveals gaps—areas of the product with zero documented coverage.</li>
                    <li><strong>The Value:</strong> In traditional models, these are hidden risks. In the POT methodology, "Dark Spots" are identified early so stakeholders can make informed decisions about exposure.</li>
                </ul>
            </CourseContent>

            <CourseContent
                heading="Diagnostic Power: The 'Location' of Failure"
                id="pillar-3-diagnostics"
            >
                <p>
                    In the POT methodology, a failure is more than a "bug"—it is a <strong>data point on a Coordinate System</strong>.
                    Because the Protocol (Pillar 2) is so rigid, the failure point acts as a sensor.
                </p>

                <p>
                    <strong>The Action:</strong> When a Check Case fails, the POT immediately distinguishes the root cause based
                    on the "location" and the status of the <strong>Justified Setup</strong>.
                </p>

                <Callout type="info" title="Rapid Triage" compact>
                    The Map provides the technical proof required to route the issue to the right team immediately:
                    <ul>
                        <li><strong>Build Issue:</strong> Systemic failure across a flow.</li>
                        <li><strong>Platform Issue:</strong> Environment or infrastructure instability.</li>
                        <li><strong>Data Issue:</strong> Justified setup criteria not met in the DB.</li>
                        <li><strong>Regression:</strong> A previously matured reality has been broken.</li>
                    </ul>
                </Callout>
            </CourseContent>

            <HeroTable
                heading="Comparison: Visibility & Diagnostics"
                id="visibility-diagnostics-table"
                headers={["Feature", "Traditional Test Case (TC)", "POT Map (CC)"]}
                accessors={["feature", "traditional", "pot"]}
                rows={[
                    {
                        feature: <strong>Organization</strong>,
                        traditional: "Flat lists or Jira tickets.",
                        pot: "Pages > Elements > Flows > Features"
                    },
                    {
                        feature: <strong>Execution</strong>,
                        traditional: "High Redundancy: Repeating setups.",
                        pot: "Optimized Pathing: Minimal overlap."
                    },
                    {
                        feature: <strong>Analysis</strong>,
                        traditional: "Manual investigation required.",
                        pot: "Instant Diagnostic via Coordinate"
                    }
                ]}
            />

            <CourseContent
                heading="The Standard"
                id="the-pot-standard-map"
            >
                <blockquote>
                    "The Map is the <strong>End-to-End Truth</strong> of the System."
                </blockquote>

                <p>
                    By adhering to the Pillar of The Map, the POT provides an "as-built" visualization of the software.
                    It transforms documentation from a hidden archive into a strategic asset. If the code is the engine,
                    <strong> The Map is the Dashboard.</strong>
                </p>

                <Callout type="danger" title="The POT Axiom" compact>
                    "A Check Case is an autonomous manual; it carries the burden of its own truth.
                    If it lacks even one pillar, it is a Test Case, not a Check Case."
                </Callout>
            </CourseContent>

            <PrsnUttar
                heading="Expert Insights: Pillar 3 (The Map)"
                id="pillar-3-expert-qacontent"
                qaPairs={[
                    {
                        question: <>If every Check Case is "Autonomous," why do we need a Map to connect them?</>,
                        answer: <>Autonomy ensures a case can stand alone, but the Map ensures they aren't working in silos. Think of the Map as <strong>Air Traffic Control</strong>. It organizes them so you can see the total Surface Area of Truth rather than just a pile of disconnected scripts.</>
                    },
                    {
                        question: <>How does "Optimized Pathing" work if cases aren't allowed to depend on each other?</>,
                        answer: <>It's about <strong>Efficiency</strong>, not <strong>Codependency</strong>. We order cases strategically so that one naturally places the executor near the start of the next. We minimize overlap so we aren't wasting time logging in fifty times for fifty cases.</>
                    },
                    {
                        question: <>Why is 'Location' the key to rapid triage?</>,
                        answer: <>In the POT framework, a failure is a coordinate. Because our cases are Binary and Autonomous, a failure at a specific point acts as a sensor. It tells you immediately if the issue is a Build Regression or an Environment Instability without hours of investigation.</>
                    }
                ]}
            />
        </>
    );
}

export default memo(PillarMap);