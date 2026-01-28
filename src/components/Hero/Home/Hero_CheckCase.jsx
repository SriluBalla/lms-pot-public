import HeroSimple from "@hero/HeroSimple";
import HeroRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroCheckCase() {
  return (
    <>
      <HeroRibbon
        staticText="🔍 Check Case:"
        messages={[
          "Intent: What are we exploring?",
          "Pre-conditions: Data & Environment",
          "Heuristics: The 'How' of Discovery",
          "Observations: Beyond Pass/Fail",
          "Evidence: Logs, Videos, & Screenshots",
          "Impact: Business & User Value"
        ]}
      />
      <HeroSimple
        imageSrc={`images/hero/CheckCase.png
          `}
        imageHref="#/kb-check-case/"
        imagePosition="left"
        colorClass="blue-r"
        imageAlt="Check Case"
        heading="Check Case Design & Documentation"
        headingLevel="h1"
      >

        <p>If a user can log in with the right password and gets blocked with the wrong one, is the job done?</p>

        <p>No. Authentication is merely the front door.</p>
        <p><strong>Identity is not just a Login Form.</strong></p>

      </HeroSimple>
    </>
  );
}

export default memo(HeroCheckCase);