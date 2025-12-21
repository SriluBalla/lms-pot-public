import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useState } from "react";
import ButtonSubmit from "../../Button/ButtonSubmit";
import LexicalEditor from "../../Input/Input_LexicalEditor";
import Msg_in_Body from "../../Message/Msg_in_Body";
import PopupMessage from "../../Message/Msg_in_Popup";

export default function AddFillInTheBlank({ chapterId, user, colorClass }) {
  const [question, setQuestion] = useState("");
  const [answers, setAnswers] = useState(["", "", "", "", ""]);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleAnswerChange = (index, value) => {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const filled = answers.filter((a) => a.trim() !== "");

    if (!chapterId || !question.trim() || filled.length === 0) {
      setMessage({
        type: "error",
        text: "Please enter a question and at least one correct answer.",
      });
      return;
    }

    const payload = {
      chapter_id: chapterId,
      question_text: question,
      option_1: answers[0],
      option_2: answers[1],
      option_3: answers[2],
      option_4: answers[3],
      option_5: answers[4],
      created_by: user?.id,
    };

    const { error } = await supabase.from("qa_fillintheblank").insert(payload);

    if (error) {
      console.error("Error saving fill-in-the-blank:", error.message);
      setMessage({ type: "error", text: "Failed to save the question." });
    } else {
      setMessage({
        type: "success",
        text: "Fill in the Blank question saved successfully!",
      });
      setQuestion("");
      setAnswers(["", "", "", "", ""]);
    }
  };

  return (
    <form className="checkbox-form navy" onSubmit={handleSubmit}>
      <Msg_in_Body type={message.type} text={message.text} />
      <PopupMessage
        type={message.type}
        message={message.text}
        onClose={() => setMessage({ type: "", text: "" })}
      />
      <LexicalEditor
        id="fib-question"
        name="fib-question"
        label="Fill in the Blank"
        placeholder="Type the question with a blank (e.g., The capital of France is _____.)"
        value={question}
        onChange={setQuestion}
        maxLength={1000}
        height="1rem"
        required
        className="text-area"
      />

      <label>
        <strong>Acceptable Answers:</strong>
      </label>
      {answers.map((answer, index) => (
        <input
          key={index}
          type="text"
          placeholder={`Answer ${index + 1}`}
          value={answer}
          onChange={(e) => handleAnswerChange(index, e.target.value)}
          className="text-input"
        />
      ))}

      <div className="center">
        <ButtonSubmit
          data-testid="saveFillInTheBlank"
          label="Save Fill in the Blank Question"
        />
      </div>
    </form>
  );
}
