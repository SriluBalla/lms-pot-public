import HeroHappyPots from "@hero/Home/Hero_HappyPots";
import HeroManifesto from "@hero/Home/Hero_Manifesto";
import HeroTestingRole from "@hero/Home/Hero_TestingRole";
import HeroTechnicalIssue from "@hero/Home/Hero_TechnicalIssue";
import HeroIdentityAccess from "@hero/Home/Hero_IdentityAccess";
import HeroHelpers from "@hero/Home/Hero_Helpers";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";
import Hero_CheckCase from "@/components/Hero/Home/Hero_CheckCase";

const Home = () => {
  return (
    <Layout
      title="Product Owner in Test | Learning Portal"
      description="Welcome to your personalized learning portal."
      keywords={["lms", "courses", "product owner in test", "testing", "qa"]}
    >
      <div className="body__outline">
        <div className="main-body">

          <HeroHappyPots />

          <HeroManifesto />

          <HeroTestingRole />

          <HeroTechnicalIssue />

          <HeroHelpers />

          {/* <Hero_CheckCase /> */}
          {/* <HeroIdentityAccess /> */}
        </div>
      </div>
    </Layout>
  );
};

export default Home;
