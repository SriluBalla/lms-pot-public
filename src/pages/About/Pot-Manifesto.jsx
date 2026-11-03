import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import "@styles/main.css";
import "@styles/Public/Manifesto.css";

const MANIFESTO_PILLARS = [
  {
    id: "product-over-process",
    title: "Product over Process",
    badge: "purple",
    headline: (
      <>
        Product <em>Over</em> Process
      </>
    ),
    points: [
      "Process serves the product; the product never serves the process.",
      "Processes are tools, not goals. They guide steps, but never blind teams to reality.",
      "Rigid sprint rituals that ignore real-world user behavior and system health are discarded.",
      "Working software, observable data, and user experience always trump procedural perfection.",
      "Process adapts to fit product exploration never forcing the product into procedural molds.",
      "The true standard is not how faithfully a checklist was ticked, but the integrity of what was built for the user.",
    ],
    truths: [
      "The checklist never felt user friction.",
      "The template never touched the live screen.",
      "Only the running product holds the truth.",
      "Truth lives in the running system not in paper specifications.",
    ],
  },
  {
    id: "opportunities-to-improve",
    title: "Opportunities to Improve, not Bugs to Squash",
    badge: "red",
    headline: (
      <>
        Opportunities to Improve, <em>Not</em> Bugs to Squash
      </>
    ),
    points: [
      "Every unexpected behavior is a signal an opportunity to refine and fortify the system.",
      "Testing never exists merely to assign blame or mark tickets as failed.",
      "Discrepancies where software diverges from intended value become evidence to help engineering harden the architecture.",
      "The primary mission goes beyond declaring 'something is broken' it demonstrates actual system behavior across every layer so problems are solved permanently.",
    ],
    truths: [
      "Isolated defects do not need hammer swings.",
      "Testing reveals possibilities rather than hunting defects.",
      "Clarity points to solutions, not fingers.",
      "Every crash, silent failure, and stumble offers valuable insight.",
      "Every signal shows where software aches, and where architecture must mature.",
    ],
  },
  {
    id: "how-does-it-work",
    title: "How Does It Work? not Pass or Fail",
    badge: "green",
    headline: (
      <>
        How Does It Work? <em>Not</em> Pass or Fail
      </>
    ),
    points: [
      "The product is what it is not what grooming meetings imagined. Exploration uncovers how software behaves under live conditions.",
      "Testing is human exploration and empirical discovery; checking is mechanical, binary pass/fail verification.",
      "Testing 360° audits the user journey, network calls, and database tables to expose silent failures and zombie passes.",
      "A green checkmark on a Jira ticket records what was written. Testing 360° demonstrates what actually happened.",
    ],
    truths: [
      "Investigation never stops at 'Did it pass?'",
      "The core inquiry remains: 'What does this do in the hands of an actual user?'",
      "Evidence traces how data persists, how screens interact, and how state ripples across the architecture.",
      "Testing bypasses assumptions to expose running behavior.",
    ],
  },
  {
    id: "product-exploration-360",
    title: "Product Exploration 360°, not Requirements Verification",
    badge: "violet",
    headline: (
      <>
        Product Exploration 360°, <em>Not</em> Requirements Verification
      </>
    ),
    points: [
      "Ticket verification asks, 'Does this unit meet acceptance criteria?' Product Exploration 360° asks, 'How does the entire ecosystem hold together?'",
      "Audits look past the screen surface: examining user flows, payload contracts, database mutations, and unmapped edge journeys.",
      "Behavior is observed directly across system boundaries: service communications, schema changes, and workflow state twists.",
      "Insight comes from discovering the questions omitted from the design ticket, not from confirming prior assumptions.",
      "Exploration learns what the software truly is, not merely what was sketched in a specification.",
    ],
    truths: [
      "Isolated boxes do not build confidence.",
      "Sprint pass marks do not tell the system's story.",
      "Walking the architecture tests the seams and opens doors.",
      "Requirements describe what was imagined; exploration proves what was built.",
    ],
  },
  {
    id: "check-cases-after-testing-360",
    title: "Check Cases After Testing 360°, not Test Cases From Assumptions",
    badge: "orange",
    headline: (
      <>
        Check Cases After Testing 360°, <em>Not</em> Test Cases From Assumptions
      </>
    ),
    points: [
      "Check Cases are authored after Testing 360° on the running product eliminating test documentation built on speculative assumptions.",
      "Tests written before code settles validate theoretical intent, but miss technical and architectural reality.",
      "Check Cases act as living functional blueprints: explicit navigation, atomic actions, seed queries, and integrated outcomes verified across UI, API, and DB.",
      "Documented truth protects the product through audits, releases, refactoring, and regression cycles.",
      "Testing 360° comes first. The functional blueprint records what is settled.",
    ],
    truths: [
      "An accurate map cannot be drawn for an unvisited land.",
      "Check Cases trace living paths rather than invented steps.",
      "Direct queries inspect state rather than guessing at data.",
      "Check Cases are codified after the journey never traced from wishful blueprints.",
      "True system protection begins only after software behavior is understood.",
    ],
  },
];

const GUIDING_PRINCIPLES = [
  {
    title: "Quality cannot be assured. It can only be assisted.",
    subtitle: "Quality is everyone's responsibility.",
    variant: "principle-item--blue",
    content: (
      <>
        Quality cannot be certified by pass rates or manufactured by paperwork. It is{" "}
        <strong>supported</strong>, <strong>observed</strong>, and <strong>refined</strong> through continuous collaboration. The core role is to{" "}
        <strong>assist engineering teams</strong> in doing their best work not by policing processes, but by illuminating product reality.
      </>
    ),
  },
  {
    title: "The baby cannot be weighed until it is born.",
    subtitle: "Wait for working software.",
    variant: "principle-item--amber",
    content:
      "Value cannot be measured from diagrams, specifications, or intentions alone. Checking disconnected pieces during mid-sprint code churn burns effort on transient logic. Testing begins once working, integrated software deploys and establishes the true product baseline.",
  },
  {
    title: "Testing 360°: The browser window is only the front door.",
    subtitle: "Look beneath the surface.",
    variant: "principle-item--cyan",
    content:
      "A green toast alert stating 'Saved' means nothing if an API returned a masked error or a database silently dropped the table records. Testing 360° audits the full stack: UI presentation, network payloads, database persistence, and codebase logic.",
  },
  {
    title: "Every working feature deserves to be questioned.",
    subtitle: "Functionality does not equal utility.",
    variant: "principle-item--rose",
    content:
      "An endpoint returning 200 OK or a clickable button does not guarantee that user needs are met or data integrity is preserved. Exploration investigates:",
    list: [
      "Does the feature solve the user's actual problem?",
      "Does the logic integrate cleanly with the surrounding ecosystem?",
      "Does the update add clear value, or introduce silent errors and orphaned data?",
    ],
  },
  {
    title: "Testing does not 'break' the product it discovers where it is already broken.",
    subtitle: "Testing reveals existing seams.",
    variant: "principle-item--emerald",
    content:
      "Testing never causes the defect; it reveals what already exists. The purpose is not to destroy, but to understand and fortify the system before users hit the breakdown.",
  },
  {
    title: "Check Cases are not renamed Test Cases.",
    subtitle: "A Check Case is a functional blueprint.",
    variant: "principle-item--purple",
    content:
      "Check Cases are authored after exploration, not before development. They record verified truth: environment-agnostic navigation, atomic type-first actions, decoupled seed data, and 360° observable outcomes across UI, API, and DB.",
  },
  {
    title: "Seek understanding, not just validation.",
    subtitle: "Beyond the ticket.",
    variant: "principle-item--indigo",
    content:
      "Validation asks, 'Did development build what the card asked for?' Understanding asks, 'What was actually built?' Deep understanding helps teams fix root causes, align services, and evolve the product.",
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
      title="The Product Owner in Test™ Manifesto"
      description="The foundational principles, values, and mindset of the Product Owner in Test (POT) framework."
      keywords={["manifesto", "pot", "check cases", "testing 360", "software integrity", "exploratory testing"]}
    >
      <div className="body__outline" id="top">
        {/* Top Summary & Bookmark Grid */}
        <section className="hero-container manifesto-header">
          <Heading
            heading="📜 Manifesto: The Product Owner in Test™"
            id="heading-pot-manifesto"
            dataTestId="heading-pot-manifesto"
          />

          <nav className="manifesto-bookmark-grid" aria-label="Manifesto quick links">
            {MANIFESTO_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                onClick={() => scrollTo(pillar.id)}
                className={`pad ${pillar.badge} manifesto-bookmark-btn`}
              >
                <span className="manifesto-bookmark-idx">0{idx + 1}</span>
                <span>{pillar.title}</span>
              </button>
            ))}

            <button
              onClick={() => scrollTo("guiding-principles")}
              className="pad manifesto-bookmark-btn manifesto-bookmark-full"
            >
              🧭 Guiding Principles
            </button>
          </nav>
        </section>

        {/* 5 Core Pillars */}
        {MANIFESTO_PILLARS.map((pillar) => (
          <section
            key={pillar.id}
            id={pillar.id}
            className={`pad ${pillar.badge} manifesto-card`}
          >
            <div className="hero-text">
              <header className="manifesto-card-header">
                <h2 className="title">{pillar.headline}</h2>
                <button
                  onClick={() => scrollTo("top")}
                  className="manifesto-back-top"
                  aria-label="Back to top"
                >
                  ↑ Top
                </button>
              </header>

              <div className="manifesto-points">
                {pillar.points.map((pt, i) => (
                  <p key={i} className="manifesto-point">
                    {pt}
                  </p>
                ))}
              </div>

              {pillar.truths && (
                <div className="manifesto-poem bgPoem">
                  {pillar.truths.map((line, i) => (
                    <div key={i} className="manifesto-poem-line">
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        {/* Guiding Principles */}
        <section
          id="guiding-principles"
          className="hero-container guiding-principle pad principles-container"
        >
          <header className="manifesto-card-header">
            <h2 className="title">🧭 Guiding Principles</h2>
            <button
              onClick={() => scrollTo("top")}
              className="manifesto-back-top"
              aria-label="Back to top"
            >
              ↑ Top
            </button>
          </header>

          <div className="principles-list">
            {GUIDING_PRINCIPLES.map((item, idx) => (
              <article
                key={idx}
                className={`principle-item ${item.variant || ""}`}
              >
                <h3 className="principle-title">{item.title}</h3>
                {item.subtitle && <h4 className="principle-subtitle">{item.subtitle}</h4>}
                {item.content && <p className="principle-content">{item.content}</p>}
                {item.list && (
                  <ul className="principle-sublist">
                    {item.list.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}