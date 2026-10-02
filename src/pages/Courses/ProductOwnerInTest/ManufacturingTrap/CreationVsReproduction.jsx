import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function CreationVsReproduction() {
  return (
    <>

      <Heading
        heading="Industrial Reproduction vs. Software Creation"
        headingLevel="h2"
      />
      <CourseContent
        heading="Reproduction vs. Creation: Manufacturing Succeeded & Software Fails"
        id="creation-vs-reproduction"
        imageSrc="images/lms/pot/mTrap/CreationVsReproduction.png"
      >
        <p>
          To understand why manufacturing practices fail in software, we must first recognize why they succeeded in physical factories. In an automobile plant, the exorbitant cost lies in <i>physical reproduction</i>. Years of prototyping and materials science occur before tooling begins. Once mass production starts, the design is frozen.
        </p>
        <p>
          In software engineering, the reproduction cost is zero (a simple file copy or artifact deployment). Every line of code, database migration, and system integration represents <b>pure design and continuous invention</b>.
        </p>
      </CourseContent>

      <Columns
        heading="Contrasting the Paradigms: Physical QC vs. Software Discovery"
        colorClass="lite-blue"
        notes="Manufacturing optimizes for uniform reproduction. Software engineering requires continuous empirical exploration."
        columns={[
          {
            title: "Physical Manufacturing (Reproduction)",
            colorClass: "red-c",
            content: (
              <ul>
                <li><strong>Material Invariance:</strong> Steel and rubber do not rewrite their physical properties based on which road a vehicle travels.</li>
                <li><strong>Deterministic Tolerances:</strong> QC measures part #402 against an unchanging specification down to 0.01 mm. It either matches or gets scrapped.</li>
                <li><strong>Proven &amp; Frozen Designs:</strong> R&amp;D is separated from production; the assembly line never invents new features during stamping.</li>
                <li><strong>Scrap Disposal:</strong> Defective physical parts are discarded without requiring re-architecture of the factory tooling.</li>
              </ul>
            ),
          },
          {
            title: "Software Engineering (Invention)",
            colorClass: "green-c",
            content: (
              <ul>
                <li><strong>Dynamic Execution:</strong> Software behaves uniquely across operating systems, browser engines, network conditions, and data states.</li>
                <li><strong>The Reusability Myth:</strong> Reusing a shared UI widget or auth library produces different runtime states and database mutations in every unique service.</li>
                <li><strong>Requirements as Hypotheses:</strong> Features are assumptions about human behavior and load that cannot be verified until executed against real data.</li>
                <li><strong>Late Discovery is Fatal:</strong> Uncovering architectural flaws at code freeze forces teams to either delay launch or ship brittle workarounds.</li>
              </ul>
            ),
          },
        ]}
      />

      <PrsnUttar
        heading="Probing Creation vs. Reproduction"
        id="prsn-creation-reproduction"
        qaPairs={[
          {
            question: "We reuse code modules and libraries all the time. Doesn't that make software like assembling standard parts?",
            answer:
              "A physical bolt in an engine does not mutate its threads based on what transmission it touches. In software, importing an authentication library or React button into a new module interacts with different session contexts, API payloads, state stores, and database schemas. The component code might be reused, but the runtime behavior is unique every single time.",
          },
          {
            question: "Why can't broken software be discarded like defective factory parts?",
            answer:
              "In a factory, if a part is bent, you toss it into the scrap bin; the machine stamping the next part remains intact. In software, if a defect emerges at the end of the line, the defect is in the blueprint itself (the logic and architecture). Discarding code means halting production, ripping out database migrations, and redesigning system contracts.",
          },
        ]}
      />
    </>
  );
}

export default memo(CreationVsReproduction);