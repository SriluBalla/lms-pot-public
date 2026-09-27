import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function NavigationSteps() {
    return (
        <>
            <CourseContent
                heading="Navigation: The Validated Path"
                headingLevel="h1"
                colorClass="head-color"
                id="nav-steps-head"
            >

            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/checkcase/steps/NavSteps.png`}
                imageAlt="Why navigation is written differently in check cases"
                heading="Why Navigation is Written Differently" 
                id="nav-philosophy">
                <p className="lead-text">
                    Navigation is the bridge to the <strong>Product Truth</strong>. In the POT architecture,
                    we separate the <em>movement</em> (the path) from the <em>action</em> (the contract)
                    to ensure speed, clarity, and precise failure reporting.
                </p>
                <p>
                    Traditional testing often creates "Step Bloat" by treating every click as a critical test point.
                    The POT approach treats navigation as <strong>setup noise</strong>—essential movement that
                    needs validation but shouldn't distract from the core functional logic.
                </p>

                <section className="grid-2">
                    <div>
                        <h4>The Strategy of 'Blocked' vs. 'Failed'</h4>
                        <ul>
                            <li><strong>Blocked:</strong> If navigation fails, the environment or path is unstable. The feature itself hasn't failed; we simply couldn't reach it.</li>
                            <li><strong>Failed:</strong> If an Action step fails, the functional logic of the feature—the Product Truth—is broken.</li>
                        </ul>
                    </div>
                </section>
            </CourseContent>

            <HeroTable
                heading="Navigation Dos and Don'ts"
                id="nav-dos-donts"
                colorClass="lite-blue-r"
                headers={["Feature", "✅ Do (The POT Standard)", "❌ Don't (The Intent Trap)"]}
                accessors={["feature", "do", "dont"]}
                rows={[
                    {
                        feature: "Hierarchy",
                        do: "Identify navigation as setup/background movement.",
                        dont: "Mix simple clicks with critical functional actions.",
                    },
                    {
                        feature: "Syntax",
                        do: "Use Breadcrumbs (Menu > Sub-menu) for speed.",
                        dont: "Use vague directions ('Go to the profile area').",
                    },
                    {
                        feature: "Verification",
                        do: "Include an Integrated Result (=>) for the landing.",
                        dont: "Assume the page loaded without a visual check.",
                    },
                    {
                        feature: "Data",
                        do: "Reference Master Data for URLs and Logins.",
                        dont: "Hardcode environment-specific URLs in the path.",
                    },
                ]}
            />

            <CourseContent
                colorClass="course-color"
                heading="10 Examples: The Validated Path"
                id="nav-examples"
            >
                <p>
                    Regardless of your chosen format, every navigation path must end with a
                    <strong> verification of the Test Point</strong> using the <code>=&gt;</code> symbol.
                </p>

                <Callout type="tip" title="The Landing Rule" compact>
                    A navigation sequence is incomplete until you verify the landing. Always end your path
                    with a result (<strong>=&gt;</strong>) that confirms the application is in the correct
                    state to begin the <strong>Action Steps</strong>.
                </Callout>
            </CourseContent>


            <HeroTable
                heading="10 Examples: Navigation Paths with Landings"
                id="nav-examples-table"
                colorClass="course-color"
                headers={["#", "Navigation Path (The Movement)", "Landing Verification (The Result)"]}
                accessors={["id", "path", "landing"]}
                rows={[
                    {
                        id: (1),
                        path: (<>Login as <strong>Admin</strong> &gt; <strong>Sidebar</strong> &gt; <strong>Users</strong> &gt;<strong>User List</strong></>),
                        landing: (<>Page loads; <strong>Search</strong> field and <strong>User Table</strong> are visible.</>),
                    },
                    {
                        id: (2),
                        path: (<>From <strong>Dashboard</strong> &gt; <strong>Account Settings</strong> &gt; <strong>Billing & Invoices</strong></>),
                        landing: (<>Page loads; <strong>Current Plan</strong> details render; <strong>Edit Billing</strong> button is active.</>),
                    },
                    {
                        id: (3),
                        path: (<>Navigate to <strong>Control Panel</strong> &gt; <strong>Security</strong> &gt; <strong>Role Permissions</strong></>),
                        landing: (<>Page loads; <strong>Permission Matrix</strong> loads for the <strong>Super Admin</strong> role.</>),
                    },
                    {
                        id: (4),
                        path: (<>From <strong>Home</strong> &gt; <strong>Categories</strong> &gt; <strong>Electronics</strong> &gt; <strong>Laptops</strong></>),
                        landing: (<>Page loads; <strong>Filter Sidebar</strong> appears; <strong>Results count</strong> &gt; 0.</>),
                    },
                    {
                        id: (5),
                        path: (<>Login as <strong>Employee</strong> &gt; <strong>Time Off</strong> &gt; <strong>Request History</strong></>),
                        landing: (<>Page loads; <strong>Leave Balance</strong> widget displays current accruals.</>),
                    },
                    {
                        id: (6),
                        path: (<>Navigate to <strong>Developer Tools</strong> &gt; <strong>Webhooks</strong> &gt; <strong>Outgoing Logs</strong></>),
                        landing: (<>Page loads; <strong>Success/Failure Log</strong> table renders within 2 seconds.</>),
                    },
                    {
                        id: (7),
                        path: (<>From <strong>Workspaces</strong> &gt; Select <strong>Project: Phoenix</strong> &gt; <strong>Sprint Board</strong></>),
                        landing: (<>Page loads; <strong>Kanban Columns</strong> (To Do, Doing, Done) are visible.</>),
                    },
                    {
                        id: (8),
                        path: (<>Navigate to <strong>Support Desk</strong> &gt; <strong>Open Tickets</strong> &gt; <strong>Priority: High</strong></>),
                        landing: (<>Page loads; List filters to show only <strong>Urgent</strong> status records.</>),
                    },
                    {
                        id: (9),
                        path: (<>From <strong>Warehouse</strong> &gt; <strong>Stock Levels</strong> &gt; <strong>Low Stock Alert</strong></>),
                        landing: (<>Page loads; <strong>SKU List</strong> renders with items highlighted in <strong>Yellow</strong>.</>),
                    },
                    {
                        id: (10),
                        path: (<>Login as <strong>Developer</strong> &gt; <strong>Profile</strong> &gt; <strong>API Access</strong> &gt; <strong>Tokens</strong></>),
                        landing: (<>Page loads; <strong>Generate New Token</strong> modal is accessible.</>),
                    },

                ]}
            />

            <PrsnUttar
                heading="Navigation FAQ"
                id="qa-navigation-steps"
                qaPairs={[
                    {
                        question: "Why differentiate between Navigation and Action steps?",
                        answer: "It creates a functional hierarchy. Navigation is the 'how to get there' (setup), while Actions are the 'what we are checking' (contract). This helps automation engineers separate Page Objects from Assertions."
                    },
                    {
                        question: "What is the 'Blocked' vs. 'Failed' distinction?",
                        answer: "If you cannot reach the feature, the test is 'Blocked' (Environment/Path issue). If you reach the feature but it behaves incorrectly, the test is 'Failed' (Logic/Truth issue)."
                    },
                    {
                        question: "How much detail should a breadcrumb include?",
                        answer: "Provide a clear 'Functional Address' (e.g., Settings > Users > Permissions). Avoid describing mouse movements like 'Hover' or 'Scroll'—focus on the landmarks found in the UI."
                    },
                    {
                        question: "Should I include login steps in every check?",
                        answer: "Yes, if the login is part of the navigation path. If you follow Path Optimization (Order of Execution), you can assume the session is active from the previous check. Otherwise, start with the specific Role needed to reach the Test Point."
                    }
                ]}
            />
        </>
    );
}

export default memo(NavigationSteps);