// src/components/Exam/ExamResultTable.jsx
import React from "react";
import PropTypes from "prop-types";

const ExamResultTable = ({ results = [], chapterNames = {} }) => {
  const totalCorrect = results.reduce(
    (sum, r) => sum + r.correct_answers,
    0
  );
  const totalQuestions = results.reduce(
    (sum, r) => sum + r.questions_total,
    0
  );
  const percent =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const renderScoreBanner = () => {
    if (percent < 74) {
      return (
        <p className="msg-wrapper msg-error">
          ❌ {percent}% – FAIL: Please try again. You are almost there.
        </p>
      );
    } else if (percent === 75) {
      return (
        <p className="msg-wrapper msg-warn">
          ⚠️ {percent}% – Conditional Pass: Interview Required.
        </p>
      );
    } else if (percent >= 85) {
      return (
        <p className="msg-wrapper msg-success">
          ✅ {percent}% – Passed! Congratulations!
        </p>
      );
    } else {
      return (
        <p className="msg-wrapper msg-info">
          {percent}% – Keep going! You’re making progress.
        </p>
      );
    }
  };

  if (results.length === 0) {
    return <p>No results found.</p>;
  }

  return (
    <div className="body__outline">
      {renderScoreBanner()}

      <table className="table results">
        <thead>
          <tr>
            <th>Chapter</th>
            <th>Correct / Total</th>
            <th>Score %</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, index) => (
            <tr key={index}>
              <td>{chapterNames[r.chapter_id] || r.chapter_id}</td>
              <td>
                {r.correct_answers} / {r.questions_total}
              </td>
              <td>
                {r.questions_total > 0
                  ? `${Math.round(
                      (r.correct_answers / r.questions_total) * 100
                    )}%`
                  : "0%"}
              </td>
            </tr>
          ))}

          <tr className="total">
            <td>Total</td>
            <td>
              {totalCorrect} / {totalQuestions}
            </td>
            <td>{percent}%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

ExamResultTable.propTypes = {
  results: PropTypes.arrayOf(
    PropTypes.shape({
      chapter_id: PropTypes.number.isRequired,
      correct_answers: PropTypes.number.isRequired,
      questions_total: PropTypes.number.isRequired,
    })
  ),
  chapterNames: PropTypes.object,
};

export default ExamResultTable;
