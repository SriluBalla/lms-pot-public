import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import Callout from "@hero/Callout";
import { memo } from "react";

function ManufacturingLegacy() {
    return (
        <>
            <CourseContent
                colorClass="head-none"
                heading="The Manufacturing Legacy: Where Test Cases Began"
                id="manufacturing-legacy-heading"
            ></CourseContent>

            <CourseContent
                imageSrc={`images/lms/checkcase/tcvscc/QualityControl.png`}
                imageAlt="Manufacturing Quality Control Line"
                imagePosition="right"
                id="manufacturing-legacy"
            >
                <p>
                    Quality Assurance (QA) as we know it didn't start with code; it began
                    on factory floors and in pharmaceutical labs. Traditional
                    Quality Control (QC) was perfected in industries like automotive and
                    aerospace, where reliability is not just a goal—it is a matter of safety.
                </p>

                <p>
                    Software testing initially tried to mirror this manufacturing sequence,
                    leading to the birth of the "Test Case" as a derivative of the factory
                    inspection checklist.
                </p>

                <Callout type="info" title="The Manufacturing Blueprint" compact>
                    In manufacturing, the production process only begins after research
                    and development (R&D) has finalized and locked a stable design.
                </Callout>
            </CourseContent>



            <HeroColumn
                heading="The Waterfall Era & The Traceability Matrix"
                colorClass="course-color"
                notes="The legacy of Waterfall testing was built on the assumption that software could be 'mass-produced' like physical goods."
                columns={[
                    {
                        title: "The Manufacturing Sequence",
                        colorClass: "blue-c",
                        content: (
                            <>
                                <ul>
                                    <li><strong>R&D First:</strong> Large-scale production starts only after a design is finalized and locked.</li>
                                    <li><strong>Standardized Checklists:</strong> Once approved, QC checklists verify every unit against identical criteria.</li>
                                    <li><strong>Goal of Consistency:</strong> Ensuring the hundredth item off the line is exactly like the first.</li>
                                </ul>
                            </>
                        ),
                    },
                    {
                        title: "The Software Adaptation",
                        colorClass: "red-c",
                        content: (
                            <>
                                <ul>
                                    <li><strong>Fixed Requirements:</strong> Test cases were written to verify that a static requirement was satisfied.</li>
                                    <li><strong>Traceability Matrix:</strong> A rigid map used to prove every single requirement had a corresponding test.</li>
                                    <li><strong>Validation Focus:</strong> The primary goal was to 'Pass/Fail' a requirement rather than understand the product.</li>
                                </ul>
                            </>
                        ),
                    },
                ]}
            />

            <CourseContent
                heading="Why Manufacturing Processes Fall Short for Software"
                id="mismatch"
            >
                <p>
                    Traditional manufacturing assumes <strong>stability</strong>—unchanging
                    blueprints and predictable failure modes. Software development,
                    however, is unique with every feature, integration, and schema change.
                </p>

                <Callout type="warning" title="The Core Disconnect" compact>
                    Software is developed one time only, often without extensive R&D or
                    prototyping compared to a physical product. Repeating
                    manufacturing steps in the Software Development Life Cycle (SDLC)
                    will not lead to improved outcomes.
                </Callout>

                <p>
                    While a factory produces identical units in batches, software features
                    are often <strong>one-of-a-kind builds</strong>. Each release
                    is effectively its own "batch of one," making the old checklist
                    approach insufficient for capturing modern complexities.
                </p>

                <Callout type="danger" title="The Impact of 'Assumed' Testing" compact>
                    Writing test cases while developers are still coding—based on vague
                    requirements—leads to incomplete testing and gaps in the final
                    product.
                </Callout>
            </CourseContent>


            <HeroTable
                colorClass="course-color"
                heading="Comparison: Stability vs. Agility"
                id="stability-vs-agility"
                headers={["Dimension", "Manufacturing (Legacy)", "Software (SDLC)"]}
                accessors={["dimension", "legacy", "sdlc"]}
                rows={[
                    {
                        dimension: "Product Nature",
                        legacy: "Mass-produced identical units.",
                        sdlc: "Unique features and one-off integrations.",
                    },
                    {
                        dimension: "Change Handling",
                        legacy: "Design is locked before production starts.",
                        sdlc: "Requirements and features evolve mid-cycle.",
                    },
                    {
                        dimension: "Testing Goal",
                        legacy: "Ensure consistency across the batch.",
                        sdlc: "Explore inconsistencies and uncover dependencies.",
                    },
                    {
                        dimension: "Documentation",
                        legacy: "Static checklists.",
                        sdlc: "Living Check Cases that evolve with the product.",
                    },
                ]}
            />


        </>
    );
}

export default memo(ManufacturingLegacy);