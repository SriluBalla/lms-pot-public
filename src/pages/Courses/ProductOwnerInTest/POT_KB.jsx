import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import { useNavigate } from "react-router-dom";

const CheckCaseKB = () => {
  const navigate = useNavigate();

  const handleClick = (path, disabled) => {
    if (!disabled) {
      navigate(path);
    }
  };

  return (
    <Layout
      title="Product Owner in Test Knowledge Block"
      heading="Product Owner in Test Knowledge Block"
      description="Browse available courses for Product Owner in Test"
      keywords={["courses", "learning", "online"]}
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
            heading="Product Owner in Test Role and Responsibilities"
            id="product-owner-test-kb"
            dataTestId="heading-product-owner-test-kb"
          />

          <HeroSimple
            heading="The Manufacturing Trap & The Broken QA Landscape"
            imageHref="#/pot-manufacturing-trap"
            dataTestId="pot-manufacturing-trap"
            imageSrc={`images/lms/pot/kb/ManufacturingTrap.png`}
            imgAlt="The Manufacturing Trap & The Broken QA Landscape"
            colorClass="pot-course"
          >

            <p>
              TBD           
           </p>


          </HeroSimple>

        </div>
      </div>
    </Layout>
  );
};

export default CheckCaseKB;
