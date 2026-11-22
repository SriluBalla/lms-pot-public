// src/pages/Public/About/AdvisoryCouncil.jsx
import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import PrsnUttar from "@components/Public/PublicPrsnUttar";
import {
  advisoryCouncilMembers,
  councilResponsibilities,
  councilQualifications,
} from "./advisoryCouncilData";
import "@styles/main.css";
import "@styles/Public/Home.css";

const BASE = import.meta.env.BASE_URL;

function MemberRow({ member }) {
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
            {member.councilFocus} &bull; {member.tenure}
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

function AdvisoryCouncil() {
  const currentMembers = advisoryCouncilMembers.filter(
    (member) => member.status === "current"
  );
  const pastMembers = advisoryCouncilMembers.filter(
    (member) => member.status === "past"
  );

  const councilInquiries = [
    {
      question:
        "Does joining the Advisory Council carry legal, financial, or corporate liability?",
      answer:
        "No. The Advisory Council is strictly an intellectual and technical standards body. Council members hold zero fiduciary, financial, legal, or operational liability over Product Owner in Test Society, LLC.",
    },
    {
      question: "What is the realistic time commitment for a Council member?",
      answer:
        "One virtual hour per month for a focused standards sync, plus roughly 30 minutes of asynchronous review ahead of the call when new certification rubrics or candidate demo standards are being calibrated.",
    },
    {
      question:
        "How is this different from a traditional corporate advisory board?",
      answer:
        "There are no vanity titles, fundraising obligations, or passive quarterly slide decks. Council members actively pressure-test Check Case standards, challenge curriculum assumptions, and keep the technical bar honest.",
    },
  ];

  return (
    <Layout
      title="Advisory Council | Product Owner in Test™"
      description="Meet the practitioners governing the Product Owner in Test™ certification standards, responsibilities, and council charter."
      keywords={[
        "Product Owner in Test",
        "Advisory Council",
        "Certification Standards",
        "Check Cases",
        "Software Integrity",
      ]}
    >
      <div className="homepage-container" id="advisory-council-page">
        <main>
          {/* 1. HERO SECTION */}
          <section
            className="home-hero-section"
            aria-labelledby="council-hero-title"
          >
            <span className="home-hero-tag">
              About &bull; Standards Governance &bull; Practitioner-Led
            </span>

            <h1 id="council-hero-title" className="home-hero-title">
              POT™ Standards Advisory Council
            </h1>

            <p className="home-hero-subtitle">
              Experienced builders, architects, and testing practitioners keeping
              the Product Owner in Test™ bar grounded in working software—not
              memorized trivia or ticket checklists.
            </p>

            <div className="home-hero-actions">
              <a href="#current-members" className="home-btn home-btn--secondary">
                Meet Current Members &darr;
              </a>
              <a href="#council-charter" className="home-btn home-btn--secondary">
                Responsibilities &amp; Qualifications &darr;
              </a>
            </div>
          </section>

          {/* 2. SECTION 1: CURRENT MEMBERS (Full-Width Stacked Rows) */}
          <section
            className="home-contrast-band"
            id="current-members"
            aria-labelledby="current-members-title"
          >
            <div className="home-band-inner">
              <header className="home-section-header">
                <span className="home-hero-tag">Active Governance</span>
                <h2 id="current-members-title">Current Council Members</h2>
                <p>
                  Founding practitioners guiding technical rigor and
                  certification integrity.
                </p>
              </header>

              <div className="home-member-stack">
                {currentMembers.map((member) => (
                  <MemberRow key={member.id} member={member} />
                ))}
              </div>
            </div>
          </section>

          {/* 3. SECTION 2: RESPONSIBILITIES, TIME COMMITMENT & QUALIFICATIONS */}
          <section
            className="home-curriculum-section"
            id="council-charter"
            aria-labelledby="council-charter-title"
          >
            <header className="home-section-header">
              <span className="home-hero-tag">
                Council Charter &amp; Open Seats
              </span>
              <h2 id="council-charter-title">
                Responsibilities, Commitment &amp; Qualifications
              </h2>
              <p>
                We selectively welcome seasoned practitioners who want to raise
                the bar for how software is evaluated.
              </p>
            </header>

            {/* Responsibilities 3-Column Grid */}
            <div className="home-curriculum-grid">
              {councilResponsibilities.map((item) => (
                <article key={item.title} className="home-pillar-card">
                  <div className="home-card-top-row">
                    <span className="home-track-step">{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="home-pillar-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Commitment & Qualifications 2-Column Grid */}
          <section
            className="home-curriculum-section"
            aria-label="Time Commitment and Qualifications"
          >
            <div className="home-grid-2">
              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Cadence &amp; Scope</span>
                </div>
                <h3>Time Commitment</h3>
                <ul className="home-compare-list">
                  <li>
                    <strong>1 Virtual Hour per Month:</strong> A focused
                    monthly working session to review rubric updates and
                    calibrate evaluation standards.
                  </li>
                  <li>
                    <strong>~30 Minutes Async Prep:</strong> Lightweight review
                    of proposed Check Case benchmarks or curriculum drafts before
                    the monthly sync.
                  </li>
                  <li>
                    <strong>1-Year Renewable Term:</strong> Clear annual
                    check-ins so seats remain active, engaged, and respectful of
                    busy engineering schedules.
                  </li>
                </ul>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Who Should Apply</span>
                </div>
                <h3>Qualifications</h3>
                <ul className="home-compare-list">
                  {councilQualifications.map((qual) => (
                    <li key={qual}>{qual}</li>
                  ))}
                </ul>
              </article>
            </div>

            <div className="home-form-notice">
              <strong>Governance Boundary:</strong> Service on the Advisory
              Council is purely an intellectual and technical standards role.
              Council members carry{" "}
              <strong>
                zero fiduciary, legal, or financial liability
              </strong>{" "}
              over <strong>Product Owner in Test Society, LLC</strong>.
            </div>
          </section>

          {/* 4. SECTION 3: PAST MEMBERS (Renders automatically once pastMembers has entries) */}
          {pastMembers.length > 0 && (
            <section
              className="home-contrast-band"
              id="past-members"
              aria-labelledby="past-members-title"
            >
              <div className="home-band-inner">
                <header className="home-section-header">
                  <span className="home-hero-tag">Alumni</span>
                  <h2 id="past-members-title">Past Council Members</h2>
                  <p>
                    Practitioners who previously contributed their time and
                    expertise to shape the POT™ standards.
                  </p>
                </header>

                <div className="home-member-stack">
                  {pastMembers.map((member) => (
                    <MemberRow key={member.id} member={member} />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 5. INQUIRY DIALOGUE (PRSNUTTAR) */}
          <section
            className="home-curriculum-section"
            id="council-dialogue"
          >
            <PrsnUttar
              id="council-inquiry"
              heading="Council Charter Realities"
              colorClass="blue"
              qaPairs={councilInquiries}
            />
          </section>

          {/* 6. DARK NAVY RECRUITMENT CALLOUT BAND */}
          <section
            className="home-advisory-card"
            aria-labelledby="join-council-title"
          >
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Founding Seats Open</span>
              <h2 id="join-council-title">
                Interested in Serving on the Advisory Council?
              </h2>
              <p>
                If you have spent a decade in the software trenches and care
                about moving quality beyond ticket-checking and flaky scripts,
                share your background with us.
              </p>
            </div>

            <div className="home-advisory-actions">
              <Link to="/contact-us" className="home-submit-btn">
                Express Interest via Contact Us &rarr;
              </Link>
              <div className="home-forensics-strip">
                <span>1 hr / month</span>
                <span>&bull;</span>
                <span>Zero legal liability</span>
                <span>&bull;</span>
                <Link to="/pot-manifesto">Read the POT Manifesto &rarr;</Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}

export default memo(AdvisoryCouncil);