import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function ManufacturingHangover() {
  return (
    <>
      <Heading
        heading="QA Imitates QC"
        headingLevel="h2"
      />
      <CourseContent
        heading="The Manufacturing Hangover: QA Imitates QC"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="manufacturing-hangover"
        imageSrc="images/lms/pot-why/softwareUnique/POT-QC.png"
        imagePosition="right"
        imageAlt="Factory caliper inspection versus exploring dynamic software reality"
      >
        <p>
          When a physical object like a ceramic coffee mug, an office desk, an electric kettle, or a car is manufactured, the R&amp;D is already completed. User interviews, materials stress tests, beta evaluations, and prototype trials are fully finished. That is when mass production begins. The end result is set in stone and obvious to everyone on the line.
        </p>
        <p>
          The plant floor does not invent anything new. The dies are cast, the molds are locked, and the machines simply repeat the exact same physical formula thousands of times a day.
        </p>
        <p>
          In that physical world, <b>Quality Control (QC)</b> has a strictly mechanical job: verify that the physical unit matches the frozen spec sheet. An inspector stands at the end of the line with calipers, scales, and a checklist: <i>Does the kettle handle hold firm? Does the mug hold 12 ounces? Is the car door gap exactly 3 millimeters?</i>
        </p>
        <p>
          Notice what the inspector is <i>not</i> doing. The QC inspector is not evaluating whether the kettle handle feels comfortable in a human hand, whether the spout pours cleanly without splashing boiling water on the counter, or whether the car's cup holder is awkward to reach while driving. That was R&amp;D's problem years ago. The inspector’s job is purely binary compliance: <b>follow the playbook, measure the tolerance, tick the box</b>. There is zero room to improvise, explore, or question the design. If unit #4,200 has a cracked bracket, the inspector tosses it into a scrap bin. The upstream press keeps running, and the blueprint remains completely untouched.
        </p>
        <p>
          The software industry inherited this exact playbook without realizing how broken the analogy is. Teams hire testers, hand them a checklist of Jira user stories, and tell them to act like downstream factory inspectors signing off on tickets before release.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Checklist Blindfold"
        headingLevel="h3"
        id="checklist-blindfold"
      >
        <p>
          Treating software testing like a factory checklist creates a massive blind spot because <strong>checklist compliance is not usability or system integrity</strong>.
        </p>
        <p>
          In a plant, the blueprint is already proven, so verification confirms the mechanical copy matches the plan. Software never reproduces physical copies. Deploying an update or spinning up a container takes seconds and costs zero dollars ($0). Software development is 100% continuous design and invention. Every single sprint, pull request, and database migration introduces logic combinations that have never run together in that exact state before.
        </p>
        <p>
          Handing a tester five Acceptance Criteria checkboxes written on a Jira card enforces the blinders of a factory inspector:
        </p>
        <ul>
          <li>
            <b>A Green Checkmark Doesn't Mean the System Works:</b> An input field can accept an email address, turn green, and display a "Saved!" message. The checklist passes. Behind the screen, the API might time out, the database might drop the record, or adjacent user sessions might lock up.
          </li>
          <li>
            <b>Checklists Only Check What Someone Guessed Upfront:</b> A checklist tests what was remembered and written down on a ticket three weeks ago. It reveals nothing about unhandled network drops, multi-tab state conflicts, memory leaks, or data corruption across systems.
          </li>
          <li>
            <b>Blind Compliance Ignores the Human Experience:</b> A feature can satisfy every single requirement on the card and still be miserable to operate requiring five redundant clicks, placing buttons where users misclick, or failing to give useful error feedback when an external service stumbles.
          </li>
        </ul>
        <p>
          A checklist measures what was expected on paper ahead of time. It reveals nothing about unhandled edge cases, slow leaks, database deadlocks, or user friction waiting in the dark.
        </p>
      </CourseContent>

      <Callout type="warning">
        <strong>The Factory Illusion:</strong> Quality Control in manufacturing only verifies that a machine pressed a part to specification it never questions whether the design makes sense to the human using it. Software is not mass reproduction; every build is an unproven experiment. Ticking off Acceptance Criteria at the end of a sprint makes a ticket look complete, but it blinds the team to whether the software actually holds together as a living, usable product.
      </Callout>

      <PrsnUttar
        heading="The Factory Hangover"
        id="prsn-manufacturing-hangover"
        qaPairs={[
          {
            question: "Why did software delivery start acting like a factory assembly line?",
            answer:
              "In the 1960s, programming was brand new, and running mainframe computers was wildly expensive. The executives in charge of budgets came from civil, mechanical, and electrical backgrounds. They understood blueprints, concrete, and factory inspection lines. To give corporate leadership a sense of predictable control, managers simply copied factory terminology treating requirements like blueprints, coding like assembly, and testing like an inspector at the end of the conveyor belt.",
          },
          {
            question: "Is there anything wrong with Quality Control (QC) in physical production?",
            answer:
              "Not at all. When manufacturing brake pads, medical vials, or steel fasteners, measuring output against static tolerances protects human lives. Physical materials obey unchanging laws of physics; stamped steel does not alter its molecular structure from one shift to the next. The failure is not in applying QC to physical goods it is pretending that dynamic, evolving software logic can be verified like stamped metal.",
          },
          {
            question: "Why can't an Acceptance Criteria checklist serve as an effective verification blueprint?",
            answer:
              "Acceptance criteria only check whether a developer coded what was explicitly written on the card. That is deterministic checking, not testing. A ticket can say 'Display a popup when the button is clicked' and pass 100%. But if that popup freezes the page on mobile, sends duplicate API calls, or fails to save records to the database, the feature is broken in reality.",
          },
          {
            question: "How does the Product Owner in Test (POT) break away from the assembly-line inspector role?",
            answer:
              "An assembly-line inspector waits at the end of the line with a clipboard to pass or fail copies against a fixed playbook. A POT refuses the clipboard. Instead, the POT treats the software as an integrated product: waiting until working code is tangible and deployed, exploring how UI workflows, API payloads, and database records connect across the full 360° stack, and turning confirmed behavior into durable Check Cases.",
          },
        ]}
      />
    </>
  );
}

export default memo(ManufacturingHangover);