// src/components/QuestionTypes/View_FillInTheBlank.jsx
import React, { memo } from "react";
import "@styles/main.css";

function ViewTextField({
  question = {},
  value = "",
  onChange,
  colorClass = "navy",
  placeholder = "Type your response...",
}) {
  const handleChange = (e) => {
    if (onChange) {
      onChange(question.id, e.target.value);
    }
  };

  return (
    <div className={`card-qst ${colorClass}`}>
      <p className="qst-head">{question.question_text}</p>

      {question.help_text && (
        <p
          className="qst-help-text"
          style={{
            fontSize: "0.85rem",
            color: "#64748b",
            margin: "-0.5rem 0 0.75rem 0",
          }}
        >
          {question.help_text}
        </p>
      )}

      <div className="fill-answers">
        <input
          type="text"
          className="text-input"
          id={`blank-${question.id}`}
          name={`blank-${question.id}`}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}

export default memo(ViewTextField);