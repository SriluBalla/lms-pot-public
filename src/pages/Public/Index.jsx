import ScrollingRibbon from "@components/Hero/HeroRibbon";
import HeroHappyPots from "@components/Hero/Home/Hero_HappyPots";
import HeroManifesto from "@components/Hero/Home/Hero_Manifesto";
import HeroTestingRole from "@components/Hero/Home/Hero_TestingRole";
import HeroTechnicalIssue from "@components/Hero/Home/Hero_TechnicalIssue";
import HeroHelpers from "@components/Hero/Home/Hero_Helpers";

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
        
          <HeroHappyPots />
          
          <HeroManifesto />
          
          <HeroTestingRole />
         
          <HeroTechnicalIssue />

          <HeroHelpers />
        </div>
      </div>
    </Layout>
  );
};

export default Home;
