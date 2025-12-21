import ScrollingRibbon from "@components/Hero/HeroRibbon";
import HeroHappyPots from "@components/Hero/Home/Hero_HappyPots";
import HeroManifesto from "@components/Hero/Home/Hero_Manifesto";
import HeroTestingRole from "@components/Hero/Home/Hero_TestingRole";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";

const Home = () => {
  return (
    <Layout
      title="Home"
      description="Welcome to your personalized learning portal."
      keywords={["lms", "courses", "dashboard"]}
    >
      <div className="body__outline">
        <div className="main-body">
          <ScrollingRibbon
            staticText="🔥 Product Owner in Test: "
            scrollText="POT is not traditional QA • 
        POT is not test automation • 
        POT is exploratory product ownership—where human insight, functional curiosity, 
        and system-level thinking come together to make sure what was built actually works for users. •"
          />
          <HeroHappyPots />
          <ScrollingRibbon
            staticText="🔥 POT exists because: "
            scrollText="Software is not manufactured in batches - It is created once • 
        Testing an idea is not possible — Testing the whole product is needed • 
        Checking a feature not testing - Testing the whole Product is the only way to know it •"
          />
          <HeroManifesto />
          <ScrollingRibbon
            staticText="🔥 POT brings: "
            scrollText="Deep product understanding • 
        Clear check cases that are written to check known functionality • 
        It does not recommend test scripts written based on assumptions • 
        Issues are not frowned on • Issues are seen as opportunities to improve •
         A relentless focus on behavior, experience, and impact •"
          />
          <HeroTestingRole />
        </div>
      </div>
    </Layout>
  );
};

export default Home;
