import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";
import ButtonSubmit from "../../Button/ButtonSubmit";
import Msg_in_Body from "../../Message/Msg_in_Body";

export default function FinalFillInTheBlank({
  certificateId,
  chapterIds,
  onAnswer,
  submitted,
  setSubmitted,
  results,
  setResults,
  setQuestionIdMap, // ✅ NEW
}) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!certificateId || chapterIds.length === 0) return;

    const fetchQuestions = async () => {
      const { data: configData, error: configError } = await supabase
        .from("final_exam_config")
        .select("chapter_id, question_count")
        .eq("certificate_id", certificateId)
        .eq("question_type", "qa_fillintheblank");

      if (configError || !configData) {
        setMessage({ type: "error", text: "❌ Failed to load configuration." });
        return;
      }

      const chapterToLimit = {};
      configData.forEach(({ chapter_id, question_count }) => {
        chapterToLimit[chapter_id] = question_count;
      });

      const promises = Object.entries(chapterToLimit).map(
        async ([chapterId, limit]) => {
          const { data, error } = await supabase
            .from("qa_fillintheblank")
            .select("*")
            .eq("chapter_id", chapterId)
            .eq("is_approved", true)
            .order("created_at", { ascending: true })
            .limit(limit);

          if (error) return [];
          return data || [];
        }
      );

      const allQuestions = (await Promise.all(promises)).flat();
      setQuestions(allQuestions);
      setMessage({ type: "", text: "" });

      // ✅ Populate questionIdMap
      const mapUpdate = {};
      for (const q of allQuestions) {
        mapUpdate[q.id] = {
          chapter_id: q.chapter_id,
          question_type: "fillintheblank",
        };
      }
      setQuestionIdMap((prev) => ({ ...prev, ...mapUpdate }));
    };

    fetchQuestions();
  }, [certificateId, chapterIds, setQuestionIdMap]);

  const handleSubmit = (questionId) => {
    const userAnswer = (answers[questionId] || "").trim().toLowerCase();
    const question = questions.find((q) => q.id === questionId);

    const validAnswers = [
      question.option_1,
      question.option_2,
      question.option_3,
      question.option_4,
      question.option_5,
    ]
      .filter((opt) => opt?.trim())
      .map((opt) => opt.trim().toLowerCase());

    if (!userAnswer) {
      setResults((prev) => ({
        ...prev,
        [questionId]: "ℹ️ Please enter an answer",
      }));
      return;
    }

    const isCorrect = validAnswers.includes(userAnswer);

    setSubmitted((prev) => ({ ...prev, [questionId]: true }));
    setResults((prev) => ({
      ...prev,
      [questionId]: isCorrect
        ? "✅ Correct!"
        : `❌ Incorrect. Acceptable: ${validAnswers.join(", ")}`,
    }));

    if (onAnswer) onAnswer(isCorrect);
  };

  return (
    <div className="grade-question-wrapper">
      <Msg_in_Body type={message.type} text={message.text} />

      {questions.length === 0 && (
        <Msg_in_Body
          type="info"
          text="ℹ️ Questions not configured for Fill in the blanks."
          persist
        />
      )}

      {questions.map((q, i) => (
        <div key={q.id} className="card-qst navy">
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
            <input
              className="text-input fillin"
              type="text"
              disabled={submitted[q.id]}
              value={answers[q.id] || ""}
              onChange={(e) =>
                setAnswers((prev) => ({
                  ...prev,
                  [q.id]: e.target.value,
                }))
              }
              placeholder="Type your answer"
            />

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
              results[q.id] === "ℹ️ Please enter an answer" && (
                <Msg_in_Body type="info" text={results[q.id]} />
              )}
          </form>
        </div>
      ))}
    </div>
  );
}
