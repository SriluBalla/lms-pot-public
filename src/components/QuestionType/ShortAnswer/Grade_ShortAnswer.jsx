import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";
import ButtonSubmit from "../../Button/ButtonSubmit";
import LexicalEditor from "../../Input/Input_LexicalEditor";
import Msg_in_Body from "../../Message/Msg_in_Body";

export default function GradeShortAnswer({ chapterId }) {
  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [results, setResults] = useState({});

  useEffect(() => {
    async function fetchApprovedQuestions() {
      if (!chapterId) return setQuestions([]);

      const { data: configData, error: configError } = await supabase
        .from("qa_practice_question_config")
        .select("question_count")
        .eq("chapter_id", chapterId)
        .eq("question_type", "qa_matchcolumns")
        .single();

      if (configError || !configData?.question_count) {
        setMessage({
          type: "error",
          text: "No config found for Match Column questions in this chapter.",
        });
        return setQuestions([]);
      }

      const { data, error } = await supabase
        .from("qa_shortanswer")
        .select("*")
        .eq("chapter_id", chapterId)
        .eq("is_approved", true)
        .order("created_at", { ascending: true })
        .limit(configData.question_count);

      if (error) {
        setMessage({ type: "error", text: "Failed to load questions." });
        return setQuestions([]);
      }

      setQuestions(data);
    }
    fetchApprovedQuestions();
  }, [chapterId]);

  const handleSubmit = (questionId) => {
    const response = (answers[questionId] || "").trim();

    if (!response) {
      setResults((prev) => ({
        ...prev,
        [questionId]: "ℹ️ Please answer the question",
      }));
      return;
    }

    setSubmitted((prev) => ({ ...prev, [questionId]: true }));
    setResults((prev) => ({
      ...prev,
      [questionId]:
        "ℹ️ Thank you for the reply. We will get back to you shortly.",
    }));
  };

  return (
    <div className="grade-question-wrapper">
      <Msg_in_Body type={message.type} text={message.text} />

      {questions.map((q) => (
        <div key={q.id} className="card-qst purple">
          <p className="qst-head">{q.question_text}</p>
          <form
            className="grade-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(q.id);
            }}
          >
            <LexicalEditor
              id="sa-answer"
              name="sa-answer"
              label="Short Answer"
              placeholder="Type in your answer here ......"
              value={answers[q.id] || ""}
              onChange={(e) =>
                setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
              }
              maxLength={1000}
              height="100px"
              required
              className="text-area"
            />

            {!submitted[q.id] && (
              <div className="center">
                <ButtonSubmit
                  type="submit"
                  label="Submit Answer"
                  data-testid="submitShortAnswer"
                />
              </div>
            )}

            {submitted[q.id] && (
              <Msg_in_Body type="info" text={results[q.id]} />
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
