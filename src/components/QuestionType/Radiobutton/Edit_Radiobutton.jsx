import { useState } from "react";
import ButtonAction from "../../Button/ButtonAction";
import LexicalEditor from "../../Input/Input_LexicalEditor";

export default function EditRadiobutton({ question, onSave, onCancel }) {
  const stripHtml = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  const [questionText, setQuestionText] = useState(
    stripHtml(question.question_text)
  );

  const [options, setOptions] = useState([
    question.option_a,
    question.option_b,
    question.option_c,
    question.option_d,
    question.option_e,
  ]);
  const [correct, setCorrect] = useState(question.is_correct);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const handleSave = () => {
    const filled = options.filter((opt) => opt.trim() !== "");
    if (!questionText.trim() || filled.length < 2 || !correct) {
      setMessage({
        type: "error",
        text: "Please enter at least 2 options, question text, and select the correct answer.",
      });
      return;
    }

    onSave({
      id: question.id,
      question_text: questionText,
      options,
      is_correct: correct,
    });
  };

  const labels = ["A", "B", "C", "D", "E"];

  return (
    <form className="card-qst">
      <form className="checkbox-form yellow">
        <LexicalEditor
          id="radiobutton"
          name="radiobutton"
          label="Radio Button (One Correct Answers)"
          placeholder="Retype a suitable question"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          maxLength={1000}
          height="1rem"
          required
          className="text-area"
        />


        <label>
          <strong>Options:</strong>
        </label>

        {labels.map((label, index) => (
          <div key={label} className="option-row">
            <input
              type="text"
              value={options[index]}
              onChange={(e) => handleOptionChange(index, e.target.value)}
              placeholder={`Option ${label}`}
            />
            <label>
              <input
                type="radio"
                name="correctAnswer"
                value={label}
                checked={correct === label}
                onChange={() => setCorrect(label)}
              />
              Correct
            </label>
          </div>
        ))}

        <div className="submit-row">
          <ButtonAction
            id={`save-${question.id}`}
            label="Save Question"
            onClick={handleSave}
          />
          <ButtonAction
            id={`cancel-${question.id}`}
            label="Cancel"
            onClick={onCancel}
          />
        </div>
      </form>
    </form>
  );
}
