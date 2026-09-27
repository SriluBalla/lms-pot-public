import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function BureaucraticCICDPipe() {
    return (
        <>
            <CourseContent
                heading="The Bureaucratic CI/CD Pipe"
                id="bureaucratic-cicd-pipe"
            >
                <section aria-labelledby="bureaucratic-cicd-pipe">
                    <h3>The Agile Concept: Continuous Delivery</h3>
                    <p>
                        Agile teams must maintain a steady, rapid pace of delivery. Modern DevOps practices, like Continuous Integration (CI) and Continuous Delivery (CD), automate the process of building, testing, and preparing software for release.
                    </p>
                    <p>
                        <strong>What Agile Intended:</strong> The principle is "Deliver working software frequently, from a couple of weeks to a couple of months, with a preference to the shorter timescale." Automation and frequent releases reduce risk and allow the product to respond quickly to market feedback.
                    </p>
                </section>
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/other-topics/agile-stories/CC-BureaucraticCICDPipe.png`}
                imageAlt="Automated pipeline connecting to a locked bureaucratic gate guarded by multiple approvers"
                heading="The Anti-Pattern: Manual Control at the Finish Line"
                colorClass="purple"
                id="manual-control-finish-line"
            >
                <section aria-labelledby="manual-control-finish-line">
                    <h3>The Anti-Pattern: Manual Control at the Finish Line</h3>
                    <p>
                        <strong>The Story (Elaborated):</strong> Apex Solutions implements a Continuous Integration/Continuous Delivery (CI/CD) pipeline, successfully automating the testing, building, and staging of code—a key DevOps/Agile tool.
                    </p>
                    <p>
                        However, the organization refuses to automate the final deployment step. Every release must still go through a <strong>two-day manual sign-off process</strong> involving four separate department heads (Legal, Marketing, Security, and Operations). These approvers, viewing their job as <strong>Gatekeepers</strong>, often reject the release due to minor, non-critical issues or simply due to slow email response times.
                    </p>
                    <p>
                        The product that was ready to ship in minutes is now delayed by two or more days, making the organization just as slow to market as before they adopted CI/CD.
                    </p>

                    <Callout type="warning" title="The Failure and Principles Betrayed">
                        This scenario adopts the tool without the necessary cultural change:
                        <ul>
                            <li>
                                <strong>Principle Betrayed:</strong> The principle <strong>"Deliver working software frequently"</strong> is strangled by bureaucracy.
                            </li>
                            <li>
                                <strong>The Goal Lost:</strong> The organization retains a manual, risk-averse <strong>command-and-control gate</strong> at the very end of the automated process. The organization trusts the automation to build the code, but not to deliver it.
                            </li>
                        </ul>
                        By clinging to manual sign-off steps, the company ensures that the product cannot respond to market feedback quickly, making the entire "Agile" development process largely pointless.
                    </Callout>
                </section>
            </CourseContent>

            <PrsnUttar
                heading="Q&A: The CI/CD Pipe"
                id="cicd-pipe-qacontent"
                qaPairs={[
                    {
                        question: "What is the purpose of automating deployment in a CI/CD pipeline?",
                        answer:
                            <>Automation makes deployment fast, repeatable, and low-risk. It removes human error and supports the principle of delivering working software *frequently*.</>,
                    },
                    {
                        question: "What is the key cultural change missing in this scenario?",
                        answer:
                            <>The missing change is shifting from a <strong>Gatekeeper</strong> culture (where departments veto work) to a <strong>Collaborator</strong> culture (where departments provide automated checks and work with the team to enable fast delivery).</>,
                    },
                    {
                        question: "How should a healthy organization handle regulatory or security approval in a CD pipeline?",
                        answer:
                            <>Approval should be <strong>automated and integrated</strong> into the pipeline itself (e.g., automated security scans, compliance checks). Any remaining mandatory sign-off should be limited to minutes or hours, not days.</>,
                    },
                    {
                        question: "What is the primary commercial suffering caused by this delay?",
                        answer:
                            <>The product loses its ability to <strong>respond quickly to the market</strong>. If a critical competitor launch happens, the team can't push an immediate counter-update until bureaucracy is served.</>,
                    },
                ]}
            />
        </>
    );
}

export default memo(BureaucraticCICDPipe);