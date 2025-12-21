import AdminPracticeConfig from "@components/Exam/Config/ConfigPracticeQuiz";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@hero/HeroHeading.jsx";
import "@styles/FinalExam/FinalExam.css";

const AdminPracticeConfigPage = () => {
  return (
    <Layout
      title="Quiz Config Practice Questions"
      description="Config page for Practice Quizes"
    >
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Configure Practice Questions for each chapter "
          description="For each Chapter, set number of questions to show by question types, checkboxes, radio buttons, true false,   "  
        />
        <AdminPracticeConfig />
      </div>
    </Layout>
  );
};

export default AdminPracticeConfigPage;
