import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SdlcIntro() {
  return (
    <>
      <Heading
        heading="🏗️ SDLC Models and Stages"
        headingLevel="h1"
        id="access-heading"
        dataTestId="sdlc-heading"
      />

      <CourseContent
        id="sdlc-intro"
        dataTestId="sdlc-intro"
      >
        <p data-testid="sdlc-intro-paragraph">
          The world runs on software, but behind every successful app, website, or operating system lies a disciplined, structured process known as the Software Development Life Cycle (SDLC). The SDLC is the essential blueprint that guides a project from an initial idea to a polished, functional product, ensuring that development is not only efficient but also aligned with customer needs and business goals. For newcomers, understanding the SDLC is the first step toward understanding the complex, collaborative nature of software creation.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Enduring Evolution of the SDLC"
        id="sdlc-evolution"
        data-testId="sdlc-evolution"
      >
        <p data-testid="sdlc-evolution-lead">
          The Software Development Life Cycle (SDLC) is arguably the most crucial conceptual tool in software engineering, providing the necessary structure to manage the complexity of transforming abstract needs into concrete, functional systems.
        </p>

        <p data-testid="sdlc-evolution-quote">
          Rather than being a single methodology, the SDLC is an overarching framework of processes that define the creation, maintenance, and eventual retirement of a software product. Its evolution over the past six decades reflects the industry’s perpetual struggle to build high-quality software faster and more reliably in the face of ever-changing technology and requirements.
        </p>

      </CourseContent>

      <CourseContent
        id="sdlc-genesis-misconception"
        heading="The Genesis and the Great Misconception"
        headingLevel="h4"
        dataTestId="sdlc-genesis-misconception"
      >
        <p>
          The concept of a structured development process emerged as IT teams in the 1960s began working on large-scale management information systems. The formalized model most people associate with the SDLC, the Waterfall Model, was first described in a 1970 paper by Winston W. Royce.
        </p>
        <p><strong>The Insightful Misconception:</strong> Perhaps the most surprising and interesting fact is what people get wrong about Waterfall. Royce, in his original 1970 paper, did not propose Waterfall as a good idea. He presented the rigid, sequential, "do-each-step-once" flow as a flawed, risky, and failure-prone approach and immediately followed it up with recommended improvements, including feedback loops and iteration. Despite his explicit warnings, the simplified linear diagram of the sequential flow was adopted—particularly by government and large regulated organizations—as the standard practice for decades. This resulted in the famous "river of no return" analogy, where issues discovered late were catastrophically expensive to fix.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Quick Reference: SDLC Fundamentals & History"
        id="cheatsheet-qacontent"
        qaPairs={[
          {
            question: "What exactly is the Software Development Life Cycle (SDLC)?",
            answer: <>
              The SDLC is the essential, disciplined blueprint that guides a software project from its initial idea (concept) through all phases of creation, maintenance, and eventual retirement. It's not a single method, but an overarching framework of processes designed to ensure development is efficient, structured, and aligned with user and business goals. It breaks down the complex task of building software into manageable, measurable phases.
            </>,
          },
          {
            question: "Why is the SDLC so important for building software?",
            answer: <>
              The SDLC is crucial because it provides a structured approach to managing the complexity of software development.
              "It provides <strong>structure and predictability</strong> by breaking complexity into smaller steps. It ensures <strong>stakeholder alignment</strong> by defining clear checkpoints and deliverables. Most importantly, it is a key <strong>risk management</strong> tool, proactively mandating activities (like testing and design) to reduce the likelihood of catastrophic failure during development.</>,
          },
          {
            question: "Where did the concept of a structured development process come from?",
            answer: <>
              The concept emerged in the 1960s as IT teams began working on large-scale management information systems. The most formalized early model, the Waterfall Model, was first described in a 1970 paper by Winston W. Royce.</>,
          },
          {
            question: "What is the biggest <strong>misconception</strong> about the original Waterfall Model?",
            answer: <>
              "The greatest misconception is that its creator, Winston W. Royce, proposed the rigid, sequential, <strong>'do-each-step-once'</strong>  flow as a <strong>good practice</strong>. He actually presented that rigid flow as a fundamentally flawed, high-risk approach. In his same paper, he immediately recommended improvements, including <strong>feedback loops and iteration</strong>, to avoid the expensive failures that occur when issues are only discovered late in the testing phase. Unfortunately, the simple, linear diagram was widely adopted despite his warnings.</>,
          },
          {
            question: <>What is the <strong>'river of no return'</strong> analogy often associated with Waterfall?</>,
            answer:
              <>It refers to the model's fundamental weakness: once a phase (like Requirements or Design) is 'completed' and signed off, returning to it is extremely costly and difficult, like trying to swim back up a waterfall. This is because errors or misunderstood requirements are usually only discovered late in the Testing phase, when they are catastrophically expensive to fix.</>,
          },

        ]}
      />
      <CourseContent
        imageSrc={`images/lms/other-topics/sdlc/CC-SDLCTimeline.png`}
        imageAlt="Six Decades SDLC Timeline"
        heading="Six Decades of Evolution"
        id="sdlc-six-decades"
        dataTestId="sdlc-six-decades"
      >
        <p>
          <strong>The history of the SDLC is the history of risk mitigation</strong>, driven by the failures of the monolithic Waterfall approach.
        </p>

        <ul>
          <li>
            <strong>1970s - 1980s — Reaction and Formalization:</strong> The inherent risks of Waterfall spurred alternatives. The Iterative Model and Prototyping emerged, recognizing that building software is a learning process. The Spiral Model (Barry Boehm, 1986) made risk analysis the central activity of each cycle.
          </li>
          <li>
            <strong>1990s — Speed and Adaptability:</strong> As the internet and commercial software accelerated, rigidity became a competitive disadvantage. Methodologies like Rapid Application Development (RAD) prioritized speed, user involvement, and building functional prototypes over exhaustive documentation.
          </li>
          <li>
            <strong>The New Millennium — The Agile Revolution (2001):</strong> The Agile Manifesto emphasized working software, customer collaboration, and responding to change. Frameworks like Scrum and Kanban delivered value incrementally in short sprints.
          </li>
          <li>
            <strong>Today — The Continuous SDLC (DevOps):</strong> DevOps automates the delivery pipeline (CI/CD), embedding quality from commit to deployment and blurring development and maintenance phases.
          </li>
        </ul>

        <p>
          <em>Summary:</em> The SDLC has evolved from heavyweight, plan-driven models to lightweight, feedback-driven practices that emphasize speed, customer value, and continuous improvement.
        </p>
      </CourseContent>

      <HeroTable
        heading="The Execution: Major SDLC Models"
        headingLevel="h2"
        id="sdlc-models-table"
        headers={["Model", "Flow Structure", "Core Focus", "Ideal Project Use Case"]}
        accessors={["model", "flow", "focus", "usecase"]}
        rows={[
          {
            model: <><strong>Waterfall</strong></>,
            flow: "Linear, Sequential",
            focus: "Comprehensive upfront planning and documentation.",
            usecase: "Small, simple projects with 100% fixed requirements (e.g., specific hardware firmware).",
          },
          {
            model: <><strong>Spiral</strong></>,
            flow: "Iterative, Cyclical",
            focus: "Risk management and detailed analysis at every stage.",
            usecase: "Large, complex, mission-critical projects where risk is the primary concern (e.g., defense systems).",
          },
          {
            model: <><strong>Agile</strong></>,
            flow: "Iterative, Incremental",
            focus: "Customer collaboration and rapid response to change.",
            usecase: "Projects with high uncertainty, evolving requirements, and fast market feedback cycles.",
          },
          {
            model: <><strong>DevOps</strong></>,
            flow: "Continuous (CI/CD)",
            focus: "Automation and cultural collaboration between Development and Operations.",
            usecase: "Modern software that requires frequent, reliable deployments and high uptime (e.g., SaaS platforms).",
          },
        ]}
      />

      <PrsnUttar
        heading="Quick Reference: Six Decades of SDLC Evolution"
        id="cheatsheet-sdlc-timeline"
        qaPairs={[
          {
            question: "What was the main driver for changing the Waterfall Model?",
            answer: <>
              The main driver was <strong>risk mitigation</strong>. The monolithic Waterfall approach created high risk because issues were discovered too late, making fixes catastrophically expensive. The evolution of the SDLC is essentially a history of finding ways to discover and address risks much earlier in the cycle.</>,
          },
          {
            question: "What key models emerged in the 1970s and 1980s as alternatives to Waterfall?",
            answer: <>
              The <strong>Iterative Model</strong> and <strong>Prototyping</strong> emerged, acknowledging that building software is a learning process. Most notably, the <strong>Spiral Model</strong> (introduced by Barry Boehm in 1986) was created to explicitly make <strong>risk analysis</strong> the central activity of every development cycle, contrasting sharply with the plan-driven nature of Waterfall.</>,
          },
          {
            question: "How did the 1990s and the rise of the internet change SDLC thinking?",
            answer: <>
              The speed of the internet and commercial software made rigidity a severe competitive disadvantage. The focus shifted to <strong>Speed and Adaptability</strong>. Methodologies like <strong>Rapid Application Development (RAD)</strong> prioritized quick delivery, high user involvement, and building functional prototypes over producing exhaustive documentation.</>,
          },
          {
            question: "What core principles did the Agile Revolution introduce in the new millennium (2001)?",
            answer: <>
              The Agile Revolution shifted the focus away from plan-driven methods to feedback-driven ones. The core principles emphasized <strong>working software, customer collaboration, and responding to change</strong> over strict planning. Frameworks like Scrum and Kanban enabled teams to deliver value incrementally in short cycles called sprints. </>
          },
          {
            question: "What is the modern SDLC framework, and how does it change the process?",
            answer: <>
              The modern framework is the <strong>Continuous SDLC</strong>, powered by <strong>DevOps</strong>. DevOps focuses on <strong>automation</strong> across the entire delivery pipeline (CI/CD), which blurs the traditional line between 'Development' and 'Maintenance.' This approach 'shifts left,' embedding quality and testing from the moment code is committed, ensuring continuous improvement and delivery.</>,
          },
        ]}
      />
      <CourseContent
        id="sdlc-integrated-modern-view"
        heading="The Integrated SDLC: A Modern View"
        headingLevel="h3"
        dataTestId="sdlc-integrated"
      >
        <p data-testid="sdlc-integrated-lead">
          Today, the SDLC is rarely a pure, single model. Modern practice blends methodologies, often using an Agile framework accelerated by a DevOps pipeline.
        </p>

        <h4>Agile and Incremental Delivery</h4>
        <p>
          Agile frameworks (like Scrum and Kanban) break the project into short, time-boxed increments called sprints. The core work phases of the SDLC (Design, Implement, Test) are repeated multiple times.
        </p>
        <p>
          <strong>Benefit:</strong> This iterative approach ensures that working software is delivered frequently, allowing the team to gather real-world user feedback and pivot quickly, thereby minimizing the risk of building the wrong product.
        </p>

        <h4>The Continuous SDLC (DevOps)</h4>
        <p>
          DevOps is the accelerator for the modern SDLC. It connects the development side with the operations side through automation, enabling Continuous Integration (CI) and Continuous Delivery (CD).
        </p>
        <ul>
          <li>
            <strong>CI/CD Pipeline:</strong> Developers frequently merge code (CI) which automatically triggers builds, tests, and deployment to staging/production (CD). This effectively "shifts left," embedding quality, testing, and security checks earlier into the development phase.
          </li>
          <li>
            <strong>Impact:</strong> DevOps blurs the line between the traditional "Development" phase and the "Maintenance" phase, transforming the SDLC from a linear journey into an infinite loop of continuous improvement and delivery.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="sdlc-human-element"
        heading="The Human Element: Teams and Collaboration"
        headingLevel="h3"
        dataTestId="sdlc-human-element"
      >
        <p data-testid="sdlc-human-element-lead">
          No SDLC model works without the right roles and culture. In modern Agile and DevOps environments, the emphasis is on the cross-functional team, which includes all skills needed (developers, QA, design, operations) to deliver value end-to-end.
        </p>

        <p>
          <strong>Key Roles:</strong>
        </p>

        <ul>
          <li><strong>Product Owner (PO):</strong> The voice of the customer; owns the product vision and prioritizes the backlog.</li>
          <li><strong>Scrum Master:</strong> A coach and facilitator who helps the team adhere to Agile principles and removes organizational blockers.</li>
          <li><strong>Development Team:</strong> Responsible for executing the work, designing the solution, and ensuring quality.</li>
        </ul>

        <p data-testid="sdlc-human-element-challenge"><strong>The greatest challenge:</strong> The greatest challenge in the SDLC today is not technical complexity but cultural misapplication, where rigid management attempts to force the linear thinking of Waterfall onto the flexible structure of Agile, leading to the failures seen in "Agile Theater."</p>
      </CourseContent>

      <CourseContent
        id="sdlc-conclusion"
        heading="Conclusion: The Governing Framework"
        dataTestId="sdlc-conclusion"
      >
        <p data-testid="sdlc-conclusion-lead">
          The SDLC, in its modern form, is a project governance tool that provides four critical benefits:
        </p>

        <ul data-testid="sdlc-conclusion-list">
          <li><strong>Structure and Predictability:</strong> Breaking down complexity into manageable steps.</li>
          <li><strong>Stakeholder Alignment:</strong> Ensuring clear expectations and deliverables.</li>
          <li><strong>Risk Management:</strong> Proactively identifying and addressing potential failures early.</li>
          <li><strong>Efficiency and Quality:</strong> Enforcing quality gates and maximizing maintainable code.</li>
        </ul>

        <p data-testid="sdlc-conclusion-final">
          The choice of model is determined by the project's unique characteristics. Ultimately, the success of the SDLC rests not on the specific model's diagrams, but on the cultural commitment to its underlying values: <strong>transparency, collaboration, and continuous improvement</strong>.
        </p>
      </CourseContent>

      <HeroTable
        heading="🔄 SDLC popular Models: Waterfall vs. Agile"
        id="sdlc-waterfall-agile-table"
        colorClass="lite-blue-r"
        headers={["Aspect", "Waterfall Model", "Agile Model"]}
        accessors={["aspect", "waterfall", "agile"]}
        rows={[
          {
            aspect: "Philosophy",
            waterfall: "Sequential and rigid. A project is viewed as a single stream flowing downwards.",
            agile: "Iterative and flexible. A project is a series of repeating cycles (sprints/iterations).",
          },
          {
            aspect: "Requirements",
            waterfall: "Comprehensive and fixed from the start. All requirements are gathered up-front.",
            agile: "Evolving and flexible. Requirements can be added or modified throughout the project.",
          },
          {
            aspect: "Customer Involvement",
            waterfall: "Low. Primarily involved at the beginning (requirements) and the end (acceptance).",
            agile: "High. Continuous collaboration and frequent feedback loops (e.g., sprint reviews).",
          },
          {
            aspect: "Risk Handling",
            waterfall: "High risk due to testing occurring only at the end. Major issues are discovered late.",
            agile: "Lower risk as issues are identified and addressed early in each iteration.",
          },
          {
            aspect: "Product Delivery",
            waterfall: "Single delivery at the very end of the project.",
            agile: "Incremental delivery of working software in short cycles (e.g., every 2-4 weeks).",
          },
          {
            aspect: "Project Size",
            waterfall: "Best suited for small, well-defined projects where requirements are stable.",
            agile: "Best suited for large, complex projects with changing requirements and high uncertainty.",
          },
          {
            aspect: "Key Roles",
            waterfall: "Project Manager, System Analyst, Developers, Testers.",
            agile: "Product Owner, Scrum Master/Agile Coach, Development Team.",
          },
        ]}
      />
      <PrsnUttar
        heading="Quick Reference: Modern SDLC, DevOps, and Key Models"
        id="cheatsheet-modern-sdlc"
        qaPairs={[
          {
            question: "How is the SDLC implemented in most modern companies?",
            answer: <>"Today's SDLC is rarely a pure, single model. Modern practice uses an <strong>integrated approach</strong>, primarily blending the iterative nature of an <strong>Agile framework</strong> (like Scrum or Kanban) with the automation and continuous flow of a <strong>DevOps pipeline</strong>."</>,

          },
          {
            question: "What is 'Agile and Incremental Delivery' and what is its main benefit?",
            answer: <> It's the core methodology where the project is broken into short, time-boxed increments called <strong>sprints</strong> (usually 2-4 weeks). The core phases (Design, Implement, Test) are repeated multiple times. <br />The main benefit is <strong>minimizing the risk of building the wrong product</strong>. By delivering working software frequently, the team gathers real-world user feedback and can pivot quickly.</>,
          },
          {
            question: "What is the role of DevOps in the SDLC, and what does 'shift left' mean?",
            answer: <>"<strong>DevOps is the accelerator</strong> for the modern SDLC, connecting Development with Operations through automation (CI/CD). <br /><br /><strong>'Shift left'</strong> means embedding quality, testing, and security checks <strong>earlier</strong> into the development phase (e.g., testing automatically upon code merge), rather than leaving them until the end. This transforms the SDLC from a linear journey into an <strong>infinite loop</strong> of continuous improvement."</>,
          },
          {
            question: "What are the three most important roles in a modern Agile/DevOps team?",
            answer: <>
              "In modern cross-functional teams, the key roles are: <br /><ul><li><strong>Product Owner (PO):</strong> The voice of the customer; owns the product vision and prioritizes the backlog.</li><li><strong>Scrum Master:</strong> A coach who helps the team follow Agile principles and removes organizational blockers.</li><li><strong>Development Team:</strong> Responsible for executing the work, designing the solution, and ensuring quality end-to-end.</li></ul> </>,
          },
          {
            question: "What is the main challenge teams face when adopting Agile/SDLC today?",
            answer: <>
              "The greatest challenge is not technical but <strong>cultural misapplication</strong>, often called <strong>'Agile Theater.'</strong> This occurs when rigid management attempts to force the linear, command-and-control thinking of Waterfall onto the flexible, collaborative structure of Agile, preventing the teams from realizing the true benefits of adaptation and frequent feedback.</>,
          },
          {
            question: "What is the key difference in philosophy between Waterfall and Agile?",
            answer: <>
              "<strong>Waterfall:</strong> Sequential and rigid. It assumes requirements are fixed and flows like a single stream downwards. <br /><strong>Agile:</strong> Iterative and flexible. It assumes requirements are evolving and works in a series of repeating cycles (sprints), prioritizing <strong>responding to change</strong> over strict planning.</>,
          },
        ]}
      />

    </>
  );
}

export default memo(SdlcIntro);
