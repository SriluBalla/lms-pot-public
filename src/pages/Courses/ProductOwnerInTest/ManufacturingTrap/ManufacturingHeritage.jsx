import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import PrsnUttar from "@components/Course/PrsnUttar";
import Callout from "@components/Course/Callout";
import { memo } from "react";

function ManufacturingHeritage() {
  return (
    <>
      <Heading
        heading="The Manufacturing Heritage: Why Software Borrowed the Factory"
        headingLevel="h2"
        id="manufacturing-heritage"
      />

      <CourseContent
        heading="The Industrial Lineage: From Midvale Steel to the Mainframe Crisis"
        colorClass="lite-blue-r"
        id="industrial-lineage"
        imageSrc="images/lms/pot/mTrap/Manufacturing.png"
        imagePosition="right"
        imageAlt="Quality Control in physical manufacturing vs digital software"
      >
        <p>
          Quality Assurance (QA) has long been accepted as a standard discipline in software engineering. Yet delivery frameworks across six decades did not formulate an indigenous theory of software quality. They borrowed their operating models directly from <b>physical manufacturing assembly lines and civil engineering blueprints</b>.
        </p>
        <p>
          The conceptual blueprint originated in the late 19th and early 20th centuries across American industrial shop floors. In the 1880s and 1890s at Midvale Steel in Philadelphia, Pennsylvania, Frederick Winslow Taylor pioneered <i>Scientific Management</i>: separating mental planning (architects and industrial engineers) from mechanical execution (manual laborers) and decomposing production into sequential, standardized tasks.
        </p>
        <p>
          By 1913 at Highland Park, Michigan, Henry Ford crystallized Taylorism into the continuous moving assembly line. During the 1920s and 1930s at Western Electric’s Hawthorne Works in Cicero, Illinois, Walter A. Shewhart formalized <b>Statistical Process Control (SPC)</b> and downstream Quality Control (QC)—establishing the practice of evaluating completed widgets at the end of the line against static mathematical tolerances.
        </p>
        <p>
          During the dawn of commercial mainframe computing in the 1960s, programming transitioned from an academic novelty to mission-critical infrastructure in defense, aerospace, and banking. Hardware was physically unyielding, punch cards allowed zero margin for error, and deployment failures cost hundreds of thousands of dollars in machine recompilation time.
        </p>
        <p>
          Lacking an established paradigm for abstract logic, engineering directors—who were trained almost exclusively in mechanical, electrical, or civil disciplines—transplanted the only industrial framework they understood. When Winston W. Royce authored his seminal 1970 paper at the IEEE WESCON convention in Los Angeles, California, he illustrated sequential phase gates borrowed from civil and aerospace pipelines. Though Royce presented this strict linear progression specifically to warn against its risks, enterprise corporations and the U.S. Department of Defense codified the downstream inspection gate as standard contractual law.
        </p>
      </CourseContent>

      <Callout variant="warning">
        <strong>The Assembly Line Fallacy:</strong> In a factory, Quality Control checks reproduction fidelity on identical units. In software, reproduction is instantaneous and free. Applying assembly-line inspection checklists to a living, evolving digital product optimizes for ticket sign-offs while systematically blinding teams to architectural stability and runtime context.
      </Callout>

      <PrsnUttar
        heading="Manufacturing Heritage"
        id="prsn-manufacturing-heritage"
        qaPairs={[
          {
            question: "Why did 1960s mainframe software leaders borrow factory management models instead of formulating an indigenous software discipline?",
            answer:
              "In the 1960s, computing lacked an autonomous theoretical foundation for digital systems delivery. Systems were commissioned by corporate enterprises, defense programs, and transportation agencies where budgets were governed by executives with civil and industrial engineering backgrounds. To justify massive capital expenditure on room-sized mainframes and punch cards, engineering directors mapped programming to Taylorist assembly lines and civil construction blueprints—the only management language corporate boards recognized.",
          },
          {
            question: "How did Statistical Process Control (SPC) from physical factories become the basis of modern software QA?",
            answer:
              "Walter Shewhart’s SPC work in the 1920s at Hawthorne Works was engineered to manage physical variations in physical parts using statistical thresholds and end-of-line inspections. When software engineering emerged, management mistook software code for physical manufacturing materials, erroneously assuming that software defects were random assembly deviations that could be caught by post-build inspectors running a checklist.",
          },
          {
            question: "If Quality Control revolutionized physical automotive and aerospace manufacturing, why does it systematically fail when applied to software codebases?",
            answer:
              "Physical manufacturing centers on reproduction fidelity: once tooling is locked, thousands of identical units are stamped out from static materials like steel, where defects can be physically discarded into scrap bins without altering factory machinery. Software reproduction is instantaneous and free; software development is continuous design and invention. A defect in software resides in the logic, contracts, or architecture. Finding flaws at the end of the line requires tearing down schemas, service contracts, and state engines rather than tossing a single defective unit into a bin.",
          },
        ]}
      />
    </>
  );
}

export default memo(ManufacturingHeritage);