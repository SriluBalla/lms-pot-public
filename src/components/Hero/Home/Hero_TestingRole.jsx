import HeroSimple from "@/components/Hero/HeroSimple";
import { memo } from "react";

function HeroTestingRole() {
  return (
    <>
      <HeroSimple
        imageSrc={`${import.meta.env.BASE_URL}images/hero/QC-QA.gif`}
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
