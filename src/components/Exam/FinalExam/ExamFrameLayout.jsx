import "@styles/FinalExam/FinalExam.css";

const ExamFrameLayout = ({ children }) => {
  const logoImg = `${import.meta.env.BASE_URL}images/global/Logo.png`;

  return (
    <div className="final-exam-frame">
      <header className="final-exam-header">
        <div className="fe-header">
          <img src={logoImg} alt="Logo" />
          <h2 className="fe-logo-text" id="logoText-fe">
            Product Owner in Test™
          </h2>
        </div>
      </header>

      {/* Exam Content */}
      <main className="final-exam-main-content">{children}</main>

      <footer className="fe-footer">
        <p className="center">Break a Leg! 🧠 You got this!</p>
      </footer>
    </div>
  );
};

export default ExamFrameLayout;
