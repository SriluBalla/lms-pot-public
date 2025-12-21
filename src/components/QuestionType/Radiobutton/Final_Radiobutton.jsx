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

export default function FinalRadiobutton({
  certificateId,
  chapterIds = [],
  submitted,
  setSubmitted,
  results,
  setResults,
  onAnswer,
  setQuestionIdMap, // ✅ NEW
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
        .eq("question_type", "qa_radiobutton");

      const chapterToLimit = {};
      for (const row of configData || []) {
        if (row.chapter_id && row.question_count > 0) {
          chapterToLimit[row.chapter_id] = row.question_count;
        }
      }

      let allQuestions = [];

      for (const chapterId of chapterIds) {
        const limit = chapterToLimit[chapterId] || 0;
        if (limit === 0) continue;

        const { data, error } = await supabase
          .from("qa_radiobutton")
          .select("*")
          .eq("chapter_id", chapterId)
          .eq("is_approved", true)
          .order("created_at", { ascending: true })
          .limit(limit);

        if (error) continue;

        const transformed = (data || []).map((q) => {
          const options = shuffleArray(
            ["A", "B", "C", "D", "E"]
              .map((letter) => ({
                id: `opt_${q.id}_${letter}`,
                value: letter,
                text: q[`option_${letter.toLowerCase()}`],
              }))
              .filter((opt) => opt.text?.trim())
          );

          return { ...q, options };
        });

        allQuestions.push(...transformed);
      }

      setQuestions(allQuestions);
      setMessage({ type: "", text: "" });

      // ✅ Update questionIdMap
      const mapUpdate = {};
      for (const q of allQuestions) {
        mapUpdate[q.id] = {
          chapter_id: q.chapter_id,
          question_type: "radiobutton",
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
