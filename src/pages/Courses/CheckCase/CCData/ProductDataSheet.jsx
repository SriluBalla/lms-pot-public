import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import Callout from "@/components/Course/Callout";
import TableOfContents from "@components/LMS/TableOfContents";
import { memo } from "react";

function ProductDataSheet() {
    return (
        <>
            <CourseContent
                heading="Product Data Sheet: [Product Name]"
                headingLevel="h1"
                colorClass="head-color"
                id="datasheet-top"
            ></CourseContent>
            <CourseContent
                id="datasheet-top-content"
            >
                <p>
                    This is the <strong>Living Operational Manual</strong> for [Product Name].
                    It contains the environmental configurations, credentials, and setup procedures
                    required to manifest the Product Truth documented in our Check Cases.
                </p>
            </CourseContent>

            {/* TOP NAVIGATION SECTION */}
            <div className="datasheet-toc-top course-color" style={{
                padding: "1.5rem",
                borderRadius: "8px",
                border: "1px solid #e9ecef"
            }}>
                <h3 style={{ marginTop: 0 }}>📂 Quick Navigation</h3>
                <TableOfContents
                    containerSelector=".datasheet-main-body"
                    style={{ width: "100%" }}
                />
            </div>

            <main className="datasheet-main-body">

                {/* SECTION 1: ENVIRONMENT & URLS */}
                <CourseContent heading="🌐 Environment Access" id="env-access">
                    <HeroTable
                        heading="System URLs"
                        id="system-urls"
                        colorClass="course-color"
                        headers={["Environment", "Web URL", "API Gateway", "Database Host"]}
                        accessors={["env", "url", "api", "db"]}
                        rows={[
                            { env: "QA", url: "https://qa.product.com", api: "https://api-qa.product.com", db: "qa-db-cluster-01" },
                            { env: "STAGING", url: "https://stage.product.com", api: "https://api-stage.product.com", db: "stage-db-cluster-01" },
                            { env: "PROD-READ", url: "https://product.com", api: "N/A (Restricted)", db: "prod-reader-instance" },
                        ]}
                    />
                </CourseContent>

                <hr style={{ margin: "3rem 0" }} />

                {/* SECTION 2: USER PERSONAS & CREDENTIALS */}
                <CourseContent heading="👤 User Personas & Credentials" id="user-personas">
                    <p>
                        <em>Note: Passwords are managed here. Check Cases only establish the criteria (e.g., Role=Admin).</em>
                    </p>
                    <HeroTable
                        heading="Test Accounts (All Envs)"
                        id="user-table"
                        colorClass="best-practices"
                        headers={["User Type", "Criteria (Role ID)", "Login/Username", "Password (Preset)"]}
                        accessors={["type", "role", "user", "pass"]}
                        rows={[
                            { type: "System Admin", role: "1", user: "admin_test_01", pass: "P@ssw0rd123!" },
                            { type: "Verified Buyer", role: "5", user: "buyer_verified_qa", pass: "Buyer#2026" },
                            { type: "Past Due User", role: "9", user: "delinquent_user_88", pass: "Auth!9988" },
                        ]}
                    />
                </CourseContent>

                <hr style={{ margin: "3rem 0" }} />

                {/* SECTION 3: DATA SETUP PROCEDURES */}
                <CourseContent heading="⚙️ Data Setup Procedures" id="data-setup">

                    <div id="setup-sql">
                        <h3>⛁ Setup via SQL (Internal Systems)</h3>
                        <p>Use these scripts to force specific states when natural UI flows are too slow.</p>
                        <Callout type="note" title="Resetting User Password Expiry">
                            <hl-green>UPDATE users SET password_expiry = DATE_SUB(NOW(), INTERVAL 1 DAY) WHERE username = 'target_user';</hl-green>
                        </Callout>
                    </div>

                    <div id="setup-ui" style={{ marginTop: "2rem" }}>
                        <h3>🖱️ Setup via UI</h3>
                        <p>For complex states that require event-driven triggers (e.g., Email Verification).</p>
                        <ul>
                            <li>Navigate to <strong>Admin &gt; User Management</strong>.</li>
                            <li>Search for user; click <strong>"Simulate Email Confirmation"</strong>.</li>
                        </ul>
                    </div>

                    <div id="setup-third-party" style={{ marginTop: "2rem" }}>
                        <h3>🔌 Third-Party / Restricted Systems</h3>
                        <p>For systems where the POT is not the master of the data.</p>
                        <HeroTable
                            heading="Restricted Access Protocols"
                            id="restricted-poc"
                            colorClass="drawback"
                            headers={["System", "Instructions", "Point of Contact (POC)"]}
                            accessors={["sys", "instr", "poc"]}
                            rows={[
                                {
                                    sys: "Salesforce/CRM",
                                    instr: "If Lead IDs expire, do not edit CC steps. Contact CRM Admin for a CSV refresh.",
                                    poc: "CRM Operations Team (#ops-crm-slack)"
                                },
                                {
                                    sys: "Stripe (Payments)",
                                    instr: "Use test tokens from the Stripe Dashboard. See linked Stripe Master Doc.",
                                    poc: "FinTech Lead (@dev_fin_jane)"
                                },
                            ]}
                        />
                    </div>
                    <Callout type="tip" title="Living Document Protocol" compact>
                        If any URL, Credential, or POC changes, update this document <strong>immediately</strong>.
                        The Check Case functional steps should never be disturbed by operational shifts.
                    </Callout>
                </CourseContent>


            </main>
        </>
    );
}

export default memo(ProductDataSheet);