import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function ScaledAgileAssembly() {
  return (
    <>
      <Heading
        heading="Scaled Agile"
        headingLevel="h2"
      />

      <CourseContent
        heading="The Multi-Tier Supply Chain: Across Industrial Plants"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="supply-chain-roots"
        imageSrc="images/lms/pot-why/manufacturing/SDLC-Safe.png"
        imagePosition="right"
        imageAlt="Scaled Agile enterprise complexity and organizational siloing"
      >
        <p>
          When a single factory plant builds an entire engine under one roof, coordination is simple. But when manufacturing scaled in the mid-20th century, companies like Boeing, General Motors, and Caterpillar faced a monster logistical puzzle: coordinating hundreds of third-party suppliers across multiple tiers.
        </p>
        <p>
          Tier-3 suppliers stamp raw steel brackets, Tier-2 suppliers assemble the alternator, Tier-1 suppliers package the complete electrical sub-system, and the central assembly plant drops the engine into the chassis. To keep thousands of workers from idling, industrial planners invented massive synchronization calendars: quarterly master schedules, advance part reservations, and rigid supply pipeline gates.
        </p>
        <p>
          Every part had to arrive at the loading dock on an exact date, machined to an unchanging tolerance. If a Tier-2 supplier altered a bolt diameter without six months of formal paperwork, downstream assembly lines ground to a dead halt. Predictability, hierarchical governance, and strict calendar alignment were the only mechanisms keeping massive industrial plants from bankrupting themselves.
        </p>
      </CourseContent>

      <CourseContent
        heading="Release Trains, PI Planning, and Process Bureaucracy"
        headingLevel="h3"
        id="safe-enterprise-translation"
      >
        <p>
          By the 2010s, enterprise corporations faced a major dilemma: leadership wanted the speed and market buzz of Agile startups, but refused to surrender centralized, top-down control. Enterprise organizations had thousands of developers spread across dozens of teams and needed a method to coordinate them without letting go of annual financial forecasts.
        </p>
        <p>
          Enter the <b>Scaled Agile Framework (SAFe)</b>. SAFe took the multi-tier factory supply chain playbook, rebranded the terminology with agile vocabulary, and sold it directly to Fortune 500 boards:
        </p>
        <ul>
          <li>The factory master supply schedule became <b>Program Increment (PI) Planning</b>.</li>
          <li>The freight rail line delivering synchronized parts became the <b>Agile Release Train (ART)</b>.</li>
          <li>Supply chain logistics managers became <b>Release Train Engineers (RTEs)</b>.</li>
          <li>Multi-tier factory hierarchies became <b>Portfolio, Large Solution, Program, and Team levels</b>.</li>
        </ul>
        <p>
          SAFe became a massive commercial hit because the model offered executive leadership the ultimate comfort blanket: the illusion of adopting modern Agile delivery without changing existing corporate management hierarchies or command-and-control habits.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Agile Theater: Dependencies and Logic Decays"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="agile-theater-planning"
      >
        <p>
          The centerpiece of scaled enterprise frameworks is the multi-day PI Planning marathon. Hundreds of engineers, product managers, and executives pack into an auditorium or dial into massive video calls to map out commitments for the next eight to twelve weeks.
        </p>
        <p>
          Teams spend days building elaborate "dependency boards"stretching colored yarn and digital lines between cards owned by different squads. If Squad A plans to build a checkout field in Week 4, Squad B schedules a database migration for Week 3 to unblock the path.
        </p>
        <p>
          The exercise creates the appearance of absolute control. In reality, the ceremony turns into <b>Agile Theater</b> and reverts the organization right back into a rigid, quarterly <b>"Water-Scrum-Fall"</b> cycle:
        </p>
        <ul>
          <li><b>Scope Lock-in:</b> Once hundreds of people agree on an eight-week dependency web, shifting direction becomes impossible when customer needs evolve or unexpected architectural roadblocks appear. Modifying a feature mid-cycle risks unraveling the dependency plan for multiple adjacent teams.</li>
          <li><b>Paper Velocity:</b> Teams receive praise for checking off planned PI objectives on slide decks, even while the running system remains fractured beneath the surface.</li>
          <li><b>Delayed Integration:</b> Genuine system testing is deferred to high-stress "Hardening and Stabilization" sprints at the tail end of the quarterrecreating the exact downstream Waterfall bottleneck Agile originally promised to destroy.</li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="The Siloed Squad: Squad A and Squad B Never Run Together"
        headingLevel="h3"
        id="siloed-squad-dilemma"
      >
        <p>
          Inside a scaled corporate machine, developers and testers are partitioned into hyper-specialized functional silos: the Payments Squad, the Search Squad, the Core Identity Squad, the Notifications Squad.
        </p>
        <p>
          Each squad lives inside a localized bubble. A tester on the Search squad possesses test credentials and staging access solely for the search microservice. Access to payment gateway logs or user profile tables is administratively restricted. The tester's entire day is reduced to verifying isolated features on the squad's local backlog.
        </p>
        <p>
          This organizational division produces massive blind spots at the seams:
        </p>
        <ul>
          <li>Squad A changes an API payload structure and declares the sprint a 100% success.</li>
          <li>Squad B maintains its consumer service and reports its own sprint as 100% green.</li>
          <li>Neither squad ever sits down to execute an integrated user journey across the live environment.</li>
        </ul>
        <p>
          When the release train finally rolls into staging, the system chokes on contradictory schemas, mismatched authentication headers, and silent database transaction failures. The enterprise spent millions on scaled agile certifications and process ceremonies, yet nobody owned the integrity of the integrated product.
        </p>
      </CourseContent>

      <Callout type="warning">
        <strong>The Overhead Collapse:</strong> When an organization scales process instead of scaling software architecture, process becomes the product. Teams spend more time updating Jira links, calculating PI burn-ups, and attending cross-team coordination meetings than exploring the running application. True quality does not come from synchronizing paper dependencies across hundreds of people; quality comes from understanding how working software behaves across service boundaries.
      </Callout>

      <PrsnUttar
        heading="Prsn Uttar: Scaled Factory Hand-Me-Down"
        id="prsn-scaled-agile-assembly"
        qaPairs={[
          {
            question: "Why do large enterprises embrace frameworks like SAFe despite frequent practitioner complaints?",
            answer:
              "SAFe solves an executive management problem rather than an engineering problem. Large corporations manage complex fiscal quarters, middle-management hierarchies, and strict regulatory compliance requirements. Corporate leadership remains hesitant to adopt the decentralized autonomy that true Agile requires. SAFe offers leadership a structured, certifiable playbook with familiar governance layers, allowing the organization to claim 'Agility' while keeping traditional top-down control intact.",
          },
          {
            question: "Why does multi-day PI Planning fail to prevent production software bugs?",
            answer:
              "Software dependencies are dynamic runtime behaviors rather than static cards on a wall. In an automotive plant, scheduling when the brake assembly meets the frame makes sense because physical parts do not spontaneously alter shape. In software, writing code uncovers unexpected database locks, payload mismatches, and race conditions that no planning meeting can forecast. Planning eight weeks in advance locks teams into assumptions that deteriorate within days.",
          },
          {
            question: "How does enterprise scaling break the testing role inside individual squads?",
            answer:
              "Scaling blinds testers to the surrounding application. Testers remain locked inside narrow feature silostesting only the search bar, or only the cart icon. Environment credentials, backend logs, and cross-service data flows from search through checkout into database tables are withheld or ignored. When every squad verifies only its own isolated slice, systemic failures thrive undetected right at the boundaries between teams.",
          },
          {
            question: "How should a Product Owner in Test (POT) operate inside a large scaled organization?",
            answer:
              "By bypassing ceremonial noise and treating the assigned module as a complete, autonomous product. A POT on a Payments team avoids distraction from company-wide alignment meetings; the role demands mastering the payment APIs, mapping database tables, auditing data contracts with Cart and Identity, and authoring living Check Cases. By securing the truth and boundaries of that specific module, the POT protects the wider system from cascading failure.",
          },
        ]}
      />
    </>
  );
}

export default memo(ScaledAgileAssembly);