// src/components/QuestionTypes/View_TrueFalse.jsx
import React, { memo } from "react";
import "@styles/main.css";

function ViewTrueFalse({
  question = {},
  selectedValue = null,
  onChange,
  colorClass = "red",
}) {
  const options = [
    { id: "true", option_text: "True", value: true },
    { id: "false", option_text: "False", value: false },
  ];

  const handleSelect = (val) => {
    if (onChange) {
      onChange(question.id, val);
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

      <ul className="bullet-no">
        {options.map((opt) => {
          const isChecked = selectedValue === opt.value;

          return (
            <li key={opt.id}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  cursor: "pointer",
                }}
              >
                <input
                  className="check-grade"
                  type="radio"
                  name={`tf-${question.id}`}
                  value={opt.id}
                  checked={isChecked}
                  onChange={() => handleSelect(opt.value)}
                />
                <span className="qst-opt">{opt.option_text}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default memo(ViewTrueFalse);