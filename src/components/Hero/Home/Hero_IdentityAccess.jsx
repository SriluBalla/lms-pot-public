import HeroSimple from "@hero/HeroSimple";
import ScrollingRibbon from "@components/Hero/HeroRibbon";
import { memo } from "react";

function HeroIdentityAccess() {
  return (
    <>
      <ScrollingRibbon
        staticText="🔒 Testing - Identity Access: "
        scrollText="Authentication (AuthN) • 
        Authorization & RBAC (AuthZ) • 
        Session Management • 
        Credential Management • 
        Audit & Compliance • 
        Multi-Tenancy / Data Isolation •
         API Security (Headless Auth) •
          "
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

        <p>Many testers believe that if a user can log in with the right password and gets blocked with the wrong one, the job is done. But authentication is merely the front door.</p>

        <p>True Quality Assurance in Identity & Access Management (IAM) asks the deeper questions:</p>

        <p>In this module, we move beyond the "Happy Path" of verifying credentials. We explore the complex lifecycle of a user session—from the moment the key turns, to the moment the connection is severed.</p>

        <p><strong>Identity is not just a Login Form.</strong></p>

      </HeroSimple>
    </>
  );
}

export default memo(HeroIdentityAccess);