import Layout from "@components/Layout/Layout";
import HeroSimple from "@components/Course/HeroSimple";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import { Link } from "react-router-dom";
import "@styles/main.css";

const OurStory = () => {
    return (
        <Layout
            title="Our Story"
            heading="Our Story"
            description="The genesis, philosophy, and mission of the Product Owner in Test™ framework—founded by Srilu Balla to elevate software testing from passive checking to whole-product custodianship."
            keywords={[
                "About POT",
                "Srilu Balla",
                "Product Owner in Test",
                "Quality Assurance Evolution",
                "Check Cases",
                "Software Integrity",
                "Software Architecture",
            ]}
        >
            <div
                className="body__outline"
                id="about-us-page"
                data-testid="about-us"
                aria-label="About Product Owner in Test"
            >
                <div
                    className="main-body"
                    role="main"
                    aria-labelledby="about-pot-heading"
                >
                    <Heading
                        heading="🌱 Our Story: Product Owner in Test™"
                        id="about-pot-heading"
                        dataTestId="heading-about-pot"
                    />

                    {/* SECTION 1: FOUNDER & THE PHILOSOPHY OF TESTING */}
                    <HeroSimple
                        id="founder-custodianship"
                        dataTestId="founder-custodianship"
                        imageSrc="images/about/Srilu.png"
                        colorClass="lite-blue-r"
                        imageAlt="Srilu Balla (Sridevi Balla), Founder of the Product Owner in Test Framework"
                    >
                        <Heading
                            heading="Founder"
                            id="founder"
                            dataTestId="founder"
                            headingLevel="h3"
                        />
                        <p>
                            Founded by <strong>Srilu Balla (Sridevi Balla)</strong>, the <strong>Product Owner in Test™</strong> framework and academy emerged from decades of hands-on technical architecture, systems coaching, and verification across mission-critical enterprise platforms.
                        </p>
                        <p>
                            Real testing is never about binary <b>PASS</b> or <b>FAIL</b> checkmarks. Testing is answering the foundational question: <i>&quot;How does the system actually work?&quot;</i>
                        </p>
                        <p>
                            When that empirical operational truth is uncovered, software built by fragmented teams across isolated projects can finally be refactored, simplified, and elevated. Having repeatedly demonstrated that direct software manipulation, state crafting, and architectural understanding uncover systemic truth far faster than brittle automation scripts, Srilu established the Product Owner in Test™ to share this disciplined methodology with the broader engineering community.
                        </p>
                        {/* <Callout type="note">
                            <p>
                                Product Owner in Test™ and POT are registered trademarks of Sridevi Balla.
                            </p>
                        </Callout> */}
                        <Callout type="tip">
                            <p>
                                I love testing software because it is the only discipline that allows me to directly manipulate and explore the product itself. I can see how the system behaves, how it is built, and how it can be improved. Testing is not about finding bugs; it is about understanding the product and ensuring its integrity.
                                <br />
                                <br />
                                — Srilu Balla, Founder of Product Owner in Test™
                            </p>
                        </Callout>
                    </HeroSimple>

                    {/* SECTION 2: THE SHIFT FROM TICKET BLINDNESS TO CUSTODIANSHIP */}
                    {/* SECTION: WHY PRODUCT OWNER IN TEST™? */}
                    <CourseContent
                        id="living-product-custodianship"
                        dataTestId="living-product-custodianship"
                        imageSrc="images/why/HappyPots_Blue.png"
                        imagePosition="left"
                        colorClass="blue"
                        imageAlt="Whole-product custodianship versus ticket-bound isolation"
                        heading="Why Product Owner in Test™?"
                    >
                        <div>
                            <p>
                                Conventional testing practices confine quality engineers to isolated sprint tickets. Verifying acceptance criteria through the narrow keyhole of a two-week sprint produces acute tunnel vision: buttons may render as requested while dropped database records, corrupted payloads, and broken upstream dependencies go unnoticed.
                            </p>
                            <p>
                                The <b>Product Owner in Test™ (POT)</b> framework was built to dismantle this legacy constraint. Rather than acting as downstream bug hunters or release scapegoats, the POT operates with the sovereign product ownership of a business Product Owner—holding custody over runtime software integrity.
                            </p>
                            <p>
                                Instead of producing disposable bug tallies that rot post-release, the POT delivers durable <Link to="/kb-check-case">Check Cases</Link>—living blueprints that serve as the definitive source of product truth for developers, architects, and organizational leaders alike.
                            </p>
                        </div>

                        <Heading
                            heading="Role Paradigm and Operational Autonomy"
                            id="role-paradigm-autonomy"
                            dataTestId="role-paradigm-autonomy"
                            headingLevel="h4"
                        />
                        <div className="pot-axioms-container">
                            {/* Pillar 1: Autonomous Role & Structural Shift */}
                            <ul className="pot-genesis-list">
                                <li>
                                    <strong>Origin of the SDET:</strong> The SDET role was introduced primarily for automation engineering, focusing heavily on developer programming capabilities rather than product-level exploratory discovery.
                                </li>
                                <li>
                                    <strong>Product Owner Parity:</strong> Modeled after the authority of a business Product Owner (one PO per product, task delegation, and dedicated product focus), the POT role empowers practitioners to spend substantial time testing the software rather than merely verifying ticket criteria.
                                </li>
                                <li>
                                    <strong>Operating Outside the Sprint:</strong> Confining testing to sprint boards leads to ticket-bound tunnel vision; operating outside the sprint allows the POT to divide the product systematically and evaluate it as a whole.
                                </li>
                                <li>
                                    <strong>Whole-Product Custodianship:</strong> Evaluating the entire interconnected application simultaneously allows systemic weaknesses to be identified and product quality to be improved.
                                </li>
                                <li>
                                    <strong>A Framework Shift, Not a Title Change:</strong> Entrenched industry habits do not disappear through simple rebranding; an entirely new operating model is required.
                                </li>
                                <li>
                                    <strong>Breaking the Marginalized Scapegoat Dynamic:</strong> Traditional QA is frequently sidelined during development, ignored when raising valid risks, and blamed when production incidents occur despite documented evidence.
                                </li>
                            </ul>
                        </div>
                        <Heading
                            heading="Technical Access and Hands-On Exploration"
                            id="pillars-pot"
                            dataTestId="pillars-pot"
                            headingLevel="h4"
                        />
                        <div className="pot-axioms-container">
                            {/* Pillar 2: Empirical Method & Deep Access */}
                            <ul className="pot-genesis-list">
                                <li>
                                    <strong>Foundational Technical Access:</strong> Comprehensive evaluation requires direct access to database tables, API contracts, and source repositories, paired with an understanding of intended business outcomes.
                                </li>
                                <li>
                                    <strong>Exploration as the Core Focus:</strong> The majority of the POT's capacity is spent actively exploring the runtime application and mapping operational behavior.
                                </li>
                                <li>
                                    <strong>Check Cases as Living Blueprints:</strong> The POT documents functional reality through reproducible, living Check Cases that serve as the technical manual of the software.
                                </li>
                                <li>
                                    <strong>Beyond Acceptance Criteria Checking:</strong> Validating ticket-level acceptance criteria may happen organically during exploration, but it is not the primary mission. The POT exists to develop an architectural understanding of the product and safeguard software integrity across the entire application.
                                </li>
                                <li>
                                    <strong>Centralized Operational Knowledge:</strong> The POT builds and maintains centralized wikis detailing core user flows and reusable test data for dependable future testing.
                                </li>
                                <li>
                                    <strong>Navigating AI-Accelerated Velocity:</strong> Rapid AI-assisted coding significantly increases the volume of moving parts, requiring an autonomous human to evaluate product reality without slowing developer or product momentum.
                                </li>
                            </ul>
                        </div>
                        <Heading
                            heading="The Settled Threshold and Collaborative Synergy"
                            id="pillars-pot"
                            dataTestId="pillars-pot"
                            headingLevel="h4"
                        />
                        <div className="pot-axioms-container">
                            {/* Pillar 3: Synergy, Release Truth & Boundary Axioms */}

                            <ul className="pot-genesis-list">
                                <li>
                                    <strong>The Settled Threshold Axiom:</strong> The POT evaluates features only after they are built, integrated, and tangible—operating on the physical rule that a baby cannot be weighed before it is born. Relying on verbal assurances or unproven claims is rejected; evaluation begins only when working software provides verifiable empirical proof across runtime systems.
                                </li>
                                <li>
                                    <strong>Synergy Over Bug Hunting:</strong> The objective is not fault-finding or padding bug counts; issues, discrepancies, and unhandled states are treated as actionable opportunities for structural improvement.
                                </li>
                                <li>
                                    <strong>Constructive Issue Reporting:</strong> System enhancements and edge-case gaps are articulated through actionable, root-cause issue logs.
                                </li>
                                <li>
                                    <strong>Independent Exploration with Team Synergy:</strong> While the POT conducts deep, autonomous exploratory testing in dedicated focus blocks, the role is never detached from the engineering organization. The POT relies on active collaboration with developers, architects, and product leads to master system context, verify technical walkthroughs, and continuously improve the software.
                                </li>
                                <li>
                                    <strong>Full-Stack Demonstrations:</strong> The POT conducts deep-dive product demonstrations from the code and APIs to database state and the user interface, presenting observable findings and architecture recommendations.
                                </li>
                                <li>
                                    <strong>Holding Up an Empirical Mirror:</strong> The POT does not act as a release gatekeeper; instead, they reflect actual runtime truth so leadership and delivery teams can make informed release decisions.
                                </li>
                                <li>
                                    <strong>Intent Versus Runtime Reality:</strong> While the business Product Owner knows what the product is intended to do, the POT uncovers how the software actually behaves in execution.
                                </li>
                                <li>
                                    <strong>Collaborative Product Enhancement:</strong> Testing operates through constructive synergy to fortify the product, replacing adversarial, fault-finding interactions.
                                </li>
                            </ul>
                        </div>
                    </CourseContent>
                </div>
            </div>
        </Layout>
    );
};

export default OurStory;