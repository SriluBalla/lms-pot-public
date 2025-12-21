import { useState } from "react";
import ButtonAction from "../../Button/ButtonAction";
import LexicalEditor from "../../Input/Input_LexicalEditor";

export default function EditTrueFalse({ question, onSave, onCancel }) {
  const stripHtml = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  const [questionText, setQuestionText] = useState(
    stripHtml(question.question_text)
  );
  const [isCorrect, setIsCorrect] = useState(question.is_correct);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleSave = () => {
    if (!questionText.trim()) {
      setMessage({
        type: "error",
        text: "Please enter the question text.",
      });
      return;
    }

    if (isCorrect !== true && isCorrect !== false) {
      setMessage({
        type: "error",
        text: "Please select True or False as the correct answer.",
      });
      return;
    }

    onSave({
      id: question.id,
      question_text: questionText,
      is_correct: isCorrect,
    });
  };

  return (
    <form className="card-qst">
      <form className="checkbox-form red">
        <LexicalEditor
          id="truefalse"
          name="truefalse"
          label="True / False"
          placeholder="Type away the Question."
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          maxLength={1000}
          height="1rem"
          required
          className="text-area"
        />

        <label>
          <strong>Select the correct answer:</strong>
        </label>

        <div className="option-row">
          <label>
            <input
              type="radio"
              name="truefalse"
              checked={isCorrect === true}
              onChange={() => setIsCorrect(true)}
            />
            True
          </label>
          <label>
            <input
              type="radio"
              name="truefalse"
              checked={isCorrect === false}
              onChange={() => setIsCorrect(false)}
            />
            False
          </label>
        </div>

        {message.text && (
          <p className={`msg-${message.type}`}>{message.text}</p>
        )}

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
