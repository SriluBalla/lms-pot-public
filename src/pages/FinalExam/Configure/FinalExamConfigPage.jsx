import ConfigFinalExam from "@components/Exam/Config/ConfigFinalExam.jsx";
import Layout from "@components/Layout/Layout.jsx";
import TabbedPanel from "@components/UI/TabbedPanel.jsx";
import HeroHeading from "@hero/HeroHeading.jsx";
import "@styles/main.css";

// 🔐 MANUAL CONTROL: Assign cert UUIDs here
const CERT_TABS = [
  {
    key: "cert1",
    label: "Testing",
    cert_id: "58593595-5137-49cf-b41f-17ab5cac4d4b", 
    colorClass: "lite-blue",
  },
  {
    key: "cert2",
    label: "Testing Two",
    cert_id: "ebed7fd9-8b74-4732-a034-0247e03ba9f0", 
    colorClass: "yellow",
  },
  {
    key: "cert3",
    label: "Test two",
    cert_id: "284f1f70-3644-4459-82a6-682f61d2c88d", 
    colorClass: "green",
  },
];

export default function FinalExamConfigPage() {
  const tabs = CERT_TABS.map(({ key, label, colorClass }) => ({
    key,
    label,
    colorClass,
  }));

  const children = CERT_TABS.reduce((acc, { key, cert_id, label }) => {
    acc[key] = (
      <div>
        <ConfigFinalExam certificate_id={cert_id} />
      </div>
    );
    return acc;
  }, {});

  return (
    <Layout
      title="Final Exam Questions"
      description="Config page for FINAL EXAM Quizzes"
    >
      <div className="body__outline">

        <HeroHeading
          heading="Configure Final Exam Questions by Certificate"
          description="Manually define how many questions to pull per chapter and type for each certification."
        />
<div className="add-question-wrapper">
        <TabbedPanel tabs={tabs} defaultTab={tabs[0].key}>
          {children}
        </TabbedPanel>
        </div>
      </div>
    </Layout>
  );
}
