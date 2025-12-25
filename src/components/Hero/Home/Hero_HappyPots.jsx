import HeroSimple from "@hero/HeroSimple";
import ScrollingRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroHappyPots() {
  return (
    <>
      <ScrollingRibbon
                staticText="🔥 Product Owner in Test: "
                scrollText="POT is not traditional QA • 
            POT is not test automation • 
            POT is exploratory product ownership—where human insight, functional curiosity, 
            and system-level thinking come together to make sure what was built actually works for users. •"
              />
      <HeroSimple
        imageSrc={`images/hero/QAvsPOT.png`}
        imageHref="#/qa-to-pot/"
        imagePosition="right"
        colorClass="lite-blue"
        imageAlt="Product Owner in Test™"
        heading="Product Owner in Test™ (POT)"
        headingLevel="h1"
      >
        <p>
          The role software development forgot—until now. Every product gets a
          Product Owner. But who takes ownership after it's built?
        </p>
        <p>
          The Product Owner in Test (POT) steps in when the product is real, not
          theoretical— when features are working, data is flowing, and behavior
          can be observed, challenged, and improved.
        </p>
        <p>
          <strong>
            QA is about Catching bugs. POT is Product Responsibility
          </strong>
        </p>
      </HeroSimple>
    </>
  );
}

export default memo(HeroHappyPots);