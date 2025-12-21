import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";
import ButtonSubmit from "../../Button/ButtonSubmit";
import Msg_in_Body from "../../Message/Msg_in_Body";

const shuffleArray = (array) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export default function FinalCheckbox({
  certificateId,
  chapterIds,
  onAnswer,
  submitted,
  setSubmitted,
  results,
  setResults,
  setQuestionIdMap,
}) {
  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [selectedAnswers, setSelectedAnswers] = useState({});

  useEffect(() => {
    if (!certificateId || chapterIds.length === 0) {
      setQuestions([]);
      return;
    }

    const fetchQuestions = async () => {
      const { data: configData, error: configError } = await supabase
        .from("final_exam_config")
        .select("chapter_id, question_count")
        .eq("certificate_id", certificateId)
        .eq("question_type", "qa_checkbox");

      if (configError || !configData || configData.length === 0) {
        setMessage({
          type: "info",
          text: "ℹ️ No questions configured for Final Checkbox.",
        });
        return;
      }

      let allQuestions = [];

      for (const config of configData) {
        const { data, error } = await supabase
          .from("qa_checkbox")
          .select("*")
          .eq("chapter_id", config.chapter_id)
          .eq("is_approved", true)
          .order("created_at", { ascending: true })
          .limit(config.question_count || 0);

        if (!error && data && data.length > 0) {
          const transformed = data.map((q) => {
            const options = shuffleArray(
              [1, 2, 3, 4, 5]
                .map((i) => {
                  const text = q[`option_${i}`];
                  const correct = q[`is_correct_${i}`];
                  if (!text) return null;
                  return {
                    id: `opt_${q.id}_${i}`,
                    option_text: text,
                    is_correct: correct,
                  };
                })
                .filter(Boolean)
            );

            return { ...q, options };
          });

          allQuestions = [...allQuestions, ...transformed];
        }
      }

      setQuestions(allQuestions);
      setMessage({ type: "", text: "" });

      // ✅ Populate questionIdMap
      const mapUpdate = {};
      for (const q of allQuestions) {
        mapUpdate[q.id] = {
          chapter_id: q.chapter_id,
          question_type: "checkbox",
        };
      }
      setQuestionIdMap((prev) => ({ ...prev, ...mapUpdate }));
    };

    fetchQuestions();
  }, [certificateId, chapterIds, setQuestionIdMap]);

  const handleToggle = (questionId, optionId) => {
    if (submitted[questionId]) return;

    setSelectedAnswers((prev) => {
      const current = prev[questionId] || [];
      return {
        ...prev,
        [questionId]: current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId],
      };
    });
  };

  const handleSubmit = (questionId) => {
    const question = questions.find((q) => q.id === questionId);
    const correctIds = question.options
      .filter((opt) => opt.is_correct)
      .map((opt) => opt.id);

    const selected = selectedAnswers[questionId] || [];

    if (selected.length === 0) {
      setResults((prev) => ({
        ...prev,
        [questionId]: "ℹ️ Please answer the question",
      }));
      return;
    }

    const isCorrect =
      selected.length === correctIds.length &&
      selected.every((id) => correctIds.includes(id));

    setSubmitted((prev) => ({ ...prev, [questionId]: true }));
    setResults((prev) => ({
      ...prev,
      [questionId]: isCorrect ? "✅ Correct!" : "❌ Incorrect.",
    }));

    if (onAnswer) onAnswer(isCorrect);
  };

  return (
    <div className="grade-question-wrapper">
      <Msg_in_Body type={message.type} text={message.text} />

      {questions.length === 0 && !message.text && (
        <Msg_in_Body
          type="info"
          text="ℹ️ Questions not configured for Final Checkbox."
        />
      )}

      {questions.map((q, i) => (
        <div key={q.id} className="card-qst lite-blue">
          <p className="qst-head">
            Q{i + 1}. {q.question_text}
          </p>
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
                      type="checkbox"
                      disabled={submitted[q.id]}
                      checked={selectedAnswers[q.id]?.includes(opt.id) || false}
                      onChange={() => handleToggle(q.id, opt.id)}
                    />
                    <p className="qst-opt">{opt.option_text}</p>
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
