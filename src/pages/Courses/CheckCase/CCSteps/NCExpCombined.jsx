import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function NCExpCombined() {
    return (
        <>

            <CourseContent
                colorClass="head-color"
                heading="The Separation of Product Truth and Execution Context"
                headingLevel="h1"
                id="product-vs-platform-logic-heading"
            >   </CourseContent>
            <CourseContent
                imageSrc={`images/lms/checkcase/steps/ExecutionContext.png`}
                imageAlt="Why navigation is written differently in check cases"
                id="product-vs-platform-logic"
            >
                <section>
                    <p>
                        In the POT framework, Check Case names are strictly focused on <strong>functionality</strong>.
                        Unlike Issue reports, Check Cases do not carry the device or platform in their names.
                        This is because platforms and devices are non-functional variables—they are swappable,
                        updatable, and will shift as technology evolves.
                    </p>

                    <ul className="bullet-no">
                        <li>
                            <strong>Focus on Functionality:</strong> Validating a requirement is not our final goal.
                            Our goal is to document the <strong> product truth</strong> at the moment of documentation.
                            The core logic—how the application processes data or handles a user state—is the
                            stable heart of the check.
                        </li>
                        <li>
                            <strong>Cycles Handle Context: </strong> Do not fear missing out on non-functional details.
                            These are covered during execution cycles. Whether a check is run on
                            <em>Chrome/Windows</em> or <em>iOS/Safari</em> is a detail of the <strong>execution</strong>,
                            not a detail of the functionality itself.
                        </li>
                    </ul>

                    <Callout type="warning" title="Avoid Bloated Steps" compact>
                        Including instructions like "Run these steps on all browsers" inside a single
                        Check Case makes the documentation bloated and fundamentally inaccurate.
                    </Callout>

                    <p>
                        If a check passes on two browsers but fails on one specific device, a single
                        "Pass/Fail" status on a bloated Check Case cannot accurately represent the state
                        of the product. By keeping the Check Case focused strictly on
                        <strong> Functionality</strong>, you ensure that failures are recorded exactly
                        where they occurred—in the execution record. This preserves the Check Case as a
                        clean, durable "Source of Truth" for how the product is designed to behave.
                    </p>
                </section>
            </CourseContent>

            <CourseContent
                imageSrc={`images/lms/checkcase/steps/CheckTemplate.png`}
                imageAlt="Example Check Case template showing Integrated Expected Results"
                colorClass="yellow"
                heading="📝 The Functional Blueprint Template"
                id="check-case-template"
            >
                <section>
                    <p>
                        A consistent template transforms a "test case" into a <strong>Functional Contract</strong>.
                        By integrating the Expected Result into every step, you establish a definitive
                        cause-and-effect relationship that serves as a blueprint for both manual and automated execution.
                    </p>

                    <h3>Standard Template Structure</h3>
                    <ul>
                        <li>
                            <strong>Setup:</strong> [Master_Data: URL], [Master_Data: User_Role], [SQL: Database_State]
                        </li>
                        <li>
                            <strong>Navigation:</strong> <em>Breadcrumbs</em> &gt; <em>to</em> &gt; <strong>[Landing Page]</strong>
                            <code> =&gt; </code> [Integrated Path Result]
                        </li>
                        <li>
                            <strong>Step 1:</strong> Interact with <strong>[Type]</strong> <strong>[Label]</strong>
                            <code> =&gt; </code> [Observable Product Truth]
                        </li>
                        <li>
                            <strong>Step 2:</strong> Input <code>[Value]</code> into <strong>[Type]</strong> <strong>[Label]</strong>
                            <code> =&gt; </code> [UI/API/DB Confirmation]
                        </li>
                    </ul>

                    <hr className="my-6" />

                    <div className="grid-2 gap-4">
                        <section className="bg-lite-blue-r p-4 rounded">
                            <h4>Real Life Example 1: Auth & User Profile</h4>
                            <p className="text-sm italic">App: Portal / Profile: Update Name: Success</p>
                            <ul className="list-none pl-0">
                                <li><strong>Setup:</strong> [Base_URL], [Role: Admin], [DB: User exists]</li>
                                <li><strong>Nav:</strong> Dashboard &gt; Profile &gt; Settings <code>=&gt;</code> <strong>Edit Profile</strong> modal is visible.</li>
                                <li><strong>1.</strong> Type in <em>field</em> <strong>First Name</strong> = <code>"Srilu"</code> <code>=&gt;</code> Value <strong>"Srilu"</strong> is accepted.</li>
                                <li><strong>2.</strong> Click <em>button</em> <strong>Save Changes</strong> <code>=&gt;</code> <em>banner</em> <strong>"Success"</strong> appears; <em>DB record</em> updated for <code>user_id</code>.</li>
                            </ul>
                        </section>

                        <section className="bg-lite-blue-r p-4 rounded">
                            <h4>Real Life Example 2: E-Commerce Checkout</h4>
                            <p className="text-sm italic">Retail: Cart / Checkout: Promo Code: Apply Discount</p>
                            <ul className="list-none pl-0">
                                <li><strong>Setup:</strong> [Cart_URL], [Role: Guest], [Data: Active_Promo]</li>
                                <li><strong>Nav:</strong> Home &gt; Cart <code>=&gt;</code> Checkout summary displays <strong>Total</strong>.</li>
                                <li><strong>1.</strong> Type in <em>field</em> <strong>Promo Code</strong> = <code>"SAVE20"</code> <code>=&gt;</code> Field accepts string.</li>
                                <li><strong>2.</strong> Click <em>button</em> <strong>Apply</strong> <code>=&gt;</code> <em>label</em> <strong>"20% Applied"</strong> displays; Total reduces; <em>API</em> returns 200 OK.</li>
                            </ul>
                        </section>
                    </div>

                    <Callout
                        type="tip"
                        title="The POT Validation"
                        compact
                        listItems={[
                            "✅ Does every step have an integrated Result (=>)?",
                            "✅ Is the nomenclature 'Type-First' (e.g., button Save)?",
                            "✅ Is the 'Setup' environment-agnostic via Master Data?",
                            "✅ Does the verification include 360° Truth (UI, API, or DB)?"
                        ]}
                    />
                </section>
            </CourseContent>
        </>
    );
}

export default memo(NCExpCombined);