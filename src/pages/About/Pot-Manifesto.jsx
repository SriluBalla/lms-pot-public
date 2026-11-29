import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import "@styles/main.css";
import "@styles/Public/Manifesto.css";

const MANIFESTO_VALUES = [
  {
    id: "product-over-process",
    left: "Product",
    connector: "over ",
    right: "Process",
    badge: "purple",
    summary: [
      "Processes are tools, not goals. Sprint rituals that ignore live user friction and system health are discarded in favor of working software and observable data.",
      "The standard of quality is never how faithfully a checklist was ticked, but the structural integrity of what was built for the user.",
    ],
    axiom: "The template never touched the live screen. Truth lives in the running product.",
  },
  {
    id: "opportunities-to-improve",
    left: "Opportunities to Improve",
    connector: "not ",
    right: "Bugs to Squash",
    badge: "red",
    summary: [
      "Every unexpected behavior is an architectural signal—an opportunity to harden and refine the system rather than assign blame or score ticket counts.",
      "Full-stack evidence across UI, API, and database layers demonstrates how the system actually behaves so root causes are resolved permanently.",
    ],
    axiom: "Clarity points to architectural solutions, never fingers.",
  },
  {
    id: "how-does-it-work",
    left: "How Does It Work?",
    connector: "not ",
    right: "Pass or Fail",
    badge: "green",
    summary: [
      "Testing is human exploration and empirical discovery; checking is mechanical, binary verification. A green checkmark records what was written—Testing 360° exposes what actually executed.",
      "Auditing user journeys alongside network payloads and database mutations uncovers silent failures and zombie passes hidden behind passing UI screens.",
    ],
    axiom: "Investigation never stops at 'Did it pass?'—it asks what the system does in live hands.",
  },
  {
    id: "product-exploration-360",
    left: "Product Exploration 360°",
    connector: "not ",
    right: "Requirements Verification",
    badge: "violet",
    summary: [
      "Ticket verification confirms whether a single card meets acceptance criteria; Product Exploration 360° evaluates how the entire ecosystem holds together across service seams and schema shifts.",
      "Deep insight comes from uncovering unmapped edge journeys and missing questions rather than confirming static design assumptions.",
    ],
    axiom: "Requirements describe what was imagined; exploration proves what was built.",
  },
  {
    id: "check-cases-after-testing-360",
    left: "Check Cases After Testing 360°",
    connector: "not ",
    right: "Test Cases From Assumptions",
    badge: "orange",
    summary: [
      "Check Cases are authored after Testing 360° on settled, running software—eliminating fragile test scripts written from speculative pre-sprint assumptions.",
      "Each Check Case serves as a living functional blueprint: environment-agnostic navigation, atomic type-first actions, decoupled seed data, and 360° outcomes across UI, API, and DB.",
    ],
    axiom: "An accurate map cannot be drawn for an unvisited land.",
  },
];

const GUIDING_PRINCIPLES = [
  {
    num: "01",
    title: "Quality cannot be assured; it can only be assisted.",
    variant: "principle-item--blue",
    body: "Quality is never manufactured by paperwork or pass-rate metrics. The POT illuminates runtime reality so engineering and product teams can build resilient systems.",
  },
  {
    num: "02",
    title: "The baby cannot be weighed until it is born.",
    variant: "principle-item--amber",
    body: "Checking disconnected code during mid-sprint churn wastes effort on transient logic. Empirical testing begins once integrated software deploys to a real environment.",
  },
  {
    num: "03",
    title: "The browser window is only the front door.",
    variant: "principle-item--cyan",
    body: "A green UI toast means nothing if an API returned a masked error or a table dropped records. Testing 360° inspects UI, network payloads, database state, and code together.",
  },
  {
    num: "04",
    title: "Every working feature deserves to be questioned.",
    variant: "principle-item--rose",
    body: "A 200 OK response does not guarantee user utility or clean integration. Exploration verifies whether the feature solves the actual problem without leaving orphaned state.",
  },
  {
    num: "05",
    title: "Testing does not break software; it exposes existing seams.",
    variant: "principle-item--emerald",
    body: "Exploration never causes defects—it uncovers fragile assumptions already present in the build before real users encounter production failures.",
  },
  {
    num: "06",
    title: "Check Cases are functional blueprints, not renamed test cases.",
    variant: "principle-item--purple",
    body: "Authored after exploration, Check Cases codify verified system behavior—protecting releases, audits, and refactoring without brittle maintenance debt.",
  },
  {
    num: "07",
    title: "Seek understanding, not just validation.",
    variant: "principle-item--indigo",
    body: "Validation asks whether the ticket was built; understanding asks what was actually built—equipping teams to align services and evolve the product.",
  },
];

export default function PotManifesto() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Layout
      title="The Manifesto"
      description="The core values and guiding principles of the Product Owner in Test (POT) discipline."
      keywords={["manifesto", "pot", "check cases", "testing 360", "software integrity"]}
    >
      <div className="body__outline manifesto-page" id="top">
        {/* 1. THE CHARTER (AGILE-STYLE CORE VALUES) */}
        <section className="manifesto-charter">
          <Heading
            heading="Manifesto for Product Ownership in Test"
            id="heading-pot-manifesto"
            dataTestId="heading-pot-manifesto"
          />
          <p className="manifesto-lead">
            Empirical exploration of running software uncovers product truth. Through this discipline, five core priorities guide every engagement:
          </p>

          <nav className="manifesto-values-box" aria-label="Core Manifesto Values">
            {MANIFESTO_VALUES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`manifesto-value-row manifesto-value-row--${item.badge}`}
              >
                <span className="manifesto-value-num">0{idx + 1}</span>
                <span className="manifesto-value-statement">
                  <strong>{item.left}</strong>{" "}
                  <em>{item.connector}</em>{" "}
                  <span className="manifesto-value-right">{item.right}</span>
                </span>
                <span className="manifesto-value-jump" aria-hidden="true">
                  ↓
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => scrollTo("guiding-principles")}
              className="manifesto-value-row manifesto-value-row--principles"
            >
              <span className="manifesto-value-num">07</span>
              <span className="manifesto-value-statement">
                <strong>Seven Guiding Principles</strong>{" "}
                <em>behind the</em>{" "}
                <span className="manifesto-value-right">Manifesto</span>
              </span>
              <span className="manifesto-value-jump" aria-hidden="true">
                ↓
              </span>
            </button>
          </nav>

          <p className="manifesto-charter-footnote">
            While there is value in the items on the right, the items on the left are valued more.
          </p>
        </section>

        {/* 2. EXPANDED VALUE RATIONALES (COMPACT & HIGH-SIGNAL) */}
        <div className="manifesto-pillars-stack">
          {MANIFESTO_VALUES.map((item, idx) => (
            <section
              key={item.id}
              id={item.id}
              className={`pad ${item.badge} manifesto-card`}
            >
              <header className="manifesto-card-header">
                <div className="manifesto-card-title-group">
                  <span className="manifesto-card-kicker">Value 0{idx + 1}</span>
                  <h2 className="manifesto-card-title">
                    {item.left} <em>{item.connector}</em> {item.right}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => scrollTo("top")}
                  className="manifesto-back-top"
                  aria-label="Back to top"
                >
                  ↑ Top
                </button>
              </header>

              <div className="manifesto-card-body">
                {item.summary.map((para, i) => (
                  <p key={i} className="manifesto-point">
                    {para}
                  </p>
                ))}
              </div>

              <blockquote className="manifesto-axiom">
                {item.axiom}
              </blockquote>
            </section>
          ))}
        </div>

        {/* 3. SEVEN GUIDING PRINCIPLES (2-COLUMN COMPACT GRID) */}
        <section
          id="guiding-principles"
          className="manifesto-principles-section"
          aria-labelledby="principles-heading"
        >
          <header className="manifesto-card-header">
            <div className="manifesto-card-title-group">
              <span className="manifesto-card-kicker">Operational Standards</span>
              <h2 id="principles-heading" className="manifesto-card-title">
                Guiding Principles
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollTo("top")}
              className="manifesto-back-top"
              aria-label="Back to top"
            >
              ↑ Top
            </button>
          </header>

          <div className="principles-grid">
            {GUIDING_PRINCIPLES.map((p) => (
              <article
                key={p.num}
                className={`principle-item ${p.variant}`}
              >
                <div className="principle-header">
                  <span className="principle-num">{p.num}</span>
                  <h3 className="principle-title">{p.title}</h3>
                </div>
                <p className="principle-content">{p.body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}