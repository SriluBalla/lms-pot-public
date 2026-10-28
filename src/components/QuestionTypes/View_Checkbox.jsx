// src/components/QuestionTypes/View_Checkbox.jsx
import React, { memo } from "react";
import "@styles/main.css";

function ViewCheckbox({
  question = {},
  selectedValues = [],
  onChange,
  colorClass = "lite-blue",
}) {
  // Normalize options: handles structured array or flattened option_1..5 fields
  const options = Array.isArray(question.checkbox_options)
    ? question.checkbox_options
    : [1, 2, 3, 4, 5]
        .map((num) => {
          const text = question[`option_${num}`];
          const val = question[`value_${num}`] || `opt_${num}`;
          return text?.trim()
            ? { id: `opt_${num}`, option_text: text.trim(), value: val }
            : null;
        })
        .filter(Boolean);

  const handleToggle = (value) => {
    if (!onChange) return;

    const exists = selectedValues.includes(value);
    const nextValues = exists
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];

    onChange(question.id, nextValues);
  };

  return (
    <div className={`card-qst ${colorClass}`}>
      <p className="qst-head">{question.question_text}</p>
      
      {question.help_text && (
        <p className="qst-help-text" style={{ fontSize: "0.85rem", color: "#64748b", margin: "-0.5rem 0 0.75rem 0" }}>
          {question.help_text}
        </p>
      )}

      <ul className="bullet-no">
        {options.map((opt) => {
          const optValue = opt.value ?? opt.id;
          const isChecked = selectedValues.includes(optValue);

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
                  type="checkbox"
                  value={optValue}
                  checked={isChecked}
                  onChange={() => handleToggle(optValue)}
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

export default memo(ViewCheckbox);