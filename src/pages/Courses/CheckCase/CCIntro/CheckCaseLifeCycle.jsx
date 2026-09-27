import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function CheckCaseLifeCycle() {
    return (
        <>
            <CourseContent
                colorClass="head-color"
                heading="The Check Case Life Cycle"
                id="cc-lifecycle-heading"
                headingLevel="h1"
            > </CourseContent>

            <CourseContent
                imageSrc={`images/lms/checkcase/intro/CCLifeCycle.png`}
                imageAlt="The 5 Stages of the Check Case Life Cycle"
                id="check-case-lifecycle-section"
            >
                <p>
                    The life cycle transitions a feature from a state of development
                    volatility to a state of architectural permanence. By following this
                    loop, we ensure that documentation is never a "guess" and always a
                    reflection of the live system.
                </p>
            </CourseContent>

            <CourseContent
                heading="Explore: The Discovery"
                id="lifecycle-explore"
            >
                <p>
                    Before a single line of documentation is authored, the product is{" "}
                    <strong>inhabited</strong>. The POT investigates the code, interfaces,
                    databases, and environments to understand how the feature actually
                    behaves, rather than how it was intended to behave.
                </p>
                <ul>
                    <li>
                        <strong>The Goal:</strong> To identify the{" "}
                        <strong>Settled Threshold</strong>. This is the point where
                        development shifts end and behavior becomes the standard.
                    </li>
                    <li>
                        <strong>The Action:</strong> Testing is used as a tool for
                        discovery. We uncover the quirks, the API responses, and the
                        database triggers.
                    </li>
                </ul>
                <Callout type="warning" title="The Standard" compact>
                    We do not weigh the baby before it is born. Codifying a Check Case
                    before the Settled Threshold is reached is a waste of engineering
                    effort.
                </Callout>
            </CourseContent>

            <CourseContent
                heading="Design: The Architecture"
                id="lifecycle-design"
            >
                <p>
                    Once the behavior is settled, the Check Case is architected. This is
                    not the creation of a simple "to-do" list; it is the creation of a
                    structural asset.
                </p>
                <ul>
                    <li>
                        <strong>The Goal:</strong> <strong>Structural Integrity.</strong> You
                        are deciding where this new piece of the product fits into the total
                        map.
                    </li>
                    <li>
                        <strong>The Action:</strong> The CC is assigned a precise, objective
                        name and placed within a logical product hierarchy (e.g.,{" "}
                        <em>Finance &gt; Payments &gt; Gateways &gt; Stripe</em>).
                    </li>
                </ul>
                <Callout type="info" title="The Standard" compact>
                    A Check Case must have a "home." If you cannot find a logical place
                    for it in the existing hierarchy, your product map is incomplete.
                </Callout>
            </CourseContent>

            <CourseContent
                heading="Integrate: The Grounding"
                id="lifecycle-integrate"
            >
                <p>
                    An architectural drawing is useless if it isn't grounded in the site.
                    Integration moves the CC from a theoretical instruction to a{" "}
                    <strong>repeatable technical manual</strong>.
                </p>
                <ul>
                    <li>
                        <strong>The Goal:</strong> <strong>Absolute Repeatability.</strong>{" "}
                        The CC must be executable by any human or machine at any time.
                    </li>
                    <li>
                        <strong>The Action:</strong> The CC is grounded with specific test
                        data and justified environment info. Every prerequisite is backed by{" "}
                        <strong>Setup Queries</strong> (SQL or API) that explain exactly why
                        that data is required.
                    </li>
                </ul>
                <Callout type="danger" title="The Standard" compact>
                    No "magic" data. We do not assume a "user exists"; we provide the
                    query to find or create that user.
                </Callout>
            </CourseContent>

            <CourseContent
                heading="Revise & Map: The Refinement & Visualization"
                id="lifecycle-revise-map"
            >

                <p>
                    Software is living; therefore, documentation must breathe. This is the{" "}
                    <strong>"Gardening" phase</strong>, where the suite is protected from
                    Documentation Debt.
                </p>
                <ul>
                    <li>
                        <strong>The Goal:</strong> <strong>Maintenance of Truth.</strong> To
                        keep the suite lean, honest, and high-speed.
                    </li>
                    <li>
                        <strong>The Action:</strong> The application is constantly reviewed
                        to update, merge, or prune cases. If a feature is removed from the
                        product, the CC is deleted.
                    </li>
                </ul>
                <Callout type="tip" title="The Standard" compact>
                    If you aren't pruning, you are growing a forest of "Zombie TCs." We
                    garden to ensure the suite represents 100% of the live product—no
                    more, no less.
                </Callout>
            </CourseContent>

            <CourseContent
                heading="Map: The Visualization"
                id="lifecycle-map"
            >
                <p>
                    The final stage is the transition from individual artifacts to a{" "}
                    <strong>Bird’s-Eye View</strong>.
                </p>
                <ul>
                    <li>
                        <strong>The Goal:</strong> <strong>Total Transparency.</strong>{" "}
                        Providing the diagnostic power to identify health at a glance.
                    </li>
                    <li>
                        <strong>The Action:</strong> The hierarchy of pages, elements,
                        flows, and functions is visualized. This coordinate-based system
                        allows any stakeholder to see exactly what is protected.
                    </li>
                </ul>
                <Callout type="info" title="The Standard" compact>
                    The Map is the dashboard of the product. It is the final evidence that
                    the knowledge has been successfully preserved.
                </Callout>
            </CourseContent>

            <PrsnUttar
                heading="Expert Insights: The Life Cycle"
                id="lifecycle-qa"
                qaPairs={[
                    {
                        question: <>Why is 'Inhabiting' the feature so important?</>,
                        answer: (
                            <>
                                Because checking is binary, but exploring is human. You can't
                                write a high-precision protocol for a system you haven't lived
                                in yet. You are looking for where the volatility ends and the
                                reality begins.
                            </>
                        ),
                    },
                    {
                        question: <>Is the 'Revise' stage really necessary if the feature doesn't change?</>,
                        answer: (
                            <>
                                Yes. Revise is about <strong>'Gardening.'</strong> As the product grows, you might find that three separate Check Cases can be merged into one high-efficiency diagnostic flow. If you don't garden, you grow a forest of redundant documentation debt.
                            </>
                        ),
                    },
                    {
                        question: <>Why can't I just write my Check Cases during development to save time?</>,
                        answer: (
                            <>
                                Because engineering effort is expensive. If you write early, you spend 50% of your career fixing your own documentation instead of refining the product truth. We wait for the <strong>Settled Threshold</strong> because we don't document versions of features that might not survive the week.
                            </>
                        ),
                    },
                    {
                        question: <>Isn't writing 'Justified Data' queries overkill for every case?</>,
                        answer: (
                            <>
                                It's the only way to ensure <strong>Autonomy</strong>. Without a query like 'SELECT id FROM users...', you are guessing that the environment is ready. A POT doesn't guess; they prove the environment is suitable before the first interaction.
                            </>
                        ),
                    },
                    {
                        question: <>What happens to the 'Map' when a feature is deleted?</>,
                        answer: (
                            <>
                                In the POT world, if the feature is dead, the Check Case is
                                dead. A Map that shows roads that no longer exist is dangerous.
                                Total transparency means a 100% reflection of the live app.
                            </>
                        ),
                    },
                ]}
            />
        </>
    );
}

export default memo(CheckCaseLifeCycle);