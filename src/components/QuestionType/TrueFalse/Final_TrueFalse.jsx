import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";
import ButtonSubmit from "../../Button/ButtonSubmit";
import Msg_in_Body from "../../Message/Msg_in_Body";

export default function FinalTrueFalse({
  certificateId,
  chapterIds = [],
  onAnswer,
  submitted,
  setSubmitted,
  results,
  setResults,
  setQuestionIdMap, // ✅ NEW
}) {
  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [selectedAnswers, setSelectedAnswers] = useState({});

  useEffect(() => {
    if (!certificateId || chapterIds.length === 0) return;

    const fetchQuestions = async () => {
      const { data: configRows, error: configError } = await supabase
        .from("final_exam_config")
        .select("chapter_id, question_count")
        .eq("certificate_id", certificateId)
        .eq("question_type", "qa_truefalse");

      if (configError || !configRows || configRows.length === 0) {
        setMessage({
          type: "info",
          text: "ℹ️ No True/False configuration found.",
        });
        setQuestions([]);
        return;
      }

      const allQuestions = [];
      for (const row of configRows) {
        const { data: qst, error: qstError } = await supabase
          .from("qa_truefalse")
          .select("*")
          .eq("chapter_id", row.chapter_id)
          .eq("is_approved", true)
          .order("created_at", { ascending: true })
          .limit(row.question_count || 0);

        if (qstError) continue;
        allQuestions.push(...(qst || []));
      }

      setQuestions(allQuestions);
      setMessage({ type: "", text: "" });

      // ✅ Set questionIdMap
      const mapUpdate = {};
      for (const q of allQuestions) {
        mapUpdate[q.id] = {
          chapter_id: q.chapter_id,
          question_type: "truefalse",
        };
      }
      setQuestionIdMap((prev) => ({ ...prev, ...mapUpdate }));
    };

    fetchQuestions();
  }, [certificateId, chapterIds, setQuestionIdMap]);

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
      {questions.length === 0 && (
        <Msg_in_Body
          type="info"
          text="ℹ️ Questions not configured for True / False."
          persist
        />
      )}

      {questions.map((q) => (
        <div key={q.id} className="card-qst red">
          <h3>{q.question_text}</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(q.id);
            }}
            className="grade-form"
          >
            <ul className="bullet-no">
              {["True", "False"].map((value) => (
                <li key={value}>
                  <span>
                    <input
                      className="check-grade"
                      type="radio"
                      name={`question-${q.id}`}
                      value={value}
                      disabled={submitted[q.id]}
                      checked={selectedAnswers[q.id] === value}
                      onChange={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [q.id]: value,
                        }))
                      }
                    />
                    <p className="qst-opt">{value}</p>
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
                type={results[q.id]?.includes("Correct") ? "success" : "error"}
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
