import Layout from "@components/Layout/Layout";
import HomeRotator from "@hero/HomeRotator";
import HeroTechnicalIssue from "@hero/Home/Hero_TechnicalIssue";
import HeroRibbon from "@/components/Hero/HeroRibbon";
import Hero_CheckCase from "@hero/Home/Hero_CheckCase";
import HeroText from "@hero/HeroText";
import "@styles/main.css";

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
    imageSrc: "images/hero/POT_Demo.png",
    imageAlt: "POT Manifesto",
    ctaLink: "#/pot-manifesto/",
    ctaText: "Read the Manifesto"
  },
  {
    id: "hero-rethinking-qa",
    imageSrc: "images/hero/POT_CheckCases.png",
    imageAlt: "Rethinking QA",
    ctaLink: "#/why/",
    ctaText: "Why POT Matters"
  }
];

const quickHelpers = [
  {
    text: "SQL Queries",
    href: "#/course-sql-queries",
    tooltip: "Ready to copy and use SQL Queries."
  },
  {
    text: "Browser Console & Javascript",
    href: "#/course-browser-console",
    tooltip: "Learn to use browser console and javascript debugging."
  },
  {
    text: "cURL & API Snippets & Log Analysis & Debugging",
    href: "#/course-api-curl",
    tooltip: "cURL and API snippets for debugging."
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
          <HomeRotator slides={potHeroSlides} interval={5000} />


          <HeroText
            id="pot-definition"
            heading="What is a Product Owner in Test™?"
            headingLevel="h2"
            colorClass="lite-blue-r" // Use your existing lite-blue background
            listAs="p"
            listItems={[
              "The industry has plenty of bug hunters, but it’s missing Product Responsibility.",
              "A Product Owner in Test (POT) doesn't just verify that code follows a script. We master the 'Check Case' to explore the product's identity, ensuring every feature delivers actual user value.",
            ]}
            poemLines={[
              "Move beyond catching bugs.",
              "Start driving strategic quality."
            ]}
          />
          <HeroTechnicalIssue />
          <Hero_CheckCase />


          <HeroRibbon
            staticText="Quick Helpers:"
            helpers={quickHelpers}
            colorClass="muted-pastel-theme"
          />

        </div>
      </div>
    </Layout>
  );
};

export default Home;