import HeroSimple from "@hero/HeroSimple";
import HeroRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroIdentityAccess() {
  return (
    <>
      <HeroRibbon
        staticText="🔒 Testing - Identity Access:"
        messages={[
          "Authentication (AuthN)",
          "Authorization & RBAC (AuthZ)",
          "Session Management",
          "Credential Management",
          "Audit & Compliance",
          "Multi-Tenancy / Data Isolation",
          "API Security (Headless Auth)"
        ]}
      />
      <HeroSimple
        imageSrc={`images/hero/IdentityAccess.png
          `}
        imageHref="#/kb-identity-access/"
        imagePosition="left"
        colorClass="blue-r"
        imageAlt="Identity Access"
        heading="Testing Identity Access Management"
        headingLevel="h1"
      >

        <p>If a user can log in with the right password and gets blocked with the wrong one, is the job done?</p>

        <p>No. Authentication is merely the front door.</p>

        <p>Product Owner in Test asks deeper questions to learn about Identity & Access Management (IAM)</p>

        <p>There are no "Happy Paths" or "Negative Paths" of verifying credentials. Explore the complex lifecycle of a user session—from the moment the key turns, to the moment the connection is severed.</p>

        <p><strong>Identity is not just a Login Form.</strong></p>

      </HeroSimple>
    </>
  );
}

export default memo(HeroIdentityAccess);