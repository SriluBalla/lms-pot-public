import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";
import ButtonSubmit from "../../Button/ButtonSubmit";
import Msg_in_Body from "../../Message/Msg_in_Body";

export default function GradeRadiobutton({
  chapterId,
  mode = "grade",
  onAnswer,
  submitted,
  setSubmitted,
  results,
  setResults,
}) {
  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [selectedAnswers, setSelectedAnswers] = useState({});

  useEffect(() => {
    if (!chapterId) return setQuestions([]);

    let query = supabase
      .from("qa_radiobutton")
      .select("*")
      .eq("chapter_id", chapterId)
      .eq("is_approved", true)
      .order("created_at", { ascending: true });

    const fetchQuestions = async () => {
      if (mode === "practice") {
        const { data: config, error: configError } = await supabase
          .from("qa_practice_question_config")
          .select("question_count")
          .eq("chapter_id", chapterId)
          .eq("question_type", "qa_radiobutton")
          .single();

        const limit = config?.question_count ?? 0;

        if (limit === 0) {
          setQuestions([]);
          setMessage({
            type: "info",
            text: "ℹ️ No practice questions configured for Radio Buttons.",
          });
          return;
        }

        if (limit > 0) query = query.limit(limit);
      }

      const { data, error } = await query;
      if (error) {
        setMessage({ type: "error", text: "❌ Failed to load questions." });
        setQuestions([]);
        return;
      }

      const transformed = data.map((q) => {
        const options = ["A", "B", "C", "D", "E"]
          .map((letter) => ({
            id: `opt_${q.id}_${letter}`,
            value: letter,
            text: q[`option_${letter.toLowerCase()}`],
          }))
          .filter((opt) => opt.text?.trim());

        return { ...q, options };
      });

      setQuestions(transformed);
      setMessage({ type: "", text: "" });
    };

    fetchQuestions();
  }, [chapterId, mode]);

  const handleSubmit = (questionId) => {
    const question = questions.find((q) => q.id === questionId);
    const selected = selectedAnswers[questionId];

    if (!selected) {
      setResults((prev) => ({
        ...prev,
        [questionId]: "ℹ️ Please answer the question",
      }));
      return;
    }

    const isCorrect =
      selected.trim().toUpperCase() ===
      String(question.is_correct).trim().toUpperCase();

    setSubmitted((prev) => ({ ...prev, [questionId]: true }));
    setResults((prev) => ({
      ...prev,
      [questionId]: isCorrect ? "✅ Correct!" : "❌ Incorrect.",
    }));
    if (onAnswer) onAnswer(isCorrect);
  };

  return (
    <div className="grade-question-wrapper">
      {/* <Msg_in_Body type={message.type} text={message.text} /> */}

      {questions.length === 0 && (
        <Msg_in_Body
          type="info"
          text="ℹ️ Questions not configured for Radiobuttons."
          persist
        />
      )}

      {questions.map((q) => (
        <div key={q.id} className="card-qst yellow">
          <h3>{q.question_text}</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(q.id);
            }}
            className="grade-form"
          >
            <ul className="bullet-no">
              {q.options.map((opt) => (
                <li key={opt.id}>
                  <span>
                    <input
                      className="check-grade"
                      type="radio"
                      name={`question-${q.id}`}
                      value={opt.value}
                      disabled={submitted[q.id]}
                      checked={selectedAnswers[q.id] === opt.value}
                      onChange={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [q.id]: opt.value,
                        }))
                      }
                    />
                    <p className="qst-opt">{opt.text}</p>
                  </span>
                </li>
              ))}
            </ul>

            {!submitted[q.id] && (
              <div className="center">
                <ButtonSubmit type="submit" label="Submit Answer" />
              </div>
            )}

            {submitted[q.id] && (
              <Msg_in_Body
                type={results[q.id].includes("Correct") ? "success" : "error"}
                text={results[q.id]}
                persist
              />
            )}

            {!submitted[q.id] &&
              results[q.id] === "ℹ️ Please answer the question" && (
                <Msg_in_Body type="info" text={results[q.id]} />
              )}
          </form>
        </div>
      ))}
    </div>
  );
}
