import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SafeVsNexus() {
  return (
    <>
      <Heading
        heading="🆚 Governance vs. Integration: Comparing SAFe and Nexus"
        headingLevel="h1"
        id="safe-vs-nexus-heading"
        dataTestId="safe-vs-nexus-heading"
      />

      <CourseContent
        imageSrc={`images/lms/other-topics/agile/SafeVsNexus.png`}
        imageAlt="Safe vs Nexus"
        id="safe-vs-nexus-comparison"
        dataTestId="safe-vs-nexus-comparison"
      >
        <p>
          While both the Scaled Agile Framework (SAFe) and Nexus aim to apply Agile principles across multiple teams, their foundational philosophies, organizational structure, and complexity vary drastically. This comparison reveals why Nexus often appeals to practitioners who value the simplicity of Scrum, while SAFe is favored by large organizations that prioritize control and predictable structure.
        </p>
      </CourseContent>

      <HeroTable
        heading="SAFe vs Nexus: Key Differences"
        id="safe-vs-nexus-table"
        dataTestId="safe-vs-nexus-table"
        headers={["Aspect", "Scaled Agile Framework (SAFe)", "Nexus"]}
        accessors={["aspect", "safe", "nexus"]}
        rows={[
          { aspect: "Philosophy", safe: "Prescriptive/Top-Down. Focuses on organizing the entire enterprise around value streams.", nexus: "Minimalist/Integration-Focused. Focuses solely on solving cross-team dependencies for a single product. Nexus aligns more closely with Individuals & Interactions over Processes & Tools." },
          { aspect: "Structure", safe: "A vast, multi-level hierarchy (Portfolio, Value Stream, Program, Team). Requires many new roles (RTE, STE, LACE).", nexus: "Flatter: Built directly on top of multiple existing Scrum Teams (3–9 teams). Introduces only the Nexus Integration Team (NIT)." },
          { aspect: "Planning Rhythm", safe: "Program Increment (PI) Planning: a massive, mandatory, multi-day synchronization event locking an ART into an 8–12 week plan.", nexus: "Integrated Planning: teams use Scrum events with added Nexus Sprint Planning to coordinate work and integration; planning is typically one sprint ahead across the Nexus." },
          { aspect: "Integration", safe: "Integration and testing are often batched and centralized toward the end of the PI.", nexus: "Continuous Integration mandated. The NIT ensures the integrated product increment is delivered every sprint; Nexus prioritizes frequent, integrated, demonstrable software." },
          { aspect: "Funding Model", safe: "Often supports a centralized funding model, though it advocates funding Value Streams.", nexus: "Strongly advocates funding persistent teams and managing value streams to maximize flow; supports sustainable pace." },
          { aspect: "Management Control", safe: "High control; requires massive upfront implementation and training budget. Appeals to executives seeking structure.", nexus: "Low control; assumes teams are already highly functional Scrum teams; appeals to practitioners seeking efficiency and empowerment." },
        ]}
      />

      <CourseContent
        id="safe-vs-nexus-conclusion"
        dataTestId="safe-vs-nexus-conclusion"
        heading="Conclusion"
      >
        <p>
          The difference between SAFe and Nexus reflects a philosophical fork in the SDLC road: SAFe attempts to scale
          management control by applying comprehensive, top-down processes to the enterprise. This appeals to
          organizations accustomed to hierarchy, but often dilutes the spirit of Agile by adding process overhead.
        </p>

        <p>
          Nexus attempts to scale Scrum integrity by providing the bare minimum structure required to solve the
          integration problem across multiple self-managing teams. It succeeds by amplifying the voice of the developers
          and focusing solely on delivering a single, cohesive, working product increment every sprint.
        </p>
      </CourseContent>

<PrsnUttar
      heading="Q&A: SAFe vs. Nexus (Scaling Frameworks)"
      id="safe-nexus-qacontent"
      qaPairs={[
        {
          question: "What is the fundamental philosophical difference between SAFe and Nexus?",
          answer:
            "SAFe is **Prescriptive and Top-Down**, focusing on scaling *management control* and organizing the entire enterprise. Nexus is **Minimalist and Integration-Focused**, providing the bare minimum structure to scale *Scrum integrity* across multiple teams working on one product.",
        },
        {
          question: "How do the frameworks differ in structure and complexity?",
          answer:
            "SAFe introduces a **vast, multi-level hierarchy** and many new roles (RTE, STE). Nexus is **flatter**, built directly on top of existing Scrum Teams and introducing only the **Nexus Integration Team (NIT)**.",
        },
        {
          question: "What is the key risk associated with SAFe's PI Planning rhythm?",
          answer:
            "The **Program Increment (PI) Planning** is a mandatory, multi-day event that locks the entire 'Agile Release Train' into an 8–12 week plan. This rigidity undermines the Agile principle of *Responding to Change* during that period.",
        },
        {
          question: "Which framework is better aligned with the value 'Individuals and Interactions over Processes and Tools'?",
          answer:
            "**Nexus** is considered closer because its minimalist structure means less process overhead, fostering greater self-management and efficiency for the teams.",
        },
        {
          question: "What is the Nexus Integration Team (NIT) responsible for?",
          answer:
            "The NIT is a small, standing team responsible for the **successful delivery of a single, integrated product increment** at the end of every sprint, focusing specifically on solving cross-team integration issues and dependencies.",
        },
        {
          question: "How do the frameworks handle the quality principle of 'Continuous Integration'?",
          answer:
            "Nexus **mandates Continuous Integration**, ensuring the integrated product increment is delivered every sprint. SAFe's integration and testing are often batched and centralized toward the end of the PI.",
        },
        {
          question: "Which framework appeals more to executives seeking control, and which appeals more to practitioners seeking efficiency?",
          answer:
            "**SAFe** appeals to executives seeking high management control and predictable structure. **Nexus** appeals to practitioners seeking efficiency, low overhead, and empowered, self-managing teams.",
        },
      ]}
    />
    </>
  );
}

export default memo(SafeVsNexus);
