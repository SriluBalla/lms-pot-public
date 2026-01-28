import HeroSimple from "@hero/HeroSimple";
import HeroRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroHelpers() {
  return (
    <>
      <HeroRibbon
        staticText="📋 Copy Paste Helpers:"
        messages={[
          "SQL - Select, Update, Insert, Delete",
          "Browser Console & JavaScript",
          "cURL & API Debugging",
          "Log Analysis & Debugging"
        ]}
      />
      <HeroSimple
        imageSrc={`images/hero/Helpers.png`}
        imageAlt="Helpers"
        imageHref="#/kb-helpers/"
        imagePosition="right"
        colorClass="lite-blue"
        heading="Copy Paste Helpers"
        headingLevel="h1"
      >
        <p>
          Product Owners in Test (POTs) often need to use various tools and
          techniques to test and validate software functionality. This knowledge
          block provides a collection of ready-to-use code snippets and commands
          that POTs can easily copy and paste into their testing workflows to
          streamline their tasks.
        </p>
        <p>
          <strong>
            No need to carry everything in your head—use these helpers to make your life easy.
          </strong>
        </p>
      </HeroSimple>
    </>
  );
}

export default memo(HeroHelpers);