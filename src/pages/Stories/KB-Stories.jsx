import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import Heading from "@/components/Course/Heading";
import HeroSimple from "@/components/Course/HeroSimple";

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
      keywords={["case studies", "software disasters", "POT stories", "testing vs checking"]}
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
            heading="📚 Software Stories & Systems Forensics"
            id="stories-catalog-heading"
            dataTestId="heading-stories-catalog"
          />

          {/* BUCKET 1 */}
          <HeroSimple
            heading="Devices, Hardware & Runtimes"
            imageHref="#/stories-devices-hardware"
            imageSrc="images/story/KB-HardwareRuntime.png"
            imgAlt="Hardware devices, clocks, and physical screen viewports"
            colorClass="story-course"
            dataTestId="bucket-device-hardware"
          >
            <p>
              From the 1947 Harvard moth to the Dhahran Patriot missile and mobile soft keyboards.
              What happens when perfect code collides with real physics, internal timers, and human muscle memory.
            </p>
          </HeroSimple>

          {/* BUCKET 2 */}
          <HeroSimple
            heading="Identity, Sessions & State"
            imageHref="#/stories-identity-sessions-state"
            imageSrc="images/story/KB-IdentityState.png"
            imgAlt="Multi-tab browser conflicts and session token leaks"
            colorClass="story-course"
            dataTestId="bucket-identity-state"
          >
            <p>
              Two-tab loan overwrites, zombie account logins, autofill field wipes, and browser back-button leaks.
              Why single-ticket checks miss the messy reality of user sessions.
            </p>
          </HeroSimple>

          {/* BUCKET 3 */}
          <HeroSimple
            heading="Architecture, Integrations & Deploys"
            imageHref="#/stories-architecture-integrations-deployments"
            imageSrc="images/story/KB-ArchIntDeploy.png"
            imgAlt="Broken integration seams, dynamic config files, and deployment drift"
            colorClass="story-course"
            dataTestId="bucket-architecture-seams"
          >
            <p>
              CrowdStrike's kernel crash, Mars Climate Orbiter, Ariane 5, and Knight Capital.
              Both sides satisfied their paper requirements, but the seam between them took down the system.
            </p>
          </HeroSimple>

          {/* BUCKET 4 */}
          <HeroSimple
            heading="Data, Databases & Backend Logic"
            imageHref="#/stories-data-backend-logic"
            imageSrc="images/story/KB-DataBackend.png"
            imgAlt="Database queries, sorting collations, and decimal calculations"
            colorClass="story-course"
            dataTestId="bucket-data-backend"
          >
            <p>
              Unstable SQL pagination, 0-cent payment processor lockups, floating-point currency drift,
              and out-of-memory CSV exports. How green UI forms hide backend data corruption.
            </p>
          </HeroSimple>
        </div>
        </div>
    </Layout>
  );
};

export default KBStories;