import Layout from "@components/Layout/Layout";
import HomeRotator from "@hero/HomeRotator"; 
import HeroTechnicalIssue from "@hero/Home/Hero_TechnicalIssue";
import Hero_CheckCase from "@hero/Home/Hero_CheckCase";
import HeroHelpers from "@hero/Home/Hero_Helpers";
import "@styles/main.css";

// Define slides outside the component to prevent re-renders
const potHeroSlides = [
  {
    id: "hero-pot-foundation",
    imageSrc: "images/hero/QAvsPOT.png",
    imageAlt: "Product Owner in Test™",
    ctaLink: "#/qa-to-pot/",
    ctaText: "Explore the Role"
  },
  {
    id: "hero-manifesto",
    title: "The POT Manifesto",
    subtitle: "Product over Process. Opportunities to Improve over Bugs to Squash. How does it work? over Pass or Fail.",
    imageSrc: "images/hero/happypots.gif",
    imageAlt: "POT Manifesto",
    ctaLink: "#/pot-manifesto/",
    ctaText: "Read the Manifesto"
  },
  {
    id: "hero-rethinking-qa",
    imageSrc: "images/hero/QC-QA.gif",
    imageAlt: "Rethinking QA",
    ctaLink: "#/why/",
    ctaText: "Why POT Matters"
  }
];

const Home = () => {
  return (
    <Layout
      title="Product Owner in Test Academy | Learning Portal"
      description="Welcome to your personalized learning portal."
      keywords={["lms", "courses", "product owner in test", "testing", "qa"]}
    >
      <div className="body__outline">
        <div className="main-body">
          {/* The new Rotator replaces the individual Hero imports. 
              It uses the HeroFull component internally to show full-width images.
          */}
          <HomeRotator slides={potHeroSlides} interval={3000} />

          {/* Detailed Concept Sections below the fold */}
          <HeroTechnicalIssue />
          <HeroHelpers />
          <Hero_CheckCase />
          
          {/* <HeroIdentityAccess /> */}
        </div>
      </div>
    </Layout>
  );
};

export default Home;