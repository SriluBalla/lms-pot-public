// src/pages/Consulting/ProjectAssessment/intakeQuestions.js

export const INTAKE_QUESTIONS = [
  // ==========================================
  // SECTION 1: PROJECT REALITIES & GOVERNANCE
  // ==========================================
  {
    id: "industry_governance",
    section: "Project Realities & Delivery Expectations",
    type: "radio",
    question_text: "What industry regulations govern how this software is built and verified?",
    help_text: "Identifies whether statutory compliance audits apply.",
    options: [
      {
        id: "standard_commercial",
        label: "Standard commercial software (SaaS, internal business tools, e-commerce, mobile applications).",
        score: "NEUTRAL",
      },
      {
        id: "statutory_regulated",
        label: "Regulated industry requiring formal statutory sign-offs (FDA/GxP clinical software, audited banking rails, defense avionics).",
        score: "DISQUALIFY",
      },
    ],
  },
  {
    id: "release_authority",
    section: "Project Realities & Delivery Expectations",
    type: "radio",
    question_text: "Who holds final authority to approve or deploy a release to production?",
    help_text: "Clarifies deployment ownership and QA liability expectations.",
    options: [
      {
        id: "engineering_autonomous",
        label: "Engineering and Product leadership own ship dates; we need independent evidence to make informed risk calls.",
        score: "NEUTRAL",
      },
      {
        id: "qa_gatekeeper",
        label: "We need a QA gatekeeper who signs off on tickets and carries sign-off liability before anything deploys.",
        score: "DISQUALIFY",
      },
    ],
  },
  {
    id: "primary_role_mandate",
    section: "Project Realities & Delivery Expectations",
    type: "radio",
    question_text: "What is the primary role you expect this advisory engagement to fulfill?",
    help_text: "Contrasts autonomous exploration with traditional ticket policing.",
    options: [
      {
        id: "empirical_exploration",
        label: "Explore running software, uncover hidden seams, and author living Check Cases across UI, API, and database.",
        score: "NEUTRAL",
      },
      {
        id: "ticket_policing",
        label: "Attend daily sprint standups, enforce ticket acceptance criteria, and hit a weekly bug-logging quota.",
        score: "DISQUALIFY",
      },
    ],
  },
  {
    id: "delivery_catalyst",
    section: "Project Realities & Delivery Expectations",
    type: "radio",
    question_text: "What immediate milestone triggered this inquiry?",
    help_text: "Identifies whether the immediate need is a discrete audit or ongoing retainer.",
    options: [
      {
        id: "upcoming_milestone",
        label: "A discrete milestone (pre-launch v1.0, major investor demo, or new enterprise pilot).",
        score: "ANVESHANA",
      },
      {
        id: "continuous_churn",
        label: "High-speed continuous delivery where rapid deployments are causing recurring regression surprises.",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "liaison_sla_commitment",
    section: "Project Realities & Delivery Expectations",
    type: "true_false",
    question_text: "Can a lead developer unblock test environments, API credentials, or code access within 4 business hours?",
    help_text: "True indicates a dedicated technical lead; False indicates bureaucratic IT ticket queues.",
    true_label: "True — A technical lead or founder is available to clear environment blockers promptly.",
    false_label: "False — All access requests must go through multi-day IT helpdesk ticket queues.",
    scoreMap: { true: "NEUTRAL", false: "DISQUALIFY" },
  },
  {
    id: "live_demo_commitment",
    section: "Project Realities & Delivery Expectations",
    type: "true_false",
    question_text: "Are engineering and product leaders able to attend a mandatory weekly 45-minute live walkthrough of running software?",
    help_text: "Working software demos replace traditional status slide decks.",
    true_label: "True — Our team will participate in live walkthroughs of the running system and database weekly.",
    false_label: "False — We only want a written summary report or slide deck emailed at the end.",
    scoreMap: { true: "NEUTRAL", false: "DISQUALIFY" },
  },
  {
    id: "data_sanitization_posture",
    section: "Project Realities & Delivery Expectations",
    type: "radio",
    question_text: "How are customer data and credentials handled in staging or lower environments?",
    help_text: "Confirms non-production data isolation standards.",
    options: [
      {
        id: "sanitized_or_synthetic",
        label: "We use clean synthetic test datasets or automated PII scrubbing protocols.",
        score: "NEUTRAL",
      },
      {
        id: "raw_production_pii",
        label: "Unsanitized production databases with sensitive customer PII are cloned directly with zero redaction.",
        score: "DISQUALIFY",
      },
    ],
  },
  {
    id: "engagement_horizon",
    section: "Project Realities & Delivery Expectations",
    type: "radio",
    question_text: "What engagement duration matches your current operational plan?",
    help_text: "Defines the desired operational engagement scope.",
    options: [
      {
        id: "timeboxed_audit",
        label: "A focused 4-week trial audit to establish a baseline diagnostic and verify the approach (Anveṣaṇa).",
        score: "ANVESHANA",
      },
      {
        id: "fractional_retainer",
        label: "A sustained 3–6 month fractional retainer embedded alongside active development cycles (Anupālana).",
        score: "ANUPALANA",
      },
    ],
  },

  // ==========================================
  // SECTION 2: PRODUCT & TECHNICAL FOOTPRINT
  // ==========================================
  {
    id: "deployment_footprint",
    section: "Product & Technical Architecture",
    type: "radio",
    question_text: "How is the application deployed and architected?",
    help_text: "Assesses architectural complexity: unified single application vs distributed services.",
    options: [
      {
        id: "single_application",
        label: "Unified application (single monolith, or frontend web client + centralized API backend).",
        score: "ANVESHANA",
      },
      {
        id: "distributed_services",
        label: "Distributed services (multiple microservices, decoupled backend services, or event-driven workers).",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "database_topology",
    section: "Product & Technical Architecture",
    type: "radio",
    question_text: "What does the database layer look like?",
    help_text: "Evaluates state complexity: single store vs polyglot persistence.",
    options: [
      {
        id: "single_persistence",
        label: "Single relational or document database (PostgreSQL, MySQL, Supabase, MongoDB).",
        score: "ANVESHANA",
      },
      {
        id: "polyglot_persistence",
        label: "Polyglot persistence (multiple distinct databases, Redis caching layers, or message queues).",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "database_access_level",
    section: "Product & Technical Architecture",
    type: "true_false",
    question_text: "Will the POT have direct read and write access to the lower-environment database?",
    help_text: "Direct SQL client or console credentials to verify disk state and manage test fixtures.",
    true_label: "True — Direct query and seed access will be provided in a dedicated sandbox/staging DB.",
    false_label: "False — Testing must be conducted strictly through the browser UI without database visibility.",
    scoreMap: { true: "NEUTRAL", false: "DISQUALIFY" },
  },
  {
    id: "client_surfaces",
    section: "Product & Technical Architecture",
    type: "checkbox",
    question_text: "Which user-facing clients need evaluation in this scope?",
    help_text: "Select all runtime surfaces requiring explicit Check Case mapping.",
    checkbox_options: [
      { id: "web_desktop", label: "Responsive Web / Desktop Browser" },
      { id: "mobile_native", label: "Native or Hybrid Mobile (iOS / Android)" },
      { id: "hardware_scanners", label: "Physical Hardware / Handheld Scanners / POS Terminals" },
      { id: "kiosks_displays", label: "Overhead Displays / Dispatch Boards / Kiosks" },
    ],
  },
  {
    id: "external_integrations",
    section: "Product & Technical Architecture",
    type: "radio",
    question_text: "How heavily does the system rely on external third-party services?",
    help_text: "Measures external dependency risks: payment gateways, webhooks, or carrier APIs.",
    options: [
      {
        id: "self_contained",
        label: "Mostly self-contained (standard authentication and straightforward payment processing).",
        score: "ANVESHANA",
      },
      {
        id: "heavy_external",
        label: "Heavy external integrations (asynchronous webhooks, carrier APIs, complex financial ledgers).",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "role_permission_depth",
    section: "Product & Technical Architecture",
    type: "radio",
    question_text: "How complex are the permissions and user roles across the platform?",
    help_text: "Differentiates standard user personas from multi-tenant access matrices.",
    options: [
      {
        id: "standard_roles",
        label: "Standard roles (1–2 tiers, such as Administrator and End Customer).",
        score: "ANVESHANA",
      },
      {
        id: "complex_rbac",
        label: "Multi-tenant workspace hierarchies, custom permission matrices, or fine-grained RBAC.",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "async_processing_depth",
    section: "Product & Technical Architecture",
    type: "radio",
    question_text: "How does the system handle deferred or background processing?",
    help_text: "Determines synchronous request/response vs asynchronous job runners.",
    options: [
      {
        id: "synchronous_execution",
        label: "Synchronous execution (actions complete and render immediate feedback).",
        score: "ANVESHANA",
      },
      {
        id: "async_queues",
        label: "Asynchronous queues (background workers, delayed scheduled tasks, event streams).",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "api_documentation_state",
    section: "Product & Technical Architecture",
    type: "radio",
    question_text: "What is the current state of API documentation?",
    help_text: "Assesses boundary visibility: formal OpenAPI specs vs payload tracing.",
    options: [
      {
        id: "documented_contracts",
        label: "Documented endpoints exist (OpenAPI/Swagger specs, Postman collections, or code routes).",
        score: "ANVESHANA",
      },
      {
        id: "undocumented_endpoints",
        label: "Mostly undocumented endpoints requiring network tracing and reverse payload inspection.",
        score: "ANUPALANA",
      },
    ],
  },

  // ==========================================
  // SECTION 3: PDLC STAGE & DELIVERY FRICTION
  // ==========================================
  {
    id: "pdlc_stage",
    section: "Product Lifecycle Stage & Delivery Cadence",
    type: "radio",
    question_text: "Where is this application on its product journey?",
    help_text: "Differentiates early baseline exploration from continuous feature scaling.",
    options: [
      {
        id: "genesis_mvp",
        label: "Genesis / Pre-Launch (building towards an initial production release or pilot rollout).",
        score: "ANVESHANA",
      },
      {
        id: "growth_scaling",
        label: "Active Growth / Scaling (frequent feature shipping, team scaling, ongoing iterations).",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "settled_threshold_reality",
    section: "Product Lifecycle Stage & Delivery Cadence",
    type: "true_false",
    question_text: "Are features deployed and testable in a lower environment before verification begins?",
    help_text: "Working binaries must exist in staging. POT does not verify mid-sprint branch churn.",
    true_label: "True — Working builds land in staging where APIs respond and database tables persist data.",
    false_label: "False — Testing is expected on developer local machines during mid-sprint code churn.",
    scoreMap: { true: "NEUTRAL", false: "DISQUALIFY" },
  },
  {
    id: "regression_break_frequency",
    section: "Product Lifecycle Stage & Delivery Cadence",
    type: "radio",
    question_text: "How often do new code deployments inadvertently break existing features?",
    help_text: "Evaluates cross-boundary blast radius and regression friction.",
    options: [
      {
        id: "isolated_edge_cases",
        label: "Occasionally, but mostly localized to the specific feature being modified.",
        score: "ANVESHANA",
      },
      {
        id: "cross_module_cascades",
        label: "Routinely; changes in one module frequently cause unexpected failures in unrelated user workflows.",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "staging_test_data_state",
    section: "Product Lifecycle Stage & Delivery Cadence",
    type: "radio",
    question_text: "How is test data managed in your staging or sandbox environment?",
    help_text: "Identifies whether test data hygiene is predictable or actively degrading velocity.",
    options: [
      {
        id: "deterministic_stable",
        label: "Relatively stable; repeatable test accounts exist or can be created manually.",
        score: "ANVESHANA",
      },
      {
        id: "corrupt_unpredictable",
        label: "Constant data corruption, missing fixtures, or shared accounts overwriting each other.",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "automated_testing_health",
    section: "Product Lifecycle Stage & Delivery Cadence",
    type: "radio",
    question_text: "What is the current state of automated testing across your application?",
    help_text: "Distinguishes clean developer unit checks from brittle, high-maintenance UI check debt.",
    options: [
      {
        id: "minimal_or_developer_only",
        label: "Minimal or self-managed developer unit checks; no bloated UI test suites to untangle.",
        score: "ANVESHANA",
      },
      {
        id: "brittle_flaky_debt",
        label: "High test debt with brittle, flaky UI checks that fail intermittently and slow CI/CD pipelines.",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "specification_drift_depth",
    section: "Product Lifecycle Stage & Delivery Cadence",
    type: "radio",
    question_text: "How closely does current documentation reflect the live running application?",
    help_text: "Assesses divergence between initial Jira tickets/PRDs and running software reality.",
    options: [
      {
        id: "minor_drift",
        label: "Minor drift; specifications and wireframes are reasonably close to the running build.",
        score: "ANVESHANA",
      },
      {
        id: "severe_reality_drift",
        label: "Severe drift; running software has significantly diverged from original tickets and PRDs.",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "core_operational_friction",
    section: "Product Lifecycle Stage & Delivery Cadence",
    type: "radio",
    question_text: "What is the primary friction point currently slowing your engineering velocity?",
    help_text: "Uncovers whether the team needs external exploration or regression firefighting.",
    options: [
      {
        id: "team_too_close_to_code",
        label: "The team feels \"too close to the code\" and needs an objective diagnostic of dark spots.",
        score: "ANVESHANA",
      },
      {
        id: "dragged_into_regression_debugging",
        label: "Developers spend significant time investigating cross-module regressions and broken staging states.",
        score: "ANUPALANA",
      },
    ],
  },
  {
    id: "primary_deliverable_mandate",
    section: "Product Lifecycle Stage & Delivery Cadence",
    type: "radio",
    question_text: "Which artifact provides the highest immediate value to your organization?",
    help_text: "Pins down the end deliverable: one-time blueprint handover vs ongoing regression shielding.",
    options: [
      {
        id: "baseline_diagnostic_checkcases",
        label: "An initial system diagnostic map and foundational living Check Cases handed over for our team to own.",
        score: "ANVESHANA",
      },
      {
        id: "sustained_regression_shielding",
        label: "Sustained whole-product regression shielding, living test data wikis, and recurring walkthrough demos.",
        score: "ANUPALANA",
      },
    ],
  },
];

// Helper to evaluate responses
export function calculateFit(answers) {
  const allAnswered = INTAKE_QUESTIONS.every((q) => {
    const val = answers[q.id];
    if (q.type === "checkbox") return Array.isArray(val) && val.length > 0;
    return val !== undefined && val !== null && val !== "";
  });

  if (!allAnswered) {
    const answeredCount = INTAKE_QUESTIONS.filter((q) => {
      const val = answers[q.id];
      if (q.type === "checkbox") return Array.isArray(val) && val.length > 0;
      return val !== undefined && val !== null && val !== "";
    }).length;

    return {
      tier: "undecided",
      isComplete: false,
      answeredCount,
      totalCount: INTAKE_QUESTIONS.length,
    };
  }

  // Check for disqualifiers
  for (const q of INTAKE_QUESTIONS) {
    const val = answers[q.id];
    if (q.type === "radio") {
      const match = q.options?.find((opt) => opt.id === val);
      if (match?.score === "DISQUALIFY") return { tier: "not_qualified", isComplete: true };
    }
    if (q.type === "true_false" && q.scoreMap) {
      if (q.scoreMap[val] === "DISQUALIFY") return { tier: "not_qualified", isComplete: true };
    }
  }

  // Calculate Anupālana score
  let anupalanaPoints = 0;
  for (const q of INTAKE_QUESTIONS) {
    const val = answers[q.id];
    if (q.type === "radio") {
      const match = q.options?.find((opt) => opt.id === val);
      if (match?.score === "ANUPALANA") anupalanaPoints += 1;
    }
    if (q.type === "checkbox" && Array.isArray(val) && val.length >= 2) {
      anupalanaPoints += 1;
    }
  }

  return {
    tier: anupalanaPoints >= 5 ? "anupalana" : "anveshana",
    isComplete: true,
  };
}