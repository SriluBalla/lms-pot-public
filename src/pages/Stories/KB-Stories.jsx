import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import Heading from "@/components/Course/Heading";
import HeroSimple from "@/components/Course/HeroSimple";
import Callout from "@/components/Course/Callout";

const KBStories = () => {
  const navigate = useNavigate();

  const handleClick = (path, disabled) => {
    if (!disabled) {
      navigate(path);
    }
  };

  return (
    <Layout
      title="POT Stories & Case Studies | Knowledge Block"
      heading="Real-World Software Stories"
      description="Real-world case studies exploring where checkbox QA passed and how POT 360° Testing catches it ahead of time."
      keywords={[
        "case studies",
        "software disasters",
        "POT stories",
        "testing vs checking",
      ]}
      image={`${import.meta.env.BASE_URL}images/auth/register-banner.png`}
    >
      <div
        className="body__outline"
        id="kb-stories-home"
        aria-label="POT Stories Knowledge Block"
        data-testid="kb-stories-home"
      >
        <div
          className="main-body"
          role="main"
          aria-labelledby="stories-catalog-heading"
        >
          <Heading
            heading="📚 Software Stories"
            id="stories-catalog-heading"
            dataTestId="heading-stories-catalog"
          />

          <Callout type="danger" id="why-pot-stories-callout">
            <strong>Why These Failures Require a Product Owner in Test:</strong>{" "}
            Every breakdown documented here passed isolated ticket checks—the Acceptance Criteria were met and the UI appeared functional, yet the live system failed at the seams. Traditional QA is structurally confined to verifying surface-level sprint cards and lacks the autonomy, architectural visibility, and lower-environment access required for <strong>Testing 360°</strong>. Operating independently across the UI, network payloads, database persistence, and physical runtime boundaries allows a POT to expose hidden contradictions before they reach production.
          </Callout>

          {/* BUCKET 1 */}
          <HeroSimple
            heading="Devices, Hardware & Runtimes"
            imageHref="/stories-devices-hardware"
            imageSrc="images/story/KB-HardwareRuntime.png"
            imgAlt="Hardware devices, clocks, and physical screen viewports"
            colorClass="story-course"
            dataTestId="bucket-device-hardware"
          >
            <p>
              From the 1947 Harvard moth to the Dhahran Patriot missile and mobile soft keyboards.
              While emulator-bound QA signs off on isolated tickets, a <strong>Product Owner in Test</strong> executes <strong>Testing 360°</strong> across real physical devices, internal timers, and runtime hardware boundaries.
            </p>
          </HeroSimple>

          {/* BUCKET 2 */}
          <HeroSimple
            heading="Identity, Sessions & State"
            imageHref="/stories-identity-sessions-state"
            imageSrc="images/story/KB-IdentityState.png"
            imgAlt="Multi-tab browser conflicts and session token leaks"
            colorClass="story-course"
            dataTestId="bucket-identity-state"
          >
            <p>
              Two-tab loan overwrites, stale session logins, autofill field wipes, and browser back-button leaks.
              Single-ticket checks ignore state drift; a <strong>Product Owner in Test</strong> applies <strong>Testing 360°</strong> to trace authentication tokens, browser storage, and cross-session integrity.
            </p>
          </HeroSimple>

          {/* BUCKET 3 */}
          <HeroSimple
            heading="Architecture, Integrations & Deploys"
            imageHref="/stories-architecture-integrations-deployments"
            imageSrc="images/story/KB-ArchIntDeploy.png"
            imgAlt="Broken integration seams, dynamic config files, and deployment drift"
            colorClass="story-course"
            dataTestId="bucket-architecture-seams"
          >
            <p>
              CrowdStrike's kernel crash, Mars Climate Orbiter, Ariane 5, and Knight Capital.
              Both sides satisfied paper requirements, yet the seam between them collapsed—demonstrating why an independent <strong>Product Owner in Test</strong> uses <strong>Testing 360°</strong> to inspect cross-service payloads and deployment configs end-to-end.
            </p>
          </HeroSimple>

          {/* BUCKET 4 */}
          <HeroSimple
            heading="Data, Databases & Backend Logic"
            imageHref="/stories-data-backend-logic"
            imageSrc="images/story/KB-DataBackend.png"
            imgAlt="Database queries, sorting collations, and decimal calculations"
            colorClass="story-course"
            dataTestId="bucket-data-backend"
          >
            <p>
              Unstable SQL pagination, 0-cent payment processor lockups, floating-point currency drift, and out-of-memory CSV exports.
              Green UI forms frequently mask backend corruption, requiring a <strong>Product Owner in Test</strong> practicing <strong>Testing 360°</strong> to query database persistence and API contracts directly.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default KBStories;