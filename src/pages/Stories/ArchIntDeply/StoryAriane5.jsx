import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryAriane5() {
  return (
    <article className="story-module" id="story-ariane-5">
      <Heading
        heading="Arianespace: Flight 501: Integer Overflow in Reused Guidance Module"
        headingLevel="h2"
        id="ariane-5-heading"
      />

      <CourseContent
        imageSrc="images/story/Ariane5.png"
        imagePosition="right"
        colorClass="purole-r"
        imageAlt="Ariane 5 rocket veering off trajectory 37 seconds after launch"
      >
        <p>
          On June 4, 1996, the European Space Agency launched the maiden flight of the Ariane 5 rocket. 
          Just 37 seconds after liftoff, the rocket veered abruptly off course, snapped under aerodynamic forces, 
          and triggered its automated self-destruct sequence, destroying a $500 million scientific payload.
        </p>
        <p>
          The culprit was not an unproven, untested piece of cutting-edge hardware. It was a software module 
          copied verbatim from the older Ariane 4 rocket a platform with a spotless record of successful launches. 
          Because the module had performed flawlessly across dozens of previous missions, the engineering team 
          assumed it was safe, exempting it from live flight-profile simulations.
        </p>
        <p>
          The reused software was the Inertial Reference System (SRI). A software routine converting 64-bit 
          floating-point horizontal velocity values into a 16-bit signed integer ran into an arithmetic overflow. 
          Ariane 5 was a vastly more powerful rocket than Ariane 4, possessing a horizontal velocity curve five times 
          steeper.
        </p>
        <p>
          When the velocity surpassed 32,767, the processor threw an unhandled hardware exception. The primary computer 
          shut down, followed immediately by the backup computer running the identical software. The flight computers 
          interpreted the diagnostic crash dump data as real steering telemetry, commanded full engine nozzle deflection, 
          and flipped the rocket sideways into atmospheric oblivion.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> An unhandled arithmetic overflow during the conversion of a 64-bit float to a 
          16-bit signed integer inside reused legacy software running under higher physical velocity profiles.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Assuming past production stability guarantees present runtime safety, 
          skipping end-to-end flight profile simulation on assembled legacy code.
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
              <><strong>The Legacy Fallacy:</strong> Accepted the module as certified and battle-tested because it had passed on Ariane 4.</>,
              <><strong>Synthetic Range Caps:</strong> Checks used test fixtures modeled around older rocket velocity thresholds.</>,
              <><strong>Defensive Omission:</strong> The conversion function was deliberately left unprotected by try/catch routines to optimize CPU cycles.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Evaluates components inside the actual operating context of the new platform, not past reputations.</>,
              <><strong>Boundary Stress Audit:</strong> Pushes flight parameters past maximum physical operational envelopes (5x acceleration and velocity).</>,
              <><strong>The Release Demo:</strong> Replays realistic Ariane 5 flight trajectories through the integrated avionics stack, exposing the 16-bit clamp.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-ariane-5"
        heading=" The Reusability Illusion"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Q: Why was the calculation even running 37 seconds after launch if it was meant for ground alignment?",
            answer:
              "A: The alignment routine was designed to run for roughly 40 seconds after liftoff solely to save setup time in case of a brief launch pad countdown hold. Ariane 5 did not need this routine during flight, but developers left it active because it was 'already working' on Ariane 4.",
          },
          {
            question: "Q: What is the primary POT takeaway regarding reusable code and microservices?",
            answer:
              "A: Code is only proven within the exact operational parameters where it succeeded. When moving an existing module, library, or API to a new system with higher scale, higher throughput, or different latency profiles, the POT treats it as unproven and re-tests boundaries under assembled production stress.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryAriane5);