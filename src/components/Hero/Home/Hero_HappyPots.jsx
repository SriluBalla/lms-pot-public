import HeroSimple from "@hero/HeroSimple";
import HeroRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroHappyPots() {
  return (
    <>
     <HeroRibbon
  staticText="🔥 Product Owner in Test:"
  messages={[
    "POT is not traditional QA",
    "POT is not test automation",
    "Exploratory product ownership",
    "Human insight & functional curiosity",
    "Ensuring it actually works for users"
  ]}
/>
      <HeroSimple
        imageSrc={`images/hero/QAvsPOT.png`}
        imageHref="#/qa-to-pot/"
        imagePosition="right"
        colorClass="lite-blue"
        imageAlt="Product Owner in Test™"
        heading="Product Owner in Test™ (POT)"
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