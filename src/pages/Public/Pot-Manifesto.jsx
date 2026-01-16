import HeroPrinciple from "@components/Hero/HeroPrinciple";
import TextHero from "@components/Hero/HeroText";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";

const PotManifesto = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const bookmarks = [
    {
      id: "product-over-process",
      title: (
        <>
          <b>Product</b> over <em>Process</em>
        </>
      ),
      colorClass: "lite-blue",
    },
    {
      id: "opportunities-to-improve",
      title: (
        <>
          <b>Opportunities to Improve</b> not <em>Bugs to Squash</em>
        </>
      ),
      colorClass: "orange",
    },
    {
      id: "how-does-it-work",
      title: (
        <>
          <b>How does It Work?</b> not <em>Pass or Fail</em>
        </>
      ),
      colorClass: "green",
    },
    {
      id: "complete-product-exploration",
      title: (
        <>
          <b>Complete Product Exploration</b> not <em>Isolated Verification</em>
        </>
      ),
      colorClass: "violet",
    },
    {
      id: "check-cases-after-exploration",
      title: (
        <>
          <b>Check Cases After Exploration</b> not{" "}
          <em>Test Cases From Assumptions</em>
        </>
      ),
      colorClass: "purple",
    },
    {
      id: "guiding-principles",
      title: <>Guiding Principles</>,
      colorClass: "guiding-principle",
    },
  ];

  return (
    <Layout
      title="Manifesto"
      description="Welcome to your personalized learning portal."
      keywords={["lms", "courses", "dashboard"]}
    >
      <div className="body__outline">
        
        <section className="hero-container">
          <div>
            <h1 className="center">Manifesto</h1>
            <ul className="bullet-no bookmark">
              {bookmarks.map(({ id, title, colorClass }) => (
                <li
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`${colorClass} pad`}
                >
                  {title}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <TextHero
          id="product-over-process"
          colorClass="lite-blue"
          heading={
            <>
              Product <em>Over</em> <em>Process</em>
            </>
          }
          listItems={[
            "We do not serve the process—we serve the product.",
            "Processes are tools, not goals. They can guide us, but they must never blind us.",
            "We bypass rituals that ignore reality.",
            "We prioritize working features, actual behavior, and user experience over procedural perfection.",
            "We adapt the process to fit the product exploration, NOT the other way around.",
            "Because what matters most is not how well we followed the process — but what we actually built for the people who use it.",
          ]}
          poemLines={[
            "The checklist never felt the pain.",
            "The template never tapped the screen.",
            "Only the product holds the truth.",
            "So we follow the product, Not the path someone else drew on a paper.",
          ]}
        />

        <TextHero
          id="opportunities-to-improve"
          colorClass="orange"
          heading={
            <>
              Opportunities to Improve, <em>Not</em> <em>Bugs to Squash</em>
            </>
          }
          listItems={[
            "Every issue we encounter is a signal—an opportunity to refine, reimagine, or reinforce the product.",
            "We do not hunt for flaws to assign blame or simply hand them off for fixing.",
            "Instead, we observe where the product diverges from user expectations or intended value, and we use that insight to guide meaningful improvement.",
            "Our goal is not to say, “Something is broken,” but to ask, “How can this issue be solved for good?”",
          ]}
          poemLines={[
            "We don’t chase flaws with a hammer in hand.",
            "We do not hunt defects. We uncover possibilities.",
            "We’re not here to point fingers. We’re here to make things better.",
            "We listen—to every crash, every silence, every stumble.",
            "Each whisper from the product, telling us where it aches, where it longs to grow.",
          ]}
        />

        <TextHero
          id="how-does-it-work"
          colorClass="green"
          heading={
            <>
              How Does It Work? <em>Not</em> <em>Pass or Fail</em>
            </>
          }
          listItems={[
            "The product is what it is—not what it was meant to be. Our goal is not to declare whether a feature “passes” or “fails,” but to uncover how it behaves in the real world, under real conditions.",
            "Testing is not a checkbox exercise—it is an act of discovery. By examining the product as a whole, we surface inconsistencies in user experience, data handling, storage practices, accessibility, integration behavior, performance boundaries, and more.",
            "We ask, “How does it really work?”—not just “Does it meet the requirement?” That simple shift turns testing into insight, and insight into progress.",
            "Not every truth lives in a checklist. A product is more than what it was supposed to be— it is what it has become.",
          ]}
          poemLines={[
            "We don’t just ask, “Did it pass?”",
            "We ask, “What does this do in the hands of the user?”",
            "We trace how data flows, how screens connect, how a single feature ripples across the system.",
            "We don’t validate intentions. We reveal behavior.",
          ]}
        />

        <TextHero
          id="complete-product-exploration"
          colorClass="violet"
          heading={
            <>
              Complete Product Exploration, <em>Not</em>{" "}
              <em>Isolated Verification</em>
            </>
          }
          listItems={[
            "Requirement verification asks, “Does this unit meet expectations?”",
            "Product exploration goes deeper and asks, “How does the whole product behave?”",
            "We observe for consistancy among the product in pages, in features, in codding standards, in motion—in integration, in user flow, in real-world edge cases.",
            "We examine how it behaves when systems talk to each other, when data flows across boundaries, when user paths twist in unexpected ways.",
            "True insight does not come from confirming what we already believe. It comes from discovering what we didn’t think to ask.",
            "Exploration is how we learn what the product truly is, not just what it was supposed to be.",
          ]}
          poemLines={[
            "Boxes don’t build confidence.",
            "Pass marks don’t tell stories.",
            "We don’t peek at parts in isolation— We walk the halls of the product, opening doors, turning corners, asking, “What happens when…?”",
            "Requirements tell us what was imagined. Exploration reveals what was made.",
          ]}
        />

        <TextHero
          id="check-cases-after-exploration"
          colorClass="purple"
          heading={
            <>
              Check Cases After Exploration,<em> Not </em>{" "}
              <em>Test Cases From Assumptions</em>
            </>
          }
          listItems={[
            "We write check cases after we’ve explored the product— not test cases built from assumptions in the requirements.",
            "Test cases written too early—based on incomplete specs or imagined behavior—often validate intention but miss reality.",
            "Check cases are grounded in truth. They capture how the product actually behaves: with action steps, data from databases, annotated screenshots, and contextual knowledge.",
            "We support the product through releases, updates, audits, and user support, because they reflect what is real.",
            "We pay attention to visual inconsistencies, data insights, system interactions, or UX friction points that only surface through use.",
            "Exploration comes first. Documentation follows from the understanding, not the other way around.",
          ]}
          poemLines={[
            "You can’t write a map for a land you haven’t walked.",
            "We do not invent steps, we trace them.",
            "We do not assume data, we observe it.",
            "We do not guess what should happen, we test what does.",
            "Check cases are crafted after the journey, not drawn from wishful blueprints.",
            "Because only after we know the product can we truly support it.",
          ]}
        />

        <HeroPrinciple
          id="guiding-principles"
          colorClass="guiding-principle"
          heading="🧭 Guiding Principles"
          principles={[
            {
              title: "We are Quality Assistants. We are not Quality Assurance.",
              subtitle: "Quality is everyone’s responsibility.",
              content: (
                <>
                  Quality cannot be measured by pass rates or assured by
                  documents. But it can be <strong>supported</strong>,{" "}
                  <strong>observed</strong>, and <strong>refined</strong>{" "}
                  through collaborative effort. Our role is to{" "}
                  <strong>assist teams, products, and organizations</strong> in
                  doing their best work— not by policing the process, but by
                  exploring the product and sharing what we find.
                </>
              ),
            },
            {
              title: "You cannot weigh the baby until it’s born.",
              content:
                "You can’t measure value from diagrams, specs, or intentions alone.\nChecking small, disconnected pieces of a product—even over and over—doesn’t reveal its true nature. You need something working. Something whole. Only then can we observe, interact, and understand what has truly been built.",
            },
            {
              title:
                "We stand at the product’s edge—where development ends and reality begins.",
              content:
                "Clean code and clear requirements are great—but they are not the product.\nThe product begins where plans end and usage begins. We test what’s real, not what’s expected.\nOnly by engaging with the product as a whole can we discover how it actually behaves in the hands of a user.",
            },
            {
              title: "Every working feature deserves to be questioned.",
              content:
                "Just because it functions doesn’t mean it helps. We ask:",
              list: [
                "Does it meet the user’s need?",
                "Does it integrate well with the rest of the product?",
                "Does it add value or introduce confusion?",
              ],
            },
            {
              title:
                "We do not “break” the product—we discover where it is broken.",
              content:
                "We don’t cause the issue—we reveal it.\nWe do not test to destroy. We test to discover, to understand, and to support the team in making the product stronger.",
            },
            {
              title: "Check Cases are not renamed Test Cases.",
              content:
                "We don’t just verify what’s expected—we uncover what is.\nCheck cases are written after exploration, not before development.\nThey serve to document reality:",
              list: [
                "What does this product do?",
                "How does it behave under different conditions?",
                "What data flows through it, and where are the seams?",
              ],
            },
            {
              title: "We seek understanding, not just validation.",
              content:
                "Validation asks, “Did we build it right?”\nUnderstanding asks, “What have we really built?”\nWe pursue the kind of knowledge that helps people fix, improve, connect, and evolve the product—not just ship it.",
            },
          ]}
        />
      </div>
    </Layout>
  );
};

export default PotManifesto;
