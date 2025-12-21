import React from "react";
import Msg_in_Body from "../../Message/Msg_in_Body";

export default function FinalShortAnswer({
  data,
  onAnswer,
  userAnswer = "",
  isSubmitted,
  mode = "exam",
}) {
  const handleChange = (e) => {
    const value = e.target.value;
    onAnswer(value);
  };

  return (
    <div className="card-qst purple">
      <h3>{data.question_text}</h3>

      <textarea
        className="text-area"
        placeholder="Type your detailed answer here..."
        value={userAnswer || ""} // 💥 Forces empty string if undefined
        onChange={(e) => onAnswer(e.target.value)}
        disabled={isSubmitted}
      />

      {isSubmitted && mode === "practice" && (
        <Msg_in_Body
          type="info"
          text="📝 Short answer submitted. Your reviewer will assess and grade shortly."
        />
      )}

      {isSubmitted && mode === "exam" && (
        <Msg_in_Body
          type="info"
          text="✅ Submitted. This response will be manually reviewed."
        />
      )}
    </div>
  );
}
