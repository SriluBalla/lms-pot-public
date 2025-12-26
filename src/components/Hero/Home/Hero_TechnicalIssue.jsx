import HeroSimple from "@hero/HeroSimple";
import ScrollingRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroTechnicalIssue() {
  return (
    <>
      <ScrollingRibbon
        staticText="🐞 Standardized Technical Issue: "
        scrollText="Test, Search, Report • 
        Elements of an Issue • Screenshots • 
        Screenshots Advanced • 
        Videos • 
        Files and Logs • 
        Data and Prerequisites
         Re-Test and Report • 
        Issue Life Cycle • 
        Software Issue Prioritization Guide 
          "
      />
      <HeroSimple
        imageSrc={`images/hero/TechnicalIssue.gif`}
        imageHref="#/kb-technical-issue/"
        imagePosition="left"
        colorClass="blue-r"
        imageAlt="Technical Issue"
        heading="Standardized Technical Issue"
        headingLevel="h1"
      >
        <p>
          Issue and bugs have been described in many ways over the years. This
          knowledge block standardizes the way technical issues are documented
          and reported.
        </p>
        <p>
          The Product Owner in Test (POT) steps in when the product is real, not
          theoretical— when features are working, data is flowing, and behavior
          can be observed, challenged, and improved. 
        </p>
        <p>
          <strong>
            POTs also need to master the art of documenting technical issues.
          </strong>
        </p>
      </HeroSimple>
    </>
  );
}

export default memo(HeroTechnicalIssue);