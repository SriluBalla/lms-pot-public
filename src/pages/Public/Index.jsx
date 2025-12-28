import HeroHappyPots from "@hero/Home/Hero_HappyPots";
import HeroManifesto from "@hero/Home/Hero_Manifesto";
import HeroTestingRole from "@hero/Home/Hero_TestingRole";
import HeroTechnicalIssue from "@hero/Home/Hero_TechnicalIssue";
import HeroIdentityAccess from "@hero/Home/Hero_IdentityAccess";
import HeroHelpers from "@hero/Home/Hero_Helpers";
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

          <HeroIdentityAccess />
        </div>
      </div>
    </Layout>
  );
};

export default Home;
