import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function WaterfallConstruction() {
  return (
    <>
      <Heading
        heading="Waterfall"
        headingLevel="h2"
      />
      <CourseContent
        colorClass="lite-blue-r"
        id="civil-engineering-origin"
        imageSrc="images/lms/pot-why/manufacturing/SDLC-Waterfall.png"
        imagePosition="right"
        imageAlt="Waterfall model downstream bottleneck and late defect discovery"
      >
        <strong>Poured Concrete Cannot Be Changed</strong>
        <p>
          Understanding why the classic Waterfall model treats testing as an afterthought requires looking at where early software leaders originated: civil engineering and physical construction.
        </p>
        <p>
          When building a suspension bridge or a twenty-story office building, construction crews cannot pour concrete for the third floor until the foundation cures. Ironworkers cannot frame walls until structural steel is bolted into place. Most importantly, once concrete cures, the cost of moving a load-bearing column by three feet is catastrophicit requires demolition, structural re-engineering, and millions of dollars in losses.
        </p>
        <p>
          In civil construction, comprehensive upfront planning is mandatory. Surveyors analyze soil samples, architects draft blueprints down to the millimeter, licensed engineers stamp stress calculations, and management freezes the entire specification before digging the first trench. Quality control during construction consists of verifying that laborers poured the exact grade of concrete and spaced the rebar according to the signed blueprint.
        </p>
        <p>
          When mainframe computing exploded in the 1960s, early IT directors came from civil, mechanical, and electrical backgrounds. Lacking an indigenous framework for software logic, leadership copied the construction playbook line for line: gather every requirement, freeze the document, draft the architecture, hand work to coders to lay the bricks, and inspect the completed building before handing over the keys.
        </p>
      </CourseContent>

      <CourseContent
        heading="Winston Royces 1970"
        headingLevel="h3"
        id="royce-paper-misconception"
      >
        <strong>Winston Royce’s 1970 Warning: The Paper Everyone Quoted but Nobody Read.</strong>
        <p>
          The formal diagram associated with WaterfallRequirements cascading into Analysis, Design, Coding, Testing, and Operationscomes from a 1970 paper titled <i>"Managing the Development of Large Software Systems"</i> authored by Dr. Winston W. Royce at the IEEE WESCON convention in Los Angeles.
        </p>
        <p>
          The historical irony is that Royce never advocated for this linear progression. On page two of the paper, directly under the famous downward-cascading diagram, Royce wrote plainly:
        </p>
        <Callout type="Warning">
          <strong>Winston Royce:</strong> I believe in this concept, but the implementation described above is risky and invites failure.
        </Callout>
        <p>
          Royce pointed out the fatal flaw immediately: in software, design errors made during early requirement phases often stay completely hidden until code runs against actual hardware. When testing happens only at the end of the line, fixing a fundamental architecture error requires tearing back through coding, design, and requirementscollapsing delivery schedules and exploding budgets.
        </p>
        <p>
          Royce devoted the remaining nine pages of the paper to proposing solutions: early prototypes, continuous feedback loops between steps, and bringing testing in early to evaluate design hypotheses. Yet corporate enterprise boards, defense agencies, and the U.S. Department of Defense (through standard DOD-STD-2167) took the single diagram off page two, discarded the warnings, and codified linear Waterfall into contractual law.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Downstream: Quarantining Quality to the Finish Line"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="downstream-phase-gate"
      >
        <p>
          Once Waterfall locked into standard corporate procurement, testing was relegated to a quarantined phase gate. The project plan ran on a calendar:
        </p>
        <ul>
          <li><b>Months 1 to 3 (Requirements & Specs):</b> Business analysts write a 300-page Product Requirements Document (PRD). Testers are not invited; management claims there is nothing yet to test.</li>
          <li><b>Months 4 to 6 (System Architecture):</b> Architects sketch database schemas and API contracts on whiteboards. Testers wait for code.</li>
          <li><b>Months 7 to 10 (Coding):</b> Developers write modules in isolation. QA drafts hypothetical test cases on spreadsheets based on the stale PRD.</li>
          <li><b>Months 11 to 12 (The Testing Gate):</b> Developers throw compiled code over the fence. QA gets six weeks to verify twelve months of unintegrated logic before the hard launch deadline.</li>
        </ul>
        <p>
          This workflow created the <b>"River of No Return."</b> Work flowed strictly downward. Testers had zero access to the living software while it took shape, zero authority to challenge architectural assumptions, and the expectation to act as human rubber-stamps validating paper specifications.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Late-Discovery: Cost 100x at the End of the Line"
        headingLevel="h3"
        id="late-discovery-catastrophe"
      >
        <p>
          Isolating testing at the tail end of a linear process guarantees that every discovered defect surfaces at the most expensive possible moment.
        </p>
        <p>
          Barry Boehm quantified this in the 1980s: a defect discovered during initial design costs 1x to fix. Caught during coding, the fix costs 5x to 10x. But caught during the final acceptance testing phaseor worse, in productionthat same defect costs <b>50x to 100x</b> more to resolve.
        </p>
        <p>
          In software, late bugs are rarely simple typos. They represent systemic mismatches: an authentication token that times out mid-transaction, a relational database index that deadlocks under batch processing, or an API that returns payloads contradictory to frontend state.
        </p>
        <p>
          By the time QA spots these issues in month eleven, the launch budget is exhausted and marketing campaigns are committed. Engineering leadership faces an impossible choice: delay the release for months of emergency re-architecture, or force QA to sign off and ship knowingly broken software into production.
        </p>
      </CourseContent>

      <Callout type="warning">
        <strong>The "River of No Return" Fallacy:</strong> In civil engineering, gravity forces water downstream; pumps cannot push a river back up the mountain. Waterfall treated code like that river. But software is not concrete; it is living logic. Quarantining testing behind months of coding guarantees that by the time the team discovers the bridge foundation is cracked, the entire suspension superstructure is already bolted on top.
      </Callout>

      <PrsnUttar
        heading="Prsn Uttar: Deconstructing the Waterfall Hand-Me-Down"
        id="prsn-waterfall-construction"
        qaPairs={[
          {
            question: "Why did software adopt Waterfall if civil construction has so little in common with writing code?",
            answer:
              "In the 1960s, computing lacked an established management discipline. Mainframe computers cost millions of dollars, punch cards were unforgiving, and executive boards demanded financial predictability. The engineering directors brought in to manage data centers were civil and mechanical engineers. Leadership mapped programming to blueprints, phase gates, and construction milestones because it was the only management language corporate boards and government agencies trusted.",
          },
          {
            question: "Did Winston Royce actually invent the Waterfall model as a recommended process?",
            answer:
              "No. Winston Royce introduced the linear sequential diagram in his 1970 paper specifically to warn the industry that linear execution was failure-prone and risky. The paper argued that testing software only at the end guarantees massive rework, recommending iterative feedback loops, early prototyping, and early testing. The industry extracted the diagram off page two, ignored the warnings, and codified the flawed linear pipeline into corporate procurement contracts.",
          },
          {
            question: "Why does the downstream phase gate always turn QA into the team scapegoat?",
            answer:
              "When development runs latewhich happens routinely in linear plansthe launch date rarely moves. If coding takes ten months instead of eight, management squeezes QA from two months down to two weeks. Testers receive unstable, barely integrated code and face the dilemma of delaying the release or letting critical bugs slip through. Either outcome leaves QA blamed for slowing delivery or failing to catch defects.",
          },
          {
            question: "If Waterfall has been discredited for decades, why do enterprise teams still run into it?",
            answer:
              "Many organizations adopt Agile ceremonies while preserving Waterfall management habits underneath. Teams rename a 12-month Waterfall into twenty-six two-week sprints, yet developers still code in isolation for nine days and throw tickets to QA on day ten. The labels change from 'Phase Gate' to 'Sprint Review,' but the linear handoff and the late-discovery bottleneck remain identical.",
          },
        ]}
      />
    </>
  );
}

export default memo(WaterfallConstruction);