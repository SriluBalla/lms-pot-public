import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import Callout from "@/components/Course/Callout";
import { memo } from "react";

function DiagnosticMissionControl() {
    return (
        <>
            <CourseContent
                colorClass="head-color"
                heading="Phase IV: Diagnostic Mission Control"
                headingLevel="h1"
                id="phase-4-mission-control-heading"
            >
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/checkcase/intro/DiagnosticMap.png`}
                imageAlt="High-Resolution Diagnostic Map showing coordinates and dark spots"
                id="the-diagnostic-map"
            >
                <p>
                    In the POT methodology, the final output is not a report or a pass/fail percentage;
                    it is the <strong>Architecture of Visibility</strong>. This phase defines the
                    ultimate service a POT provides: <strong>Mission Control</strong>.
                </p>
                <p>
                    When the life cycle is followed and the pillars are upheld, the result is a
                    <strong> High-Resolution Diagnostic Map</strong>. This map transforms a failure
                    from a "mystery to investigate" into a <strong>coordinate for action</strong>.
                </p>

            </CourseContent>

            <CourseContent
                heading="The Coordinate System"
                id="coordinate-system"
            >
                <p>
                    Because every Check Case is Autonomous and Binary, a failure point acts as a sensor
                    on a grid. We do not "guess" why a test failed; we pinpoint the coordinate.
                </p>

                <HeroColumn
                    id="diagnostic-comparison"
                    columns={[
                        {
                            content: (
                                <div style={{ borderLeft: '3px solid #ccc', paddingLeft: '1rem' }}>
                                    <strong>Traditional QA:</strong>
                                    <p><em>"The login test failed. I need an hour to check if it's the database, the server, or the code."</em></p>
                                </div>
                            )
                        },
                        {
                            content: (
                                <div style={{ borderLeft: '3px solid #4A90E2', paddingLeft: '1rem' }}>
                                    <strong>The POT Standard:</strong>
                                    <p><em>"Failure at Coordinate X (Auth &gt; Login). Setup Query passed, but UI Element is missing. This is a Build Regression."</em></p>
                                </div>
                            )
                        }
                    ]}
                    margin="1.5rem 0"
                    gap="1.5rem"
                />
            </CourseContent>
            <CourseContent
                heading="Rapid Triage: The 4 Failure Types"
                id="rapid-triage-4-failure-types"
            >

                <p>
                    The Map enables immediate routing, reducing triage time by up to <strong>80%</strong>.
                    Every break is classified into four distinct categories:
                </p>

                <ul className="triage-list">
                    <li><strong>Build Issue:</strong> Systemic failure or missing element. <br /><em>Route to: Developer.</em></li>
                    <li><strong>Data Issue:</strong> Justified Setup query failed to find/create data. <br /><em>Route to: Data Engineer.</em></li>
                    <li><strong>Platform Issue:</strong> Infrastructure (CDN, Server, DB) instability. <br /><em>Route to: DevOps.</em></li>
                    <li><strong>Regression:</strong> A previously matured reality has been broken. <br /><em>Route to: Product Owner.</em></li>
                </ul>
            </CourseContent>

            <CourseContent
                heading="Eliminating 'Dark Spots'"
                id="eliminating-dark-spots"
            >
                <p>
                    A Map that only shows where you are safe is dangerous. The POT methodology
                    prioritizes identifying <strong>Dark Spots</strong>—areas with zero documented coverage.
                </p>

                <Callout type="warning" title="Visibility Over Comfort" compact>
                    The Map hierarchy (Pages &gt; Elements &gt; Flows &gt; Features) visually flags any section
                    of the product tree lacking a Check Case.
                </Callout>

                <p>
                    This shifts the conversation with stakeholders:
                    <br /><em>"85% of our surface area is protected; here is the 15% where we are currently exposed."</em>
                </p>
            </CourseContent>

            <CourseContent
                heading="Optimized Pathing: The Efficiency Engine"
                id="optimized-pathing-efficiency"
            >
                <p>
                    The Map is an <strong>optimized route</strong>, not a random collection of tests.
                </p>
                <ul>
                    <li><strong>The Action:</strong> Execution order mirrors the natural flow of the application to eliminate redundant overlap.</li>
                    <li><strong>The Value:</strong> Entire product surface area is covered in the shortest time. Efficiency is a byproduct of architecture.</li>
                </ul>

                <Callout type="info" title="The POT Promise" compact>
                    "From 'Is it broken?' to 'We know why, and where.'"
                </Callout>

                <blockquote>
                    The Map is the living evidence of the product's actual state—the only place
                    where software behavior is codified with 100% accuracy.
                </blockquote>
            </CourseContent>
        </>
    );
}

export default memo(DiagnosticMissionControl);