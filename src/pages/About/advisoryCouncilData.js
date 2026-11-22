// src/data/advisoryCouncilData.js

export const advisoryCouncilMembers = [
  {
    id: "corey",
    name: "Corey",
    initials: "CO",
    imageUrl: "", // e.g. "images/council/corey.jpg" (falls back to initials badge if empty)
    status: "current", // "current" | "past"
    roleTitle: "Principal Quality & Check Case Practitioner",
    councilFocus: "Check Case Craftsmanship & Empirical Exploration",
    tenure: "2026 – Present",
    linkedInUrl: "https://www.linkedin.com/", // Replace with Corey's LinkedIn URL
    bio: "Brings deep trench experience breaking software out of ticket-checking habits and shaping atomic, runnable Check Cases that hold product behavior accountable. Focuses on ensuring certification standards reward real exploratory discovery and living functional blueprints rather than superficial script counts.",
  },
  {
    id: "pavitra",
    name: "Pavitra",
    initials: "PA",
    imageUrl: "", // e.g. "images/council/pavitra.jpg" (falls back to initials badge if empty)
    status: "current", // "current" | "past"
    roleTitle: "Senior Software Engineer & Systems Architect",
    councilFocus: "Codebase Architecture, API & Database Rigor",
    tenure: "2026 – Present",
    linkedInUrl: "https://www.linkedin.com/", // Replace with Pavitra's LinkedIn URL
    bio: "Grounds the POT certification bar in engineering reality—ensuring practitioners understand source code structure, pull request diffs, API contracts, and relational persistence rather than superficial UI assertions.",
  },
];

export const councilResponsibilities = [
  {
    badge: "01 • Standards Governance",
    title: "Certification Rubric Oversight",
    description:
      "Review, stress-test, and maintain practical evaluation standards across the Product Owner in Test™ certification track—rejecting multiple-choice trivia in favor of working artifacts.",
  },
  {
    badge: "02 • Cohort Vetting",
    title: "Founding Fellowship Calibration",
    description:
      "Calibrate evaluation standards for real-world candidate portfolios, including Diagnostic Product Maps, atomic Check Cases, SQL data recipes, and live system demonstrations.",
  },
  {
    badge: "03 • Credential Validation",
    title: "Badge Co-Signing & Integrity",
    description:
      "Co-sign verifiable credentials for graduating practitioners so hiring leaders know a certified POT has been vetted by builders who ship production software.",
  },
];

export const councilQualifications = [
  "10+ years of hands-on software engineering, architecture, product, or deep testing experience in production environments.",
  "Demonstrated ability to inspect running systems across the full stack—browser behavior, network payloads, logs, and relational databases.",
  "Strong conviction that software quality comes from empirical exploration and living functional blueprints, not Jira ticket quotas.",
  "Willingness to give candid, practical feedback without corporate theatrics.",
];