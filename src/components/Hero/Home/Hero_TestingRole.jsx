import HeroSimple from "@/components/Hero/HeroSimple";
import ScrollingRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroTestingRole() {
  return (
    <>
      <ScrollingRibbon
        staticText="🔥 POT brings: "
        scrollText="Deep product understanding • 
            Clear check cases that are written to check known functionality • 
            It does not recommend test scripts written based on assumptions • 
            Issues are not frowned on • Issues are seen as opportunities to improve •
             A relentless focus on behavior, experience, and impact •"
      />
      <HeroSimple
        imageSrc={`images/hero/QC-QA.gif`}
        imageAlt="QA to Product Owner in Test™"
        imageHref="#/why/"
        imagePosition="right"
        colorClass="lite-blue"
        heading="Rethinking the Testing Role in Software Development"
        headingLevel="h1"
      >
        <p>
          Explore how traditional QA, rooted in manufacturing practices, falls
          short in modern software development—where each feature is unique, and
          real quality control starts after the product is built.
        </p>
      </HeroSimple>
    </>
  );
}

export default memo(HeroTestingRole);
