import HeroSimple from "@hero/HeroSimple";
import ScrollingRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroManifesto() {
  return (
    <>
      <ScrollingRibbon
        staticText="🔥 POT exists because: "
        scrollText="Software is not manufactured in batches - It is created once • 
            Testing an idea is not possible — Testing the whole product is needed • 
            Checking a feature not testing - Testing the whole Product is the only way to know it •"
      />
      <HeroSimple
        imageSrc={`images/hero/happypots.gif`}
        imageAlt="QA to Product Owner in Test™"
        imageHref="#/pot-manifesto/"
        imagePosition="left"
        colorClass="blue-r"
        heading="Manifesto"
        headingLevel="h1"
      >
        <p>
          <strong>Product</strong> over <em>Process</em>
        </p>
        <p>
          <strong>Opportunities to Improve</strong> not <em>Bugs to Squash</em>
        </p>
        <p>
          <strong>How does It Work?</strong> not <em>Pass or Fail</em>
        </p>
        <p>
          <strong>Complete Product Exploration</strong> not{" "}
          <em>Isolated Verification</em>
        </p>
        <p>
          <strong>Check Cases After Exploration</strong> not{" "}
          <em>Test Cases From Assumptions</em>
        </p>
      </HeroSimple>
    </>
  );
}

export default memo(HeroManifesto);
