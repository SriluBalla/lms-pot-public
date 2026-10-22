// ProductDataSheet.jsx
import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/Public/Manifesto.css";

const DATASHEET_SECTIONS = [
    {
        id: "env-access",
        title: "Environment Access & System Routing",
        badge: "lite-blue",
    },
    {
        id: "user-personas",
        title: "User Personas & Credentials Matrix",
        badge: "green",
    },
    {
        id: "data-setup",
        title: "Data Setup & State Construction Procedures",
        badge: "purple",
    },
    {
        id: "restricted-systems",
        title: "Third-Party & Restricted System Protocols",
        badge: "orange",
    },
    {
        id: "product-datasheet-qa",
        title: "Operational Principles (PrsnUttar)",
        badge: "guiding-principle",
    },
];

function ProductDataSheet() {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <div className="body__outline" id="datasheet-top">
            {/* 1. MASTER HEADER & TOP BOOKMARK NAVIGATION */}
            <section className="hero-container manifesto-header">
                <Heading
                    id="heading-datasheet"
                    heading="Product Data Sheet"
                    headingLevel="h2"
                />
                <p className="manifesto-subtitle">
                    The Living Operational Manual. All environment coordinates, authentication credentials, runtime databases, and state mutation recipes required to execute Check Cases.
                </p>

                <nav className="manifesto-bookmark-list" aria-label="Data Sheet quick navigation">
                    {DATASHEET_SECTIONS.map((section, idx) => (
                        <button
                            key={section.id}
                            type="button"
                            onClick={() => scrollTo(section.id)}
                            className={`pad ${section.badge} manifesto-bookmark-btn`}
                        >
                            <span className="manifesto-bookmark-idx">0{idx + 1}</span>
                            <span className="manifesto-bookmark-text">{section.title}</span>
                            <span className="manifesto-bookmark-arrow" aria-hidden="true">↓</span>
                        </button>
                    ))}
                </nav>
            </section>

            <main className="datasheet-main-body">
                {/* ========================================================= */}
                {/* SECTION 1: ENVIRONMENT & URLS                             */}
                {/* ========================================================= */}
                <section id="env-access" className="manifesto-card pad">
                    <header className="manifesto-card-header">
                        <h2 className="title">🌐 Environment Access & System Routing</h2>
                        <button
                            type="button"
                            onClick={() => scrollTo("datasheet-top")}
                            className="manifesto-back-top"
                            aria-label="Back to top"
                        >
                            ↑ Top
                        </button>
                    </header>

                    <CourseContent id="env-access-overview" colorClass="white">
                        <p>
                            The <strong>Environments Root Matrix</strong> establishes the foundational coordinates of the entire product. Before an executor touches a single test step, the target environment tier must be verified.
                        </p>
                        <p>
                            Check Cases never hardcode base hostnames; they resolve their target URL, API gateway base path, and database connection strings directly from this table.
                        </p>
                    </CourseContent>

                    <Table
                        id="system-urls"
                        heading="System URLs & Gateway Coordinates"
                        headingLevel="h3"
                        colorClass="course-color"
                        headers={["Environment", "Web URL", "API Gateway", "Database Host"]}
                        accessors={["env", "url", "api", "db"]}
                        rows={[
                            {
                                env: "QA",
                                url: "https://qa.product.com",
                                api: "https://api-qa.product.com",
                                db: "qa-db-cluster-01",
                            },
                            {
                                env: "STAGING",
                                url: "https://stage.product.com",
                                api: "https://api-stage.product.com",
                                db: "stage-db-cluster-01",
                            },
                            {
                                env: "PROD-READ",
                                url: "https://product.com",
                                api: "N/A (Restricted)",
                                db: "prod-reader-instance",
                            },
                        ]}
                    />
                </section>

                {/* ========================================================= */}
                {/* SECTION 2: USER PERSONAS & CREDENTIALS                   */}
                {/* ========================================================= */}
                <section id="user-personas" className="manifesto-card pad">
                    <header className="manifesto-card-header">
                        <h2 className="title">👤 User Personas & Credentials Matrix</h2>
                        <button
                            type="button"
                            onClick={() => scrollTo("datasheet-top")}
                            className="manifesto-back-top"
                            aria-label="Back to top"
                        >
                            ↑ Top
                        </button>
                    </header>

                    <CourseContent id="user-personas-overview" colorClass="white">
                        <p>
                            Check Cases define the <em>relational criteria</em> required for testing (e.g., <code>role_id = 1</code> or an account flagged as past-due). <strong>The actual passwords and assigned usernames live exclusively in this matrix.</strong>
                        </p>
                        <p>
                            Because modern databases store credentials as irreversible hashes, plain text cannot be queried from tables. Maintaining this centralized credential vault allows teams to rotate test passwords without breaking or rewriting a single Check Case step across the repository.
                        </p>
                    </CourseContent>

                    <Table
                        id="user-table"
                        heading="Test Accounts & Vault Secrets (All Environments)"
                        headingLevel="h3"
                        colorClass="best-practices"
                        headers={["User Type", "Criteria (Role ID)", "Login/Username", "Password (Preset)"]}
                        accessors={["type", "role", "user", "pass"]}
                        rows={[
                            {
                                type: "System Admin",
                                role: "1",
                                user: "admin_test_01",
                                pass: "P@ssw0rd123!",
                            },
                            {
                                type: "Verified Buyer",
                                role: "5",
                                user: "buyer_verified_qa",
                                pass: "Buyer#2026",
                            },
                            {
                                type: "Past Due User",
                                role: "9",
                                user: "delinquent_user_88",
                                pass: "Auth!9988",
                            },
                        ]}
                    />
                </section>

                {/* ========================================================= */}
                {/* SECTION 3: DATA SETUP PROCEDURES                          */}
                {/* ========================================================= */}
                <section id="data-setup" className="manifesto-card pad">
                    <header className="manifesto-card-header">
                        <h2 className="title">⚙️ Data Setup & State Construction Procedures</h2>
                        <button
                            type="button"
                            onClick={() => scrollTo("datasheet-top")}
                            className="manifesto-back-top"
                            aria-label="Back to top"
                        >
                            ↑ Top
                        </button>
                    </header>

                    <CourseContent id="data-setup-overview" colorClass="white">
                        <p>
                            In production-grade testing, data is not a static given; it is created, mutated, and reset continuously. When natural UI workflows are too slow, brittle, or require waiting periods, executors use these predefined recipes to construct deterministic system states in seconds.
                        </p>
                    </CourseContent>

                    {/* SUB-SECTION 3.1: SQL SETUP */}
                    <CourseContent
                        id="setup-sql-narrative"
                        colorClass="lite-blue-r"
                        heading="⛁ Setup via SQL (Internal Systems)"
                        headingLevel="h3">
                        <p>
                            Use direct database mutation scripts to simulate time-based expiration, ledger updates, or flag shifts immediately, eliminating the need to wait for nightly cron jobs or natural system decay.
                        </p>
                    </CourseContent>

                    <Callout type="note" title="Resetting User Password Expiry">
                        <p style={{ margin: 0 }}>
                            Execute this query in the target database to force the 90-day password reset challenge on next login:
                        </p>
                        <div style={{ marginTop: "0.5rem" }}>
                            <hl-green>
                                UPDATE users SET password_expiry = DATE_SUB(NOW(), INTERVAL 1 DAY) WHERE username = &apos;target_user&apos;;
                            </hl-green>
                        </div>
                    </Callout>

                    {/* SUB-SECTION 3.2: UI SETUP */}
                    <Heading
                        id="setup-ui"

                    />
                    <CourseContent
                        id="setup-ui-narrative"
                        colorClass="lite-blue-r"
                        heading="🖱️ Setup via UI"
                        headingLevel="h3">
                        <p>
                            For complex states governed by asynchronous, event-driven background queues (such as triggering an email delivery webhook or multi-tenant token issue), use internal administrative levers:
                        </p>
                        <ul>
                            <li>Navigate to <strong>Admin &gt; User Management</strong>.</li>
                            <li>Search for user; click <strong>&ldquo;Simulate Email Confirmation&rdquo;</strong>.</li>
                        </ul>
                    </CourseContent>
                </section>

                {/* ========================================================= */}
                {/* SECTION 4: THIRD-PARTY & RESTRICTED ACCESS                */}
                {/* ========================================================= */}
                <section id="restricted-systems" className="manifesto-card pad">
                    <header className="manifesto-card-header">
                        <h2 className="title">🔌 Third-Party & Restricted System Protocols</h2>
                        <button
                            type="button"
                            onClick={() => scrollTo("datasheet-top")}
                            className="manifesto-back-top"
                            aria-label="Back to top"
                        >
                            ↑ Top
                        </button>
                    </header>

                    <CourseContent id="setup-third-party-narrative" colorClass="white">
                        <p>
                            Testing teams frequently lack direct database or console administrative rights to third-party vendor platforms. The executor must never be left guessing when third-party sandbox data expires or locks up.
                        </p>
                    </CourseContent>

                    <Table
                        id="restricted-poc"
                        heading="Restricted Access Protocols & Escalation Points of Contact"
                        headingLevel="h3"
                        colorClass="drawback"
                        headers={["System", "Instructions", "Point of Contact (POC)"]}
                        accessors={["sys", "instr", "poc"]}
                        rows={[
                            {
                                sys: "Salesforce/CRM",
                                instr: "If Lead IDs expire, do not edit CC steps. Contact CRM Admin for a CSV refresh.",
                                poc: "CRM Operations Team (#ops-crm-slack)",
                            },
                            {
                                sys: "Stripe (Payments)",
                                instr: "Use test tokens from the Stripe Dashboard. See linked Stripe Master Doc.",
                                poc: "FinTech Lead (@dev_fin_jane)",
                            },
                        ]}
                    />

                    <Callout type="tip" title="Living Document Protocol" compact>
                        If any URL, Credential, or POC changes, update this document <strong>immediately</strong>. The Check Case functional steps should never be disturbed by operational shifts.
                    </Callout>
                </section>

                {/* ========================================================= */}
                {/* SECTION 5: INQUIRY DIALOGUE                               */}
                {/* ========================================================= */}
                <section id="product-datasheet-qa" className="manifesto-card pad">
                    <header className="manifesto-card-header">
                        <h2 className="title">PrsnUttar: Operational Principles</h2>
                        <button
                            type="button"
                            onClick={() => scrollTo("datasheet-top")}
                            className="manifesto-back-top"
                            aria-label="Back to top"
                        >
                            ↑ Top
                        </button>
                    </header>

                    <PrsnUttar
                        heading="Product Datasheet"
                        id="datasheet-prsn-uttar"
                        qaPairs={[
                            {
                                question: "Why should environment URLs and database hostnames never appear inside Check Cases?",
                                answer:
                                    "Because hardcoding URLs binds a functional check to a single temporary infrastructure tier. Storing URLs in the Product Data Sheet allows the exact same Check Case to run across Local, QA, Staging, and Production without modifying a single line of test documentation.",
                            },
                            {
                                question: "Why does the Data Sheet maintain preset passwords while Check Cases specify Role IDs?",
                                answer:
                                    "Check Cases define the functional contract—such as verifying that a role_id = 1 user lands on the admin console. Because production-grade systems hash passwords, plain text cannot be queried from tables. Storing preset credentials in the Data Sheet separates authentication mechanics from functional business logic.",
                            },
                            {
                                question: "What is the primary benefit of mutating database state directly via SQL during test setup?",
                                answer:
                                    "Speed and deterministic accuracy. Simulating state transitions (like past-due billing, password expiration, or ledger lockouts) through UI forms can take dozens of steps or require waiting days for cron jobs. Executing a pre-vetted SQL script mutates the state in milliseconds, allowing the executor to focus on verifying the feature.",
                            },
                            {
                                question: "What should an executor do if third-party sandbox credentials in Salesforce or Stripe fail?",
                                answer:
                                    "Do not rewrite the Check Case. Check the Restricted Access Protocols table in the Product Data Sheet, follow the troubleshooting instructions, and ping the designated Point of Contact (POC) on the specified channel for a credential or sandbox batch refresh.",
                            },
                        ]}
                    />
                </section>
            </main>
        </div>
    );
}

export default memo(ProductDataSheet);