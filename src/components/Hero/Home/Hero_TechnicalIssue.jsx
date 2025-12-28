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
        imageSrc={`images/lms/issue/kb/IssueLifeCycle.png`}
        imageHref="#/kb-technical-issue/"
        imagePosition="left"
        colorClass="blue-r"
        imageAlt="Technical Issue"
        heading="Standardized Technical Issue"
        headingLevel="h1"
      >
        <p>
          Issues and bugs have been described in many ways over the years. But no where has issue reporting been standardized to ensure clarity, reproducibility, and actionability. standardized. 
        </p>
        <p>
          The Product Owner in Test (POT) believes if the issue cannot be described properly, it cannot be fixed properly.
        </p>
        <p>
          <strong>
            The POT masters the art of documenting technical issues.
          </strong>
        </p>
      </HeroSimple>
    </>
  );
}

export default memo(HeroTechnicalIssue);