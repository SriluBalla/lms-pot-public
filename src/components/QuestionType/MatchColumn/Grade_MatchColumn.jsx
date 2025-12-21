import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";
import ButtonSubmit from "../../Button/ButtonSubmit";
import Msg_in_Body from "../../Message/Msg_in_Body";

export default function GradeMatchColumns({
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
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    if (!chapterId) {
      setQuestions([]);
      return;
    }

    const fetchQuestions = async () => {
      let query = supabase
        .from("qa_matchcolumns")
        .select("*")
        .eq("chapter_id", chapterId)
        .eq("is_approved", true)
        .order("created_at", { ascending: true });

      if (mode === "practice") {
        const { data: config } = await supabase
          .from("qa_practice_question_config")
          .select("question_count")
          .eq("chapter_id", chapterId)
          .eq("question_type", "qa_matchcolumns")
          .single();

        const limit = config?.question_count ?? 0;

        if (limit === 0) {
          setQuestions([]);
          setMessage({
            type: "info",
            text: "ℹ️ No practice questions configured for Match the Columns.",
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
          text: "❌ Failed to load approved Match the Columns questions.",
        });
        setQuestions([]);
        return;
      }

      setQuestions(data || []);
      setMessage({ type: "", text: "" });
    };

    fetchQuestions();
  }, [chapterId, mode]);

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
      {/* <Msg_in_Body type={message.type} text={message.text} /> */}

      {questions.length === 0 && !message.text && (
        <Msg_in_Body
          type="info"
          text="ℹ️ No Match the Columns questions found for this chapter."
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

        const optionsB = pairs.map((p) => p.b); // no shuffle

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
