import Layout from "@components/Layout/Layout";
import "@styles/main.css";
import "@styles/Public/Manifesto.css";

const MANIFESTO_PILLARS = [
  {
    id: "product-over-process",
    title: "Product over Process",
    badge: "lite-blue",
    headline: (
      <>
        Product <em>Over</em> Process
      </>
    ),
    points: [
      "We do not serve the process — we serve the product.",
      "Processes are tools, not goals. They guide us, but they must never blind us to reality.",
      "We bypass rigid rituals that ignore real-world behavior and customer impact.",
      "We prioritize working features, observable data, and user experience over procedural perfection.",
      "We adapt the process to fit product exploration — never forcing the product into procedural molds.",
      "What matters most is not how faithfully a checklist was completed, but the integrity of what was built for the user.",
    ],
    poem: [
      "The checklist never felt the user's friction.",
      "The template never touched the live screen.",
      "Only the running product holds the truth.",
      "We follow the system as it lives — not a blueprint drawn on paper.",
    ],
  },
  {
    id: "opportunities-to-improve",
    title: "Opportunities to Improve, not Bugs to Squash",
    badge: "orange",
    headline: (
      <>
        Opportunities to Improve, <em>Not</em> Bugs to Squash
      </>
    ),
    points: [
      "Every unexpected behavior is a signal — an opportunity to refine, reimagine, and fortify the system.",
      "We do not hunt defects merely to assign blame or mark tickets as failed.",
      "We examine where software diverges from intended value, leveraging that insight to architect lasting solutions.",
      "Our mission is not declaring, 'Something is broken,' but asking, 'How can this system be solved for good?'",
    ],
    poem: [
      "We do not swing hammers at isolated defects.",
      "We do not hunt bugs; we reveal possibilities.",
      "We point to solutions, not fingers.",
      "We listen to every crash, every silent failure, every stumble.",
      "Every signal tells us where the software aches, and where it must mature.",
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
      "The product is what it is — not what it was imagined to be. We uncover how software behaves in the real world under live conditions.",
      "Testing is human exploration and discovery — not binary, checkbox checking.",
      "By inspecting the product holistically, we illuminate inconsistencies across UX flows, database states, API boundaries, security, and performance.",
      "Asking 'How does it really work?' rather than 'Does it pass the ticket?' transforms testing from a bureaucratic chore into strategic insight.",
    ],
    poem: [
      "We don't stop at, 'Did it pass?'",
      "We ask, 'What does this do in the hands of a user?'",
      "We trace how data persists, how screens interact, and how state ripples across the architecture.",
      "We do not validate assumptions. We reveal behavior.",
    ],
  },
  {
    id: "complete-product-exploration",
    title: "Complete Product Exploration, not Isolated Verification",
    badge: "violet",
    headline: (
      <>
        Complete Product Exploration, <em>Not</em> Isolated Verification
      </>
    ),
    points: [
      "Ticket verification asks, 'Does this unit meet acceptance criteria?' Product exploration asks, 'How does the entire ecosystem hold together?'",
      "We inspect uniformity across interfaces, coding standards, integrated services, and edge-case journeys.",
      "We observe behavior across boundaries: when services communicate, when schemas shift, and when workflows twist unexpectedly.",
      "Deep insight does not come from confirming what we already assumed. It comes from discovering the questions no one thought to ask.",
      "Exploration is how we learn what the software truly is, not merely what was designed in a specification.",
    ],
    poem: [
      "Isolated boxes do not build confidence.",
      "Sprint pass marks do not tell the system's story.",
      "We walk the halls of the architecture, opening doors and testing the seams.",
      "Requirements describe what was imagined; exploration proves what was built.",
    ],
  },
  {
    id: "check-cases-after-exploration",
    title: "Check Cases After Exploration, not Test Cases From Assumptions",
    badge: "purple",
    headline: (
      <>
        Check Cases After Exploration, <em>Not</em> Test Cases From Assumptions
      </>
    ),
    points: [
      "We author Check Cases after exploring the running product — eliminating test cases built on speculative assumptions.",
      "Tests authored before code is settled validate theoretical intent, but miss technical and architectural reality.",
      "Check Cases are living, declarative blueprints capturing actual behavior: explicit navigation, atomic actions, seed queries, and integrated outcomes.",
      "They support the product through audits, releases, refactoring, and regression cycles because they reflect grounded truth.",
      "Exploration comes first. Codified documentation follows understanding.",
    ],
    poem: [
      "You cannot draw an accurate map of a land you have never walked.",
      "We do not invent steps; we trace living paths.",
      "We do not guess at data; we query its state.",
      "Check Cases are codified after the journey — not traced from wishful blueprints.",
      "Only when we understand the product can we truly protect it.",
    ],
  },
];

const GUIDING_PRINCIPLES = [
  {
    title: "We are Quality Assistants. We are not Quality Assurance.",
    subtitle: "Quality is everyone's responsibility.",
    variant: "principle-item--blue",
    content: (
      <>
        Quality cannot be certified by pass rates or manufactured by paperwork. It is{" "}
        <strong>supported</strong>, <strong>observed</strong>, and <strong>refined</strong> through continuous collaboration. Our role is to{" "}
        <strong>assist teams and engineering organizations</strong> in doing their best work — not by policing processes, but by illuminating reality.
      </>
    ),
  },
  {
    title: "You cannot weigh the baby until it's born.",
    subtitle: "Wait for working software.",
    variant: "principle-item--amber",
    content:
      "You can't measure value from diagrams, specs, or intentions alone. Checking disconnected pieces in isolation never exposes systemic behavior. We require working, integrated software to observe, interact, and establish the true product baseline.",
  },
  {
    title: "We stand at the product's edge — where development ends and reality begins.",
    subtitle: "The running software is truth.",
    variant: "principle-item--cyan",
    content:
      "Clean code and clear requirements are great — but they are not the product. The product begins where plans end and live usage begins. We test what's real, engaging with the system as a whole to discover how it actually behaves.",
  },
  {
    title: "Every working feature deserves to be questioned.",
    subtitle: "Functionality does not equal utility.",
    variant: "principle-item--rose",
    content:
      "Just because an endpoint returns 200 OK or a button clicks does not mean it serves the user or preserves data integrity. We investigate:",
    list: [
      "Does it meet the user's need?",
      "Does it integrate well with the rest of the product ecosystem?",
      "Does it add value or introduce confusion and orphaned data?",
    ],
  },
  {
    title: "We do not 'break' the product — we discover where it is broken.",
    subtitle: "Testing reveals existing seams.",
    variant: "principle-item--emerald",
    content:
      "We don't cause the issue — we reveal it. We do not test to destroy. We test to discover, to understand, and to fortify the product before real users encounter the breakdown.",
  },
  {
    title: "Check Cases are not renamed Test Cases.",
    subtitle: "A Check Case is a functional blueprint.",
    variant: "principle-item--purple",
    content:
      "Check Cases are written after exploration, not before development. They serve to document reality: navigation paths, atomic actions, seed queries, and integrated outcomes.",
  },
  {
    title: "We seek understanding, not just validation.",
    subtitle: "Beyond the ticket.",
    variant: "principle-item--indigo",
    content:
      "Validation asks, 'Did we build it right?' Understanding asks, 'What have we really built?' We pursue the kind of knowledge that helps teams fix, improve, connect, and evolve the product.",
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
      keywords={["manifesto", "pot", "check cases", "software integrity", "exploratory testing"]}
    >
      <div className="body__outline" id="top">
        {/* Top Summary & Bookmark Grid */}
        <section className="hero-container manifesto-header">
          <h1 className="manifesto-title">The POT Manifesto</h1>
          <p className="manifesto-subtitle">
            The core tenets of Product Owner in Test™. Select any principle below to explore its rationale.
          </p>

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
              🧭 Jump to Guiding Principles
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

              {pillar.poem && (
                <div className="manifesto-poem bgPoem">
                  {pillar.poem.map((line, i) => (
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