import HeroSimple from "@hero/HeroSimple";
import { memo } from "react";

function HeroHappyPots() {
  return (
    <>
      <HeroSimple
        imageSrc={`${import.meta.env.BASE_URL}images/hero/QAvsPOT.png`}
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