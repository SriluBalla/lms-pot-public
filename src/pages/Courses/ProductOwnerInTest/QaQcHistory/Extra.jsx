import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
const BASE = import.meta.env.BASE_URL;

export default function Extra() {
  return (
    <>
      <CourseContent
        colorClass="lite-blue-r"
        heading="Manufacturing R&amp;D and the Role of QC Checklists"
        id="manufacturing-rd-qc"
      >
        <p>
          In traditional manufacturing, large-scale production begins only after
          research and development (R&amp;D) has finalized a stable design or
          formula. Prototypes are iterated, stress-tested, and costed; tooling
          is prepared; then the approved design is handed to the factory. From
          that point forward, production is a repetitive process of making
          identical units to an agreed standard.
        </p>

        <p>
          Quality Control (QC) checklists are created once the design is locked.
          Their purpose is to verify the same set of requirements on every batch
          and unit, over and over, to prevent quality drift. Even as materials,
          suppliers, or processes evolve (e.g., switching alloys, upgrading
          adhesives, changing a raw-material source), the QC checklist remains a
          constant safeguard: if inputs change, the output must still meet the
          original bar.
        </p>
      </CourseContent>
      <CourseContent
        colorClass="lite-blue-r"
        heading="How It Works in Practice"
        id="how-in-practice"
      >
        <ol>
          <li>
            <strong>R&amp;D first:</strong> Companies perfect the product
            through prototyping and trials before committing to mass production.
            The goal is a repeatable design that meets performance, safety, and
            cost constraints.
          </li>
          <li>
            <strong>Standardize verification:</strong> QC teams translate
            product requirements into a documented checklist of inspections,
            measurements, and pass/fail criteria that can be executed
            consistently on the line.
          </li>
          <li>
            <strong>Guard against regression:</strong> When materials, tooling,
            or suppliers change over time, the same QC checks are applied to
            ensure the product still conforms. Deviations trigger investigation
            and corrective action rather than silent acceptance.
          </li>
        </ol>
      </CourseContent>
      <HeroTable
        heading="Timeline of QA Evolution — From Manufacturing to Software"
        id="qa-history-timeline"
        colorClass="lite-blue-r"
        headers={[
          "Era",
          "Industry",
          "Key QA Practices",
          "Influence on Software QA",
        ]}
        accessors={["col1", "col2", "col3", "col4"]}
        rows={[
          {
            col1: "1900s–1940s",
            col2: "Manufacturing (Industrial Production)",
            col3: "Introduction of assembly line QC checks, visual inspections, and sampling methods. Formalization of 'checklists' to ensure consistent quality across large batches.",
            col4: "Inspired the structured, repeatable 'test case' format in software.",
          },
          {
            col1: "1950s–1970s",
            col2: "Pharmaceutical Industry",
            col3: "Rise of Good Manufacturing Practices (GMP) and Standard Operating Procedures (SOPs). Every batch tested for compliance with strict regulatory standards; deviations documented.",
            col4: "Brought traceability, step-by-step verification, and formal documentation into QA culture.",
          },
          {
            col1: "1980s–1990s",
            col2: "Electronics & High-Tech Manufacturing",
            col3: "Adoption of automated testing machinery, statistical process control (SPC), and defect categorization for faster, higher-volume quality checks.",
            col4: "Influenced automation in software testing and formalized bug categorization.",
          },
          {
            col1: "1990s–2000s",
            col2: "Software Development (Waterfall Era)",
            col3: "Direct adaptation of manufacturing checklists into detailed step-by-step test cases. Heavy focus on pre-release verification; slow release cycles.",
            col4: "Established the idea of exhaustive pre-deployment testing, but struggled with change responsiveness.",
          },
          {
            col1: "2000s–Present",
            col2: "Agile & Continuous Delivery",
            col3: "Shift to risk-based testing, exploratory testing, automation pipelines, and continuous feedback loops. Test cases evolve alongside code.",
            col4: "Blends structure (from manufacturing) with adaptability (for software's rapid pace).",
          },
        ]}
      />
      <CourseContent
        colorClass="lite-blue-r"
        heading="Historical Examples"
        id="historical-examples"
      >
        <article>
          <h4>Automotive &mdash; Ford Model T (Early 1900s)</h4>
          <ul>
            <li>
              <strong>R&amp;D phase:</strong> Multiple prototypes refined
              design, manufacturability, and cost before assembly-line
              production.
            </li>
            <li>
              <strong>QC in production:</strong> Repeated checks on bolt torque,
              wheel alignment, paint finish, and component fit were performed
              unit-to-unit using standardized procedures.
            </li>
            <li>
              <strong>Materials evolved, QC persisted:</strong> As steels,
              tires, and paints improved, the same inspection points ensured
              durability promises were maintained across years and suppliers.
            </li>
          </ul>
        </article>

        <article>
          <h4>
            Pharmaceuticals &mdash; Aspirin Production (Early 20th Century)
          </h4>
          <ul>
            <li>
              <strong>R&amp;D phase:</strong> Lab synthesis and stabilization of
              acetylsalicylic acid were perfected prior to scale-up.
            </li>
            <li>
              <strong>QC in production:</strong> Every batch was tested for
              purity, potency (dosage), and stability under documented methods,
              forming the basis for GMP and SOP culture.
            </li>
            <li>
              <strong>Inputs changed, standards held:</strong> Even as
              packaging, excipients, or suppliers shifted, batch testing and
              documentation ensured therapeutic equivalence and patient safety.
            </li>
          </ul>
        </article>

        <article>
          <h4>
            Consumer Electronics &mdash; Sony Walkman (Late 1970s&ndash;1980s)
          </h4>
          <ul>
            <li>
              <strong>R&amp;D phase:</strong> Audio fidelity, ergonomics, and
              battery life were tuned before market launch.
            </li>
            <li>
              <strong>QC in production:</strong> Consistent checks for tape
              speed accuracy, channel balance, distortion, and control
              responsiveness on each unit.
            </li>
            <li>
              <strong>Materials evolved, QC persisted:</strong> As lighter
              plastics and revised circuitry arrived, audio and reliability
              checks ensured user-perceived quality didn’t regress.
            </li>
          </ul>
        </article>

        <article>
          <h4>Food &amp; Beverage &mdash; Coca-Cola Bottling (20th Century)</h4>
          <ul>
            <li>
              <strong>R&amp;D phase:</strong> A finalized recipe and carbonation
              profile preceded global bottling.
            </li>
            <li>
              <strong>QC in production:</strong> Repeated verification of flavor
              profile, carbonation level, fill volume, and seal integrity at
              every plant.
            </li>
            <li>
              <strong>Inputs changed, experience consistent:</strong> Despite
              shifts in sugar sources, water treatment, and packaging, uniform
              QC checks kept taste and quality consistent worldwide.
            </li>
          </ul>
        </article>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/intro.png`}
        imageAlt="Product-based Check Cases"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="What is a Product-based Check Case?"
        headingLevel="h2"
        id="intro"
      >
        <p>
          A <strong>Check Case</strong> documents how the{" "}
          <em>product actually behaves</em>, not how a requirement says it
          should behave. Check Cases are written
          <strong> after thorough product testing</strong>, so every step and
          verification reflects the real UI, data, and flows.
        </p>
        <ul>
          <li>
            Only <strong>one type</strong>: Product-based Check Case.
          </li>
          <li>
            <strong>Pilot steps</strong> are navigation-only (no checks).
          </li>
          <li>
            Single template:{" "}
            <em>Step No., Action Step, Expected Result, Data / Image</em>.
          </li>
          <li>
            <strong>Description</strong> belongs to the <em>product</em>, not
            the Check Case.
          </li>
        </ul>
      </CourseContent>
      <HeroColumn
        colorClass="lite-blue-r"
        heading="Manufacturing R&amp;D Life Cycle vs Software Development Life Cycle"
        qa={
          <>
            <b>Manufacturing R&amp;D Life Cycle:</b>
            In traditional manufacturing, the{" "}
            <strong>Research &amp; Development phase</strong> is fully completed
            before production begins. This ensures that the final product
            design, materials, and processes are validated and locked in before
            mass manufacturing.
            <ul>
              <li>
                <strong>Extensive Prototyping:</strong> Physical prototypes are
                built, tested, and refined until they meet performance, safety,
                and regulatory requirements.
              </li>
              <li>
                <strong>QC Checklists Established Early:</strong> Once the
                design is approved, Quality Control checklists are created to
                verify every unit against identical criteria.
              </li>
              <li>
                <strong>Repeatability:</strong> Each batch of the same product
                type undergoes the same inspections — dimensional measurements,
                material integrity, performance tests — ensuring every unit
                matches the approved standard.
              </li>
              <li>
                <strong>Material Changes Controlled:</strong> Even if materials
                or suppliers change over time, the same QC process is applied to
                confirm the change doesn’t reduce quality or safety.
              </li>
              <li>
                <strong>Stable Production Environment:</strong> The assembly
                line produces identical items in high volume, making defect
                trends easier to track and control.
              </li>
              <li>
                <strong>Predictable Output:</strong> With proven processes and
                fixed requirements, the probability of unexpected defects is
                minimal compared to software.
              </li>
            </ul>
          </>
        }
        pot={
          <>
            <b>Software Development Life Cycle:</b>
            In software, development and refinement happen continuously, often
            without a fully “finished” R&amp;D stage before coding begins. This
            creates a dynamic environment where QA must adapt to constant
            change.
            <ul>
              <li>
                <strong>Overlapping Phases:</strong> Requirements gathering,
                design, coding, and testing often occur in parallel — especially
                in Agile and Scrum.
              </li>
              <li>
                <strong>Unique Deliverables Every Sprint:</strong> Unlike
                manufacturing, each release may include brand-new features,
                integrations, or schema changes that have never existed before.
              </li>
              <li>
                <strong>Test Cases in Flux:</strong> Because functionality
                evolves rapidly, test cases need frequent updates or rewrites to
                remain relevant.
              </li>
              <li>
                <strong>No Mass Production:</strong> Every software build is
                essentially a “one-off” version, even if cloned across
                environments. This makes historical defect patterns less
                predictable.
              </li>
              <li>
                <strong>Environment Variability:</strong> Different devices,
                browsers, APIs, and configurations can all introduce unique
                defect scenarios.
              </li>
              <li>
                <strong>Stakeholder Feedback Loops:</strong> Features may change
                mid-cycle due to business priorities or user feedback, altering
                QA scope and timelines.
              </li>
            </ul>
          </>
        }
      />
      <HeroTable
        heading="Parallels Between Manufacturing QC and Software QA/POT"
        id="qc-vs-qa-pot"
        colorClass="lite-blue-r"
        headers={[
          "Manufacturing QC",
          "Software QA",
          "Product Owner in Test (POT)",
        ]}
        accessors={["col1", "col2", "col3"]}
        rows={[
          {
            col1: "QC checklist applied repeatedly to the same product type to ensure consistent quality.",
            col2: "Regression testing ensures new code changes don’t break existing functionality.",
            col3: "Maintains a living suite of Check Cases tied to product requirements and user expectations, reused for each release.",
          },
          {
            col1: "Inspection at multiple production stages to catch defects early.",
            col2: "Testing during development cycles (unit, integration, system) to detect issues before release.",
            col3: "Aligns testing focus with feature readiness, ensuring critical user flows are validated early.",
          },
          {
            col1: "Standardized procedures and tolerances documented for operators.",
            col2: "Standardized test case formats, acceptance criteria, and defect logging procedures.",
            col3: "Drives consistency by enforcing structured, business-focused Check Case documentation across the team.",
          },
          {
            col1: "Defect prevention through machinery calibration and raw material checks.",
            col2: "Preventing issues via code reviews, static analysis, and pre-merge test automation.",
            col3: "Shapes development priorities through proactive risk identification and requirement clarity.",
          },
          {
            col1: "Continuous improvement through process refinement and data analysis.",
            col2: "Iterative enhancement of test coverage, automation scripts, and defect metrics.",
            col3: "Adjusts Check Case scope based on product performance data, user feedback, and release outcomes.",
          },
          {
            col1: "Compliance with regulatory standards (ISO, FDA, industry-specific).",
            col2: "Adherence to industry compliance requirements like ADA, GDPR, HIPAA.",
            col3: "Ensures compliance checkpoints are embedded into Check Cases and release sign-offs.",
          },
        ]}
      />

      <HeroTable
        heading="QC vs QA vs POT — Side-by-Side Comparison"
        id="qc-qa-pot-comparison"
        colorClass="lite-blue-r"
        headers={[
          "Dimension",
          "Manufacturing QC",
          "Software QA",
          "Product Owner in Test (POT)",
        ]}
        accessors={["col1", "col2", "col3", "col4"]}
        rows={[
          {
            col1: "Primary Purpose",
            col2: "Verify each unit meets predefined specs through inspection/testing.",
            col3: "Validate software meets requirements via test design, execution, and defect reporting.",
            col4: "Steer testing to business value: define Check Cases tied to outcomes, risk, and user impact.",
          },
          {
            col1: "When It Starts",
            col2: "After R&D locks design; during/after production runs.",
            col3: "Throughout SDLC; often from planning through release (shift-left + shift-right).",
            col4: "Upfront during planning; continuously during delivery to keep tests aligned with product goals.",
          },
          {
            col1: "Object of Control",
            col2: "Physical products/batches with stable specs.",
            col3: "Code changes, integrations, environments, data flows.",
            col4: "User journeys, business rules, compliance & success criteria across features/releases.",
          },
          {
            col1: "Standardization",
            col2: "Fixed QC checklists and tolerances; repeatable per unit.",
            col3: "Standard test cases + heuristics; regression suites evolve with code.",
            col4: "Living “Check Cases” mapped to requirements, risks, and KPIs; versioned with product changes.",
          },
          {
            col1: "Change Handling",
            col2: "Material/process changes validated against same QC criteria.",
            col3: "Refactor tests, expand coverage, update automation with new functionality.",
            col4: "Re-prioritize Check Cases based on risk, roadmap, incidents, and analytics.",
          },
          {
            col1: "Evidence",
            col2: "Measurements, visual inspections, batch records, calibration logs.",
            col3: "Screenshots, recordings, logs, API traces, env details, defect tickets.",
            col4: "Business impact notes, acceptance criteria coverage, release readiness signals, ROI of tests.",
          },
          {
            col1: "Metrics",
            col2: "Yield, scrap rate, defect rate (PPM), MTBF.",
            col3: "Pass rate, defect density, escape rate, coverage, mean-time-to-detect.",
            col4: "Risk coverage, critical path health, user-impact avoided, time-to-decision for release.",
          },
          {
            col1: "Compliance",
            col2: "ISO/GMP/SOP adherence; audits per batch/process.",
            col3: "ADA/GDPR/HIPAA/PCI as applicable; audit trails in tooling.",
            col4: "Ensures compliance criteria embedded in Check Cases & sign-off gates.",
          },
          {
            col1: "Tooling",
            col2: "Gauges, AOI/X-ray, SPC dashboards, LIMS/MES.",
            col3: "Test frameworks (UI/API), CI/CD, monitoring/logging, defect trackers.",
            col4: "Roadmaps/backlogs, risk registers, analytics, quality gates in CI/CD, dashboards.",
          },
          {
            col1: "Failure Response",
            col2: "Quarantine lot, root cause, corrective action, re-inspect.",
            col3: "Log defect, triage, fix, regress; improve tests/automation.",
            col4: "Escalate by impact; adjust priorities; update Check Case set to prevent recurrence.",
          },
          {
            col1: "Ownership",
            col2: "QC inspectors/production managers.",
            col3: "QA engineers/testers embedded with dev teams.",
            col4: "Product-aligned quality leader (POT) bridging business, design, and engineering.",
          },
          {
            col1: "Output",
            col2: "Conforming physical goods that meet spec.",
            col3: "Verified software meeting functional/non-functional criteria.",
            col4: "Evidence-backed release decisions and a risk-aware, value-focused test portfolio.",
          },
        ]}
      />

      <CourseContent
        heading="QC vs QA vs POT — How They Differ and Align"
        headingLevel="h3"
        id="qc-qa-pot-narrative"
      >
        <HeroColumn
          colorClass="lite-blue-r"
          heading="Where They Sit in the Lifecycle"
          qa={
            <>
              <b>Manufacturing QC</b> begins once R&amp;D has finalized designs
              and production runs are underway. Inspectors verify that each unit
              conforms to fixed standards through sampling, measurement, and
              inspection.
            </>
          }
          pot={
            <>
              <b>Software QA</b> overlaps every stage of the SDLC — from
              planning, coding, integration, and release — validating that
              software behaves as specified.
              <br />
              <b>POT</b> extends even further: shaping test priorities upfront
              during roadmap planning and continuously adjusting them as
              business needs and risks evolve.
            </>
          }
        />

        <HeroColumn
          colorClass="lite-blue-r"
          heading="Focus of Control"
          qa={
            <>
              <b>QC</b> controls physical goods: batches, components, and
              assembly processes, each measured against standardized tolerances.
            </>
          }
          pot={
            <>
              <b>QA</b> verifies software artifacts: code changes, API
              responses, data flows, and UI behavior.
              <br />
              <b>POT</b> oversees user journeys, compliance rules, and release
              readiness — ensuring that testing traces back to business impact,
              not just code coverage.
            </>
          }
        />

        <HeroColumn
          colorClass="lite-blue-r"
          heading="How Standards Are Applied"
          qa={
            <>
              <b>QC</b> relies on fixed checklists and precise tolerances to
              ensure uniformity in production runs.
            </>
          }
          pot={
            <>
              <b>QA</b> applies reusable test cases and regression suites that
              evolve with software.
              <br />
              <b>POT</b> introduces “Check Cases” — living artifacts mapped to
              risks, business value, and KPIs — updated dynamically as the
              product grows.
            </>
          }
        />

        <HeroColumn
          colorClass="lite-blue-r"
          heading="Handling Failures"
          qa={
            <>
              <b>QC</b> quarantines defective lots, investigates root causes,
              and performs corrective actions before continuing production.
            </>
          }
          pot={
            <>
              <b>QA</b> logs issues, works with developers on fixes, and
              strengthens automation to prevent recurrence.
              <br />
              <b>POT</b> goes further by reprioritizing future tests, updating
              Check Cases, and ensuring release decisions are grounded in risk
              mitigation and customer impact.
            </>
          }
        />

        <HeroColumn
          colorClass="lite-blue-r"
          heading="Ultimate Output"
          qa={
            <>
              <b>QC</b> delivers conforming physical goods that meet
              specification.
            </>
          }
          pot={
            <>
              <b>QA</b> ensures the software matches functional and
              non-functional requirements.
              <br />
              <b>POT</b> delivers confidence: clear evidence, aligned with
              business goals, that a release is ready for customers.
            </>
          }
        />
      </CourseContent>
    </>
  );
}
