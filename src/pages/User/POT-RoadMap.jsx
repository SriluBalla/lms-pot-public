import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";

const roadmap = [
  {
    section: "Pre-Qualify",
    milestones: [
      {
        label: "Find a Leader",
        description: "Find a mentor/admin who will guide you in your journey.",
        status: "done",
      },
      {
        label: "Furnish Profile Card",
        description:
          "Complete your profile by adding your Profile Picture (your face), Your Legal name and preferred name, And all the fields available in a yours but organziationally acceptable tone. Get it approved by your Lead",
        status: "done",
      },
      {
        label: "Clear Preliminary Interview",
        description: "Basic screening to assess background and eligibility.",
        status: "in-progress",
      },
    ],
  },
  {
    section: "Quality Assistant Certification",
    milestones: [
      {
        label: "Tech Exam",
        description: "Assessment on programming, SDLC, DB, APIs.",
        status: "todo",
      },
      {
        label: "Check Cases Exam",
        description: "Pass exam and get 5 check cases approved.",
        status: "todo",
      },
      {
        label: "Issues Exam",
        description: "Pass exam and get 5 issues approved.",
        status: "todo",
      },
      {
        label: "QA Certified",
        description: "Earned after completing exams and submissions.",
        status: "todo",
      },
    ],
  },
  {
    section: "POT Certification",
    milestones: [
      {
        label: "POT Interview",
        description: "Must have 5+ years of technical experience.",
        status: "todo",
      },
      {
        label: "POT Exam",
        description: "Pass with a score of 85% or more.",
        status: "todo",
      },
      {
        label: "POT Certified",
        description: "Final certificate issued after all steps.",
        status: "todo",
      },
    ],
  },
];

const getStatusEmoji = (status) => {
  switch (status) {
    case "done":
      return "✅";
    case "in-progress":
      return "🟡";
    default:
      return "⬜";
  }
};

const PotRoadMapPage = () => {
  return (
    <Layout
      title="POT RoadMap"
      description="Come here to view your POT roadmap"
    >
      <div className="body__outline">
        <div className="main-body">
          <HeroHeading
            colorClass=""
            heading="📍 Your Product Owner in Test (POT) Journey"
            description={
              <>
                Each milestone must be completed and approved before you become
                certified.
              </>
            }
          />
          <div className="pot-roadmap-container">
            <div className="milestone-grid">
              {roadmap.map((section, sectionIdx) => (
                <div key={sectionIdx} className="roadmap-section">
                  <h3 className="section-title">🔹 {section.section}</h3>
                  {section.milestones.map((milestone, idx) => (
                    <div key={idx} className={`milestone ${milestone.status}`}>
                      <h4>
                        {getStatusEmoji(milestone.status)} {milestone.label}
                      </h4>
                      <p>{milestone.description}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PotRoadMapPage;
