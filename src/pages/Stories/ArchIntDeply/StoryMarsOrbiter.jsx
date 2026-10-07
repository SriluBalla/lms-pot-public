import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryMarsOrbiter() {
  return (
    <article className="story-module" id="story-mars-orbiter">
      <Heading
        heading="NASA: Mars Climate Orbiter: Imperial-Metric Unit Mismatch at Trajectory Boundary"
        headingLevel="h2"
        id="mars-orbiter-heading"
      />

      <CourseContent
        imageSrc="images/story/MarsOrbiter.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Mars Climate Orbiter trajectory burning in the Martian atmosphere"
      >
        <p>
          In September 1999, the Mars Climate Orbiter arrived at Mars after a 286-day voyage through deep space. 
          Its mission was to settle into an orbit roughly 140 to 150 kilometers above the Martian surface to study 
          atmospheric water vapor and climate patterns.
        </p>
        <p>
          Both software modules involved were thoroughly tested. The contractor in Colorado, Lockheed Martin, built the 
          ground-based thruster modeling software. Their unit tests confirmed the math matched the specification: 
          take thruster firing impulses and report performance. The navigation team at NASA Jet Propulsion Laboratory (JPL) 
          in California took those impulse files and fed them directly into their trajectory calculation engine. 
          Their integration scripts verified file intake, parsing routines, and calculations. Every check turned green.
        </p>
        <p>
          As the spacecraft reached orbit insertion, it dipped behind Mars as planned. It was never heard from again.
        </p>
        <p>
          The ground station software calculated thruster impulse in Imperial units (pound-force seconds). NASA’s navigation 
          system expected the values in Metric SI units (newton-seconds). One pound-force is approximately 4.45 newtons. 
          Over nine months of flight, small trajectory correction maneuvers were undercalculated by a factor of 4.45. 
          The spacecraft dipped to an altitude of just 57 kilometers—skimming deep into the dense Martian atmosphere, where 
          friction tore it apart and incinerated it.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Lack of strict contract type enforcement between subsystems; the ground-station 
          software transmitted raw floats representing pound-force seconds while the downstream orbital engine consumed 
          them as newton-seconds.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Verifying data serialization only within isolated team boundaries 
          instead of validating physical trajectories against ground-truth telemetry during assembled dry runs.
        </p>
      </Callout>

      <Columns
        heading="The Forensic Divergence"
        headingLevel="h3"
        columns={[
          {
            title: "QA Checking",
            colorClass: "red-c",
            itemsAs: "ul",
            items: [
              <><strong>Contract Silo:</strong> Lockheed verified their software against their own subsystem spec; JPL checked theirs against internal requirements.</>,
              <><strong>Payload Blindness:</strong> Checks confirmed numeric floats parsed cleanly without asserting dimension or physical unit contracts.</>,
              <><strong>Paper Conformance:</strong> If the file schema matched <code>&lt;thrust_value: float&gt;</code>, the test run marked a pass.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> System validation occurs when the assembled flight navigation pipeline consumes real flight data feeds.</>,
              <><strong>Contract Seam Audit:</strong> Validates unit serialization (newton vs pound-force) across module boundaries, refusing raw un-typed numbers.</>,
              <><strong>The Release Demo:</strong> Traces simulated thruster firing through downstream telemetry, flagging the 4.45x trajectory drift instantly.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-mars-orbiter"
        heading=" The Cross-Boundary Unit Trap"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Q: Why did both teams pass their verification tests if the math was completely wrong?",
            answer:
              "A: Each team tested inside their own silo. Lockheed checked that input X produced output Y in pound-seconds; JPL checked that reading input Y in newton-seconds calculated a mathematical result. Because the data contract was an untyped number rather than a strict typed measurement, both systems passed their local checks while destroying the assembled mission.",
          },
          {
            question: "Q: How would a POT prevent this at the Settled Threshold?",
            answer:
              "A: A POT does not accept paper agreements or unverified assumptions between two teams. When the integrated modules are assembled, the POT inspects the living seam: sending a known thruster firing through the ground system, tracing the API/file payload, and auditing how the downstream engine computes the physical coordinate delta.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryMarsOrbiter);