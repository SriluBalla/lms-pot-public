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

export default function FinalMatchColumns({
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
  const [answers, setAnswers] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    const fetchQuestions = async () => {
      if (!certificateId || chapterIds.length === 0) {
        setQuestions([]);
        return;
      }

      const { data: configData, error: configError } = await supabase
        .from("final_exam_config")
        .select("chapter_id, question_count")
        .eq("certificate_id", certificateId)
        .eq("question_type", "qa_matchcolumns");

      if (configError || !configData || configData.length === 0) {
        setMessage({
          type: "info",
          text: "ℹ️ No final exam configuration found for Match the Columns.",
        });
        return;
      }

      let allQuestions = [];

      for (const config of configData) {
        const { data, error } = await supabase
          .from("qa_matchcolumns")
          .select("*")
          .eq("chapter_id", config.chapter_id)
          .eq("is_approved", true)
          .order("created_at", { ascending: true })
          .limit(config.question_count);

        if (!error && data) {
          allQuestions.push(...data);
        }
      }

      setQuestions(allQuestions);
      setMessage({ type: "", text: "" });

      // ✅ Update questionIdMap
      const mapUpdate = {};
      for (const q of allQuestions) {
        mapUpdate[q.id] = {
          chapter_id: q.chapter_id,
          question_type: "matchcolumns",
        };
      }
      setQuestionIdMap((prev) => ({ ...prev, ...mapUpdate }));
    };

    fetchQuestions();
  }, [certificateId, chapterIds, setQuestionIdMap]);

  const normalize = (val) =>
    typeof val === "string" ? val.trim().toLowerCase() : "";

  const handleChange = (qId, rowKey, value) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        ...(prev[qId] || {}),
        [rowKey]: value,
      },
    }));
  };

  const handleSubmit = (questionId) => {
    const question = questions.find((q) => q.id === questionId);
    const userMatch = answers[questionId] || {};

    const pairs = [1, 2, 3, 4, 5]
      .map((i) => ({
        a: question[`option_${i}_a`],
        b: question[`option_${i}_b`],
        key: `row_${i}`,
      }))
      .filter((pair) => pair.a && pair.b);

    const hasAllSelected = pairs.every((_, i) =>
      userMatch[`row_${i + 1}`]?.trim()
    );

    if (!hasAllSelected) {
      setResults((prev) => ({
        ...prev,
        [questionId]: "ℹ️ Please complete all matches",
      }));
      return;
    }

    const isCorrect = pairs.every((pair, i) => {
      const user = normalize(userMatch[`row_${i + 1}`]);
      const actual = normalize(pair.b);
      return user === actual;
    });

    setSubmitted((prev) => ({ ...prev, [questionId]: true }));
    setResults((prev) => ({
      ...prev,
      [questionId]: isCorrect
        ? "✅ All matches correct!"
        : "❌ Some matches are incorrect.",
    }));

    if (onAnswer) onAnswer(isCorrect);
  };

  return (
    <div className="grade-question-wrapper">
      <Msg_in_Body type={message.type} text={message.text} />

      {questions.length === 0 && message.text === "" && (
        <Msg_in_Body
          type="info"
          text="ℹ️ No Match the Columns questions found for this certificate."
          persist
        />
      )}

      {questions.map((q, i) => {
        const pairs = [1, 2, 3, 4, 5]
          .map((idx) => ({
            a: q[`option_${idx}_a`],
            b: q[`option_${idx}_b`],
            key: `row_${idx}`,
          }))
          .filter((pair) => pair.a && pair.b);

        const optionsB = shuffleArray(pairs.map((p) => p.b));

        return (
          <div key={q.id} className="card-qst orange">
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
              <table className="table-match">
                <thead>
                  <tr>
                    <th>Match This</th>
                    <th>With This</th>
                  </tr>
                </thead>
                <tbody>
                  {pairs.map((pair) => (
                    <tr key={pair.key}>
                      <td>{pair.a}</td>
                      <td>
                        <select
                          disabled={submitted[q.id]}
                          value={answers[q.id]?.[pair.key] || ""}
                          onChange={(e) =>
                            handleChange(q.id, pair.key, e.target.value)
                          }
                        >
                          <option value="">--Select--</option>
                          {optionsB.map((opt, j) => (
                            <option key={j} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {!submitted[q.id] && (
                <div className="center">
                  <ButtonSubmit type="submit" label="Submit Answer" />
                </div>
              )}

              {submitted[q.id] && (
                <Msg_in_Body
                  type={
                    results[q.id]?.includes("correct") ? "success" : "error"
                  }
                  text={results[q.id]}
                  persist
                />
              )}

              {!submitted[q.id] &&
                results[q.id] === "ℹ️ Please complete all matches" && (
                  <Msg_in_Body type="info" text={results[q.id]} />
                )}
            </form>
          </div>
        );
      })}
    </div>
  );
}
