import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroHeading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function OrderOfExecution() {
    return (
        <>
            
            <HeroHeading
                heading="The Order of Execution"
                headingLevel="h1"
                id="order-of-execution-head"
            />

            <CourseContent
                imageSrc={`images/lms/checkcase/elements/OrderOfExecution.png`}
                imageAlt="Order of Execution"
                heading="The Strategy of Path Optimization"
                id="sorting-strategy-head"
            >
                <p>
                    In a <strong>Product Owner in Test</strong> framework, the Order of Execution is not an administrative suggestion—it is a <strong>Core Element</strong>. It transforms a collection of isolated checks into a <strong>Functional Journey</strong>. By defining the sequence, you ensure the application moves through its lifecycle logically, where the success of one check establishes the <strong>Product Truth</strong> for the next.
                </p>
                <p>
                    This strategy is known as <strong>Path Optimization</strong>. The goal is to mirror actual user behavior, maximizing coverage while eliminating "Test Bloat" by leveraging existing states rather than re-verifying redundant setups.
                </p>
            </CourseContent>

            <CourseContent
                heading="The Purpose: Creating a Functional Narrative"
                headingLevel="h3"
                id="functional-narrative"
            >
                <p>
                    Organizing Check Cases chronologically creates a "Functional Narrative" with two major benefits:
                </p>

                <ul className="bullet-no">
                    <li>
                        <strong>Reduced Cognitive Load:</strong> The executor (human or machine) follows a logical flow without the friction of "jumping" between unrelated modules.
                    </li>
                    <li>
                        <strong>Built-in Data Continuity:</strong> When sorted correctly, the "Expected Result" of Case 01 (e.g., User Created) serves as the "Pre-requisite" for Case 02 (e.g., User Login), minimizing fresh data setup requirements.
                    </li>
                </ul>
            </CourseContent>



            <HeroTable
                heading="Sorting Strategy: Dos and Avoids"
                id="sorting-dos-avoids"
                colorClass="lite-blue-r"
                headers={["The Goal (Dos)", "The Chaos (Avoids)"]}
                accessors={["dos", "avoids"]}
                rows={[
                    {
                        dos: "Mirror the User Journey (e.g., Register > Login > Profile).",
                        avoids: "Default Alphabetical Sorting (separates linked features).",
                    },
                    {
                        dos: "Use Numbered Prefixes (001, 002) for stable sequencing.",
                        avoids: "Placing 'Cleanup' or 'Delete' actions before 'Usage' actions.",
                    },
                    {
                        dos: "Sort by State Dependency (Build the data, then use it).",
                        avoids: "Hard-coding environment-specific needs into the functional sort.",
                    },
                    {
                        dos: "Group by Module to maintain executor context.",
                        avoids: "Fragmented logic that requires frequent context-switching.",
                    },
                ]}
            />

            <CourseContent
                heading="Sorting Mechanisms & Workarounds"
                id="sorting-mechanisms"
            >
                <p>
                    When a Learning Management System (LMS) lacks native sorting tools, the POT must implement a manual convention to maintain the <strong>Source of Truth</strong>. This can be achieved through internal naming conventions or external mapping in a Confluence table.
                </p>
            </CourseContent>

            <HeroTable
                heading="Execution Sorting Workarounds"
                id="sorting-workarounds-table"
                colorClass="course-color"
                headers={["Alternative", "How it Works"]}
                accessors={["alt", "how"]}
                rows={[
                    {
                        alt: "The Confluence Map",
                        how: "Maintain a Master Table in Wiki/Confluence. Use the LMS only to mark status.",
                    },
                    {
                        alt: "Hierarchical Numbering",
                        how: "Use 'Module: 01.01'. This allows for inserting new checks without massive re-numbering.",
                    },
                    {
                        alt: "The Master Data Link",
                        how: "The Master Data Document explicitly lists cases in their required execution order.",
                    },
                ]}
            />

            <CourseContent
                heading="The Exceptions: When the Order Breaks"
                id="sorting-exceptions"
            >
                <p>
                    While a logical flow is the standard for <strong>Max Coverage</strong>, every Check Case must still support <strong>Standalone Execution</strong> for specific scenarios:
                </p>

                <ul>
                    <li>
                        <strong>Hotfix Verification:</strong> Jumping straight to specific logic to verify a fix immediately.
                    </li>
                    <li>
                        <strong>Smoke Test Suites:</strong> A "Greatest Hits" list for rapid, high-level feedback across modules.
                    </li>
                    <li>
                        <strong>Parallel Automation:</strong> In automated cycles, tests must be 100% independent with dedicated SQL setups.
                    </li>
                </ul>
                <Callout type="warning" title="Pro-Tip for Path Optimization" compact>
                    Always architect your sorting so that "Yesterday's Pass" becomes "Today's Setup." This is the key to maintaining a high-speed execution cycle.
                </Callout>
            </CourseContent>

            <CourseContent
                colorClass="course-color"
                heading="🔑 Conclusion"
                id="order-conclusion"
            >
                <p>
                    Sorting is not a clerical task; it is a <strong>Path Optimization</strong> strategy. By elevating the Order of Execution to a Core Element, you validate the product through its natural lifecycle—maximizing coverage while minimizing the burden of redundant setup.
                </p>
            </CourseContent>

            <PrsnUttar
                heading="Order of Execution Q&A"
                id="qa-order-execution"
                qaPairs={[
                    {
                        question: "Why is the Order considered a 'Core Element'?",
                        answer: "Because it defines the System State. Without the order, executors waste time on setup. With it, 'Yesterday's Pass' is 'Today's Setup'."
                    },
                    {
                        question: "Does sorting help with Automation?",
                        answer: "Yes. It provides the exact blueprint for execution logic and defines the dependencies between scripts."
                    },
                    {
                        question: "What if the alphabetical sort is the only option?",
                        answer: "Use Numbered Prefixes in the title (e.g., 01_Login, 02_Dashboard) to force the system to respect your functional journey."
                    },
                    {
                        question: "How does sorting impact the Master Data Document?",
                        answer: "The order tells the POT when specific data is created, allowing the Master Data to stay 'Fresh' for every dependent check."
                    }
                ]}
            />
        </>
    );
}

export default memo(OrderOfExecution);