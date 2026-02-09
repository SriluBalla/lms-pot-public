import HeroSimple from "@hero/HeroSimple";
import HeroRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroCheckCase() {
  return (
    <>
      <HeroSimple
        imageSrc={`images/hero/CheckCase.png
          `}
        imageHref="#/kb-check-case/"
        imagePosition="right"
        colorClass="blue"
        imageAlt="Check Case"
        heading="Check Case Design & Documentation"
        headingLevel="h1"
      >
        <p>
          <strong>Check Cases</strong> are the functional synonyms of test cases within the Product Owner in Test (POT) methodology.
          They provide the definitive <strong>blueprint of the product MAP</strong>, acting as living documents that allow any stakeholder to understand exactly how a feature functions.
          By shifting from traditional "test cases" to Check Cases, you create a transparent standard for how well the product is covered and how its identity is verified.
        </p>
      </HeroSimple>
    </>
  );
}

export default memo(HeroCheckCase);