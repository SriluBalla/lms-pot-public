import HeroSimple from "@/components/Hero/HeroSimple";
import HeroRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroTestingRole() {
  return (
    <>
      <HeroRibbon
        staticText="🔥 POT brings:"
        messages={[
          "Deep product understanding",
          "Clear check cases for known functionality",
          "No test scripts based on assumptions",
          "Issues are seen as opportunities to improve"
        ]}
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
