// src/components/QuestionTypes/View_ShortAnswer.jsx
import React, { memo } from "react";
import "@styles/main.css";

function ViewShortAnswer({
  question = {},
  value = "",
  onChange,
  colorClass = "purple",
  placeholder = "Provide details or architectural context...",
  rows = 4,
}) {
  // Extract guidance notes/prompts if present (supports array or option_1..4 fields)
  const guidancePoints = Array.isArray(question.options)
    ? question.options
    : [1, 2, 3, 4]
        .map((i) => question[`option_${i}`])
        .filter((opt) => opt?.trim());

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

      {guidancePoints.length > 0 && (
        <ul className="bullet-dash" style={{ marginBottom: "0.85rem" }}>
          {guidancePoints.map((point, idx) => (
            <li key={idx}>
              <span className="qst-opt" style={{ fontSize: "0.9rem", color: "#475569" }}>
                {point}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="short-answer-input">
        <textarea
          id={`short-answer-${question.id}`}
          name={`short-answer-${question.id}`}
          rows={rows}
          className="text-input"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          style={{
            width: "100%",
            boxSizing: "border-box",
            resize: "vertical",
            fontFamily: "inherit",
          }}
        />
      </div>
    </div>
  );
}

export default memo(ViewShortAnswer);