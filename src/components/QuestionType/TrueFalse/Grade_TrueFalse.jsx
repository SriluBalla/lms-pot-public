import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";
import ButtonSubmit from "../../Button/ButtonSubmit";
import Msg_in_Body from "../../Message/Msg_in_Body";

export default function GradeTrueFalse({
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

    const fetchQuestions = async () => {
      let query = supabase
        .from("qa_truefalse")
        .select("*")
        .eq("chapter_id", chapterId)
        .eq("is_approved", true)
        .order("created_at", { ascending: true });

      if (mode === "practice") {
        const { data: config } = await supabase
          .from("qa_practice_question_config")
          .select("question_count")
          .eq("chapter_id", chapterId)
          .eq("question_type", "qa_truefalse")
          .single();

        const limit = config?.question_count ?? 0;

        if (limit === 0) {
          setQuestions([]);
          setMessage({
            type: "info",
            text: "ℹ️ No practice questions configured for True / False.",
          });
          return;
        }

        if (limit > 0) {
          query = query.limit(limit);
        }
      }

      const { data, error } = await query;
      if (error) {
        setMessage({
          type: "error",
          text: "❌ Failed to load approved True / False questions.",
        });
        return setQuestions([]);
      }

      setQuestions(data || []);
      setMessage({ type: "", text: "" });
    };

    fetchQuestions();
  }, [chapterId, mode]);

  const handleSubmit = (questionId) => {
    const selected = selectedAnswers[questionId];
    const question = questions.find((q) => q.id === questionId);

    if (!selected) {
      setResults((prev) => ({
        ...prev,
        [questionId]: "ℹ️ Please answer the question",
      }));
      return;
    }

    const normalize = (val) => String(val).trim().toLowerCase();
    const isCorrect = normalize(selected) === normalize(question.is_correct);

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

      {questions.length === 0 && !message.text && (
        <Msg_in_Body
          type="info"
          text="ℹ️ No True / False questions found for this chapter."
          persist
        />
      )}

      {questions.map((q, i) => (
        <div key={q.id} className="card-qst red">
          <h3>{`Q${i + 1}. ${q.question_text}`}</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(q.id);
            }}
            className="grade-form"
          >
            <ul className="bullet-no">
              {["True", "False"].map((val) => (
                <li key={val}>
                  <span>
                    <input
                      className="check-grade"
                      type="radio"
                      name={`question-${q.id}`}
                      value={val}
                      disabled={submitted[q.id]}
                      checked={selectedAnswers[q.id] === val}
                      onChange={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [q.id]: val,
                        }))
                      }
                    />
                    <p className="qst-opt">{val}</p>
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
