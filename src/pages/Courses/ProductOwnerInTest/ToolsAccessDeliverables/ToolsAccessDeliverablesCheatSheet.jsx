import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import PrsnUttar from "@components/Course/PrsnUttar";

function ToolsAccessDeliverablesCheatSheet() {
    const reviewQaPairs = [
        {
            question:
                "Why does granting direct database write and repository access accelerate engineering velocity?",
            answer:
                "It eliminates repetitive support bottlenecks. In traditional setups, testers constantly interrupt developers or database administrators to request test data setup, reset credentials, or inspect backend persistence. An enabled POT sets up data independently, investigates issues down to the database and API layer, and provides complete diagnostic evidence upfront.",
        },
        {
            question:
                "What is the single most critical authoring rule for building durable testing artifacts?",
            answer:
                "Decoupling procedural logic from underlying data. Check Cases must document permanent, observable system behaviors, while volatile accounts, passwords, and configurations remain isolated in centralized wikis. This ensures testing documentation survives continuous environment, configuration, and sprint churn.",
        },
        {
            question:
                "How do living Check Cases transform the relationship between testing and product development?",
            answer:
                "Check Cases shift testing from a disposable, reactive verification chore into the authoritative functional blueprint of the entire product. Instead of relying on fragmented requirements documents or tribal memory, the entire organization references the Check Case library to understand how the software actually behaves in runtime reality.",
        },
        {
            question:
                "How does diagnostic issue logging prevent tickets from becoming adversarial disputes?",
            answer:
                "Arguments occur when tickets contain vague opinions and surface symptoms like 'button does not work.' When an issue includes the exact cURL request, the HTTP 500 response payload, the browser stack trace, and the database snapshot, the issue is an undeniable empirical fact. Engineering focuses immediately on the fix rather than debating requirements.",
        },
    ];

    return (
        <>
            <PrintButton
                target="#cheat-tools-access-deliverables"
                label="🖨 Print Tools, Access & Deliverables Cheat Sheet"
            />

            <article className="pcs-content" id="cheat-tools-access-deliverables">
                <Heading
                    id="cheatsheet-heading"
                    heading="Tools, Access & Deliverables: Cheat Sheet"
                    headingLevel="h3"
                />

                <Callout type="tip" id="cheatsheet-summary">
                    <strong>Practitioner Reference:</strong> Operational blueprint outlining the organizational enablement required for Product Owner in Test success and the concrete, living artifacts delivered back to the engineering team.
                </Callout>

                <CourseContent
                    id="cheat-core-takeaways"
                    heading="The Core Enablement & Deliverable Rules"
                    headingLevel="h4"
                    colorClass="lite-blue-r"
                >
                    <p>
                        <strong>Secure Whole-Product Access:</strong> Never test as a surface-level visitor. Secure dedicated runtime instances, direct SQL read and write permissions, repository visibility, and an architectural walkthrough before deep exploration begins.
                    </p>
                    <p>
                        <strong>Decouple Data from Steps:</strong> Test steps document universal system behavior. Keep accounts, passwords, environment URLs, and seed configurations isolated inside centralized wikis and SQL seed scripts.
                    </p>
                    <p>
                        <strong>Author Check Cases as Living Blueprints:</strong> Replace disposable Jira test tickets with permanent Check Cases built with Type-First syntax, breadcrumb navigation, and multi-tier (UI, API, DB) assertions that anyone can execute without guidance.
                    </p>
                    <p>
                        <strong>Log Issues as Opportunities to Improve:</strong> Reframing defects as opportunities to improve system architecture. Include full-stack telemetry exact steps, network payloads, console logs, and database records so the root cause is crystal clear.
                    </p>
                </CourseContent>

                <PrsnUttar
                    id="cheatsheet-review-qa"
                    heading="Tools Access Deliverables"
                    headingLevel="h3"
                    qaPairs={reviewQaPairs}
                />
            </article>
        </>
    );
}

export default memo(ToolsAccessDeliverablesCheatSheet);