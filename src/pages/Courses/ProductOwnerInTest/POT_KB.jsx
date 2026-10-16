import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import Callout from "@components/Course/Callout";
import { useNavigate } from "react-router-dom";

const POTKB = () => {
  const navigate = useNavigate();

  const handleNavigate = (path, disabled = false) => {
    if (!disabled && path) {
      navigate(path);
    }
  };

  return (
    <Layout
      title="Product Owner in Test: Roles & Responsibilities | Academy"
      description="The operational blueprint for the Product Owner in Test (POT): organizational governance, full-stack exploration, living Check Cases, dual-track demos, and clear role boundaries."
      keywords={[
        "Product Owner in Test",
        "POT Roles and Responsibilities",
        "Introducing POT",
        "Production Data Sanctity",
        "Full-Stack 360 Testing",
        "Check Cases",
        "Bi-Directional Demo",
        "What a POT Is NOT",
      ]}
    >
      <div
        className="body__outline"
        id="courses-home"
        aria-label="Courses Home"
        data-testid="courses-home"
      >
        <div
          className="main-body"
          role="main"
          aria-labelledby="knowledge-paths"
        >
          <HeroHeading
            heading="Product Owner in Test: Roles & Responsibilities"
            id="product-owner-test-kb"
            dataTestId="heading-product-owner-test-kb"
          />

          <Callout type="tip">
            <strong>The Core Mission:</strong> A Product Owner in Test (POT) is an autonomous systems custodian dedicated to discovering, documenting, and demonstrating software truth. Operating parallel to sprint delivery squads, the POT focuses on the whole product as an integrated asset rather than ticking boxes on isolated Jira cards.
          </Callout>

          {/* Module 1: Introducing POT & The Independence Principle */}
          {/* <HeroSimple
            heading="Product Owner in Test"
            imageHref="/pot-intro"
            dataTestId="pot-introducing-pot"
            imageSrc="images/lms/pot/kb/POT_Intro.png"
            imgAlt="Introducing Product Owner in Test"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-intro")}
          >
            <p>
              Introducing Product Owner in Test. Explore the Rule of Independence (exactly one POT per product), why the POT operates outside sprint burndown quotas, and the Settled Threshold principle: testing begins only after working, integrated software is tangible and deployed.
            </p>
          </HeroSimple> */}

          {/* Module 4: Qualifications) */}
          <HeroSimple
            heading="Qualifications"
            imageHref="/pot-qualifications"
            dataTestId="pot-qualifications"
            imageSrc="images/lms/pot/kb/POT_Demo.png"
            imgAlt="Product Owner in Test Qualifications"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-qualifications")}
          >
            <p>
              A Product Owner in Test requires a minimum of five years in QA or development. The role demands deep technical literacy across software architecture, code reading, and databases. A POT must run live system demos and author living Check Cases and data wikis.               </p>
          </HeroSimple>

        </div>
      </div>
    </Layout>
  );
};

export default POTKB;