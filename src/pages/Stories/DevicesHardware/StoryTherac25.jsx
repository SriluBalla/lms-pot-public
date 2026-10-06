import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryTherac25() {
  return (
    <article className="story-module" id="story-therac-25">
      <Heading
        heading="AECL: Therac-25 Linear Accelerator: Overdose"
        headingLevel="h2"
        id="therac25-heading"
      />

      <CourseContent
        imageSrc="images/story/Therac25.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Therac-25 medical radiation machine console and treatment turntable"
      >
        <p>
          Between 1985 and 1987, the Therac-25 radiation therapy machine administered massive, 
          fatal radiation overdoses to six cancer patients. The software running the machine was considered 
          flawless and battle-tested—it had been lifted directly from the older Therac-20 model, where it 
          had run for years without a single accident.
        </p>
        <p>
          The requirement on paper was routine: allow clinical technicians to select a treatment mode 
          (low-dose Electron or high-energy X-ray), enter the prescription on a VT100 terminal, and press 
          the trigger. In development labs, engineers tested every sequence step-by-step. They typed slowly, 
          confirmed each screen, and every single test script passed.
        </p>
        <p>
          The fatal flaw appeared only when software collided with human muscle memory. Clinic operators treated 
          dozens of patients a day. They memorized keystrokes like a song on a piano, entering the entire prescription 
          in under eight seconds. If an operator accidentally pressed 'X' for X-ray mode, realized their mistake, 
          hit the up-arrow key, switched to 'E' for Electron mode, and hit Enter, a microsecond race condition was 
          triggered.
        </p>
        <p>
          The software set the beam generator to full-blast 25 MeV—a massive dose meant only for X-ray mode, where a 
          heavy tungsten target slides into place to convert and scatter the radiation. But because the operator typed 
          so fast, the software armed the beam before the physical turntable motor finished rotating the electron shield 
          into place. The machine fired an unfiltered, raw 25 MeV beam directly into patients, delivering doses over 
          100 times the lethal threshold.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> An unhandled race condition between fast keyboard data entry and mechanical 
          turntable motor rotation armed full-power radiation with zero physical hardware interlocks.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Testing only at artificial, robotic speeds while removing the physical 
          electromechanical safety switches that previously protected the older Therac-20 model.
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
              <><strong>Scripted Pacing:</strong> Testers walked down checklists slowly, giving the physical turntable plenty of time to rotate.</>,
              <><strong>The Reusability Trap:</strong> Assumed code was safe because it worked on the older machine, ignoring that physical switches had masked the software bug.</>,
              <><strong>Isolated Terminal Checks:</strong> Verified that the console screen accepted text without measuring mechanical motor transit delays.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Explores the product only when software logic, terminal keyboards, and mechanical motors run together as a living unit.</>,
              <><strong>Human Stress Exploration:</strong> Simulates rapid muscle memory, key mashing, buffer bursts, and split-second edits during real-time hardware moves.</>,
              <><strong>The Release Demo:</strong> Demonstrates real treatment sequences at production operator speeds with live telemetry logging physical turntable states.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-therac-25"
        heading="The Speed Trap"
        colorClass="prsn"
        qaPairs={[
          {
            question: "If the code was identical to the Therac-20, why didn't the older machine hurt anyone?",
            answer:
              "Because the older Therac-20 had physical microswitches in the hardware. If the turntable was not physically locked into the exact right position, electricity could not physically reach the radiation beam—no matter what the software told it to do. On the Therac-25, management removed those physical safety switches to save money, assuming software logic alone was enough. The software bug was actually always there; the physical switches had just been silently saving lives.",
          },
          {
            question: "Why didn't engineers catch this race condition during manual testing or automated checks?",
            answer:
              "Automated scripts and test checklists run with artificial, predictable pacing. Engineers type one field at a time, check their notes, and press Enter. Real clinical operators have muscle memory. They type at lightning speed and correct typos in milliseconds. A test script checks the happy path; it never simulates a human being rushing to treat their twentieth patient of the day.",
          },
          {
            question: "What is the core lesson here for modern web and mobile testing?",
            answer:
              "Never assume that frontends and backends move at the same speed. A user double-clicking a button, hitting back-and-forward arrows quickly, or rapidly editing form inputs can trigger the exact same race conditions across APIs and databases. Testing isn't about stepping through a script like a robot; it is about probing how the system holds up under real, messy human behavior.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryTherac25);