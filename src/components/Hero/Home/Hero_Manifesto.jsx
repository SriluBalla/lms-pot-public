import HeroSimple from "@hero/HeroSimple";
import { memo } from "react";

function HeroManifesto() {
  return (
    <>
      <HeroSimple
        imageSrc={`${import.meta.env.BASE_URL}images/hero/happypots.gif`}
        imageAlt="QA to Product Owner in Test™"
        imageHref="#/pot-manifesto/"
        imagePosition="left"
        colorClass="blue-r"
        heading="Manifesto"
        headingLevel="h1"
      >
        <p>
          <strong>Product</strong> over <i>Process</i>
        </p>
        <p>
          <strong>Opportunities to Improve</strong> not <i>Bugs to Squash</i>
        </p>
        <p>
          <strong>How does It Work?</strong> not <i>Pass or Fail</i>
        </p>
        <p>
          <strong>Complete Product Exploration</strong> not{" "}
          <i>Isolated Verification</i>
        </p>
        <p>
          <strong>Check Cases After Exploration</strong> not{" "}
          <i>Test Cases From Assumptions</i>
        </p>
      </HeroSimple>
    </>
  );
}

export default memo(HeroManifesto);
