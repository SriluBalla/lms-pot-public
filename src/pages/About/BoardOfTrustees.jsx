// src/pages/Public/About/BoardOfTrustees.jsx
import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import {
  boardOfTrustees,
  trusteeMandates,
} from "./boardOfTrusteesData";
import "@styles/main.css";
import "@styles/Public/Home.css";

const BASE = import.meta.env.BASE_URL;

function TrusteeRow({ member }) {
  const resolvedImg = member.imageUrl
    ? member.imageUrl.startsWith("http")
      ? member.imageUrl
      : `${BASE}${member.imageUrl.replace(/^\//, "")}`
    : null;

  return (
    <article className="home-member-row">
      <div className="home-member-avatar-wrap">
        {resolvedImg ? (
          <img
            src={resolvedImg}
            alt={member.name}
            className="home-member-photo"
          />
        ) : (
          <div className="home-member-initials" aria-hidden="true">
            {member.initials}
          </div>
        )}
      </div>

      <div className="home-member-body">
        <div className="home-member-header">
          <h3 className="home-member-name">{member.name}</h3>
          <span className="home-track-step">
            {member.governanceFocus} &bull; {member.tenure}
          </span>
        </div>

        <p className="home-member-role">{member.roleTitle}</p>
        <p className="home-member-bio">{member.bio}</p>

        {member.linkedInUrl && (
          <a
            href={member.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="home-track-explore-link"
          >
            View LinkedIn Profile &rarr;
          </a>
        )}
      </div>
    </article>
  );
}

function BoardOfTrustees() {
  const currentTrustees = boardOfTrustees.filter(
    (member) => member.status === "current"
  );
  const pastTrustees = boardOfTrustees.filter(
    (member) => member.status === "past"
  );

  return (
    <Layout
      title="Board of Trustees | Product Owner in Test™"
      description="Meet the Board of Trustees guiding the corporate governance, intellectual property, and long-term mission of Product Owner in Test Society, LLC."
      keywords={[
        "Board of Trustees",
        "Product Owner in Test Society",
        "Sridevi Balla",
        "Srilu Balla",
        "Governance",
      ]}
    >
      <div className="homepage-container" id="board-of-trustees-page">
        <main>
          {/* 1. HERO SECTION */}
          <section
            className="home-hero-section"
            aria-labelledby="trustees-hero-title"
          >
            <span className="home-hero-tag">
              About &bull; Corporate Governance &bull; Stewardship
            </span>

            <h1 id="trustees-hero-title" className="home-hero-title">
              Board of Trustees
            </h1>

            <p className="home-hero-subtitle">
              The founding trustees guiding the institutional direction,
              intellectual property stewardship, and long-term mission of{" "}
              <strong>Product Owner in Test Society, LLC</strong>.
            </p>
          </section>

          {/* 2. CURRENT TRUSTEES (Full-Width Stacked Rows) */}
          <section
            className="home-contrast-band"
            id="current-trustees"
            aria-labelledby="current-trustees-title"
          >
            <div className="home-band-inner">
              <header className="home-section-header">
                <span className="home-hero-tag">Entity Leadership</span>
                <h2 id="current-trustees-title">Current Trustees</h2>
                <p>
                  Founding stewards safeguarding organizational stability and
                  educational integrity.
                </p>
              </header>

              <div className="home-member-stack">
                {currentTrustees.map((member) => (
                  <TrusteeRow key={member.id} member={member} />
                ))}
              </div>
            </div>
          </section>

          {/* 3. GOVERNANCE MANDATE */}
          <section
            className="home-curriculum-section"
            id="trustee-mandate"
            aria-labelledby="trustee-mandate-title"
          >
            <header className="home-section-header">
              <span className="home-hero-tag">Fiduciary &amp; IP Scope</span>
              <h2 id="trustee-mandate-title">Governance Mandate</h2>
              <p>
                Clear structural boundaries protect both the organization and
                its independent technical advisors.
              </p>
            </header>

            <div className="home-curriculum-grid">
              {trusteeMandates.map((item) => (
                <article key={item.title} className="home-pillar-card">
                  <div className="home-card-top-row">
                    <span className="home-track-step">{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="home-pillar-desc">{item.description}</p>
                </article>
              ))}
            </div>

            <div className="home-form-notice">
              <strong>Structural Separation:</strong> Corporate, legal, and
              fiduciary responsibilities rest exclusively with the Board of
              Trustees of <strong>Product Owner in Test Society, LLC</strong>.
              Technical certification rubrics and practitioner benchmarks are
              governed independently by the{" "}
              <Link to="/advisory-council" className="home-track-explore-link">
                POT™ Standards Advisory Council
              </Link>
              .
            </div>
          </section>

          {/* 4. PAST TRUSTEES (Renders automatically if pastTrustees has entries) */}
          {pastTrustees.length > 0 && (
            <section
              className="home-contrast-band"
              id="past-trustees"
              aria-labelledby="past-trustees-title"
            >
              <div className="home-band-inner">
                <header className="home-section-header">
                  <span className="home-hero-tag">Alumni</span>
                  <h2 id="past-trustees-title">Past Trustees</h2>
                  <p>
                    Former trustees who contributed to the stewardship of
                    Product Owner in Test Society, LLC.
                  </p>
                </header>

                <div className="home-member-stack">
                  {pastTrustees.map((member) => (
                    <TrusteeRow key={member.id} member={member} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </Layout>
  );
}

export default memo(BoardOfTrustees);