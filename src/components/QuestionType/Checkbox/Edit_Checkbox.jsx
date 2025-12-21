import { useState } from "react";
import ButtonAction from "../../Button/ButtonAction";
import LexicalEditor from "../../Input/Input_LexicalEditor";

export default function EditCheckbox({ question, onSave, onCancel }) {
  const stripHtml = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  const [questionText, setQuestionText] = useState(
    stripHtml(question.question_text)
  );
  const [options, setOptions] = useState(question.checkbox_options);

  const handleOptionChange = (index, field, value) => {
    const updated = [...options];
    updated[index] = { ...updated[index], [field]: value };
    setOptions(updated);
  };

  const handleSave = () => {
    onSave({
      id: question.id,
      question_text: questionText.trim(),
      options,
    });
  };

  return (
    <form className="card-qst">
      <form className="checkbox-form lite-blue">
        <LexicalEditor
          id="checkboxes"
          name="checkboxes"
          label="Checkbox (Multiple Correct Answers)"
          placeholder="Type away the Question. Checkbox ON for all the correct options"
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

        {options.map((opt, index) => (
          <div key={opt.id || index} className="option-row">
            <input
              type="text"
              value={opt.option_text || opt[`option_${index + 1}`] || ""}
              onChange={(e) =>
                handleOptionChange(index, "option_text", e.target.value)
              }
              placeholder={`Option ${index + 1}`}
            />
            <label>
              <input
                className="check-box"
                type="checkbox"
                checked={
                  opt.is_correct || opt[`is_correct_${index + 1}`] || false
                }
                onChange={(e) =>
                  handleOptionChange(index, "is_correct", e.target.checked)
                }
              />
              Correct
            </label>
          </div>
        ))}
      </form>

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
  );
}
