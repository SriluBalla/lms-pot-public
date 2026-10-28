// src/components/QuestionTypes/View_Radiobutton.jsx
import React, { memo } from "react";
import "@styles/main.css";

function ViewRadioButton({
  question = {},
  selectedValue = "",
  onChange,
  colorClass = "yellow",
}) {
  // Normalize options: handles structured array or flattened option_a..e fields
  const options = Array.isArray(question.options)
    ? question.options.map((opt, idx) => {
        if (typeof opt === "string") {
          return { id: `opt_${idx}`, option_text: opt, value: opt };
        }
        return {
          id: opt.id || `opt_${idx}`,
          option_text: opt.option_text || opt.text,
          value: opt.value ?? opt.id ?? opt.text,
        };
      })
    : ["a", "b", "c", "d", "e"]
        .map((key) => {
          const text = question[`option_${key}`];
          const val = question[`value_${key}`] || key.toUpperCase();
          return text?.trim()
            ? {
                id: `opt_${key}`,
                option_text: text.trim(),
                value: val,
              }
            : null;
        })
        .filter(Boolean);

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
          const optValue = opt.value ?? opt.id;
          const isChecked = String(selectedValue) === String(optValue);

          return (
            <li key={opt.id}>
              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.5rem",
                  cursor: "pointer",
                }}
              >
                <input
                  className="check-grade"
                  type="radio"
                  name={`question-${question.id}`}
                  value={optValue}
                  checked={isChecked}
                  onChange={() => handleSelect(optValue)}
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

export default memo(ViewRadioButton);