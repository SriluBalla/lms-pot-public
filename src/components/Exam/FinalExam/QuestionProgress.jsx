import React from "react";

const QuestionProgress = ({ current, total, answered, correct }) => {
  return (
    <div className="progress-tracker">
      <p className="qst-progress-text">
        ✅ {correct} Correct / 📝 {answered} Answered / 📋 {total} Total
      </p>
    </div>
  );
};


export default QuestionProgress;
