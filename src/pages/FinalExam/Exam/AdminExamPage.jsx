import Layout from "@components/Layout/Layout";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

import DDL_SelectCertificate from "@components/BackendCalc/DDL_SelectCertificate";
import ExamTimer from "@components/Exam/FinalExam/ExamTimer";
import QuestionProgress from "@components/Exam/FinalExam/QuestionProgress";
import TabbedPanel from "@components/UI/TabbedPanel";
import HeroHeading from "@hero/HeroHeading.jsx";

import FinalCheckbox from "@components/QuestionType/Checkbox/Final_Checkbox";
import FinalFillInTheBlank from "@components/QuestionType/FillInTheBlank/Final_FillInTheBlank";
import FinalMatchColumns from "@components/QuestionType/MatchColumn/Final_MatchColumn";
import FinalRadiobutton from "@components/QuestionType/Radiobutton/Final_Radiobutton";
import FinalTrueFalse from "@components/QuestionType/TrueFalse/Final_TrueFalse";

import "@styles/main.css";

export default function AdminFinalExam() {
  const [certificateId, setCertificateId] = useState("");
  const [chapterIds, setChapterIds] = useState([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [questionCountPerType, setQuestionCountPerType] = useState({});
  const [questionIdMap, setQuestionIdMap] = useState({});
  const [timeLimit, setTimeLimit] = useState(0);
  const [submitted, setSubmitted] = useState({});
  const [results, setResults] = useState({});
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [allQuestionMeta, setAllQuestionMeta] = useState([]);
  const [answeredPerType, setAnsweredPerType] = useState({
    checkbox: 0,
    radiobutton: 0,
    truefalse: 0,
    matchcolumns: 0,
    fillintheblank: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchConfig = async () => {
      if (!certificateId) return;

      const { data, error } = await supabase
        .from("final_exam_config")
        .select("chapter_id, question_count, question_type")
        .eq("certificate_id", certificateId);

      if (error || !data) return;

      const chapterSet = new Set();
      const countByType = {};
      let total = 0;

      for (const row of data) {
        const type = row.question_type.replace("qa_", "");
        countByType[type] =
          (countByType[type] || 0) + (row.question_count || 0);
        total += row.question_count || 0;
        chapterSet.add(row.chapter_id);
      }

      setChapterIds([...chapterSet]);
      setQuestionCount(total);
      setQuestionCountPerType(countByType);
      setTimeLimit(Math.ceil(total));
      setSubmitted({});
      setResults({});
      setAnsweredCount(0);
      setCorrectCount(0);
      setAnsweredPerType({
        checkbox: 0,
        radiobutton: 0,
        truefalse: 0,
        matchcolumns: 0,
        fillintheblank: 0,
      });

      // ✅ Get all questions across all chapters/types for scoring
      const allMeta = [];

      for (const row of data) {
        const table = row.question_type;
        const { data: qData, error: qErr } = await supabase
          .from(table)
          .select("id, chapter_id")
          .eq("chapter_id", row.chapter_id)
          .eq("is_approved", true)
          .order("created_at", { ascending: true })
          .limit(row.question_count || 0);

        if (!qErr && qData) {
          for (const q of qData) {
            allMeta.push({
              question_id: q.id,
              chapter_id: q.chapter_id,
              question_type: table.replace("qa_", ""),
            });
          }
        }
      }

      setAllQuestionMeta(allMeta); // 👈 Save for final submission use
    };

    fetchConfig();
  }, [certificateId]);

  const submitFinalExam = async () => {
    console.log("✅ Final exam submission function triggered.");

    if (!certificateId || chapterIds.length === 0) {
      alert("Certificate or chapters not found.");
      return;
    }

    console.log("📦 Certificate ID:", certificateId);
    console.log("📦 Chapter IDs:", chapterIds);
    console.log("📦 Submitted map:", submitted);
    console.log("📦 Results map:", results);
    console.log("📦 Question ID Map:", questionIdMap);

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      alert("❌ Could not get logged-in user.");
      return;
    }

    const attemptId = uuidv4();

    const { error: insertAttemptError } = await supabase
      .from("final_exam_attempts")
      .insert([
        {
          id: attemptId,
          certificate_id: certificateId,
          user_id: user.id, // ✅ This fixes the problem
          password: uuidv4(), // or your existing password logic
        },
      ]);

    if (insertAttemptError) {
      console.error("❌ Failed to insert exam attempt:", insertAttemptError);
      alert("Failed to create exam attempt.");
      return;
    }

    // 2. Process results
    const resultsByChapter = {};

    allQuestionMeta.forEach(({ question_id, chapter_id }) => {
      const wasSubmitted = submitted[question_id];
      const isCorrect = results[question_id]?.includes("✅");

      if (!resultsByChapter[chapter_id]) {
        resultsByChapter[chapter_id] = {
          questions_total: 0,
          correct_answers: 0,
        };
      }

      resultsByChapter[chapter_id].questions_total += 1;

      if (wasSubmitted && isCorrect) {
        resultsByChapter[chapter_id].correct_answers += 1;
      }
    });

    const inserts = Object.entries(resultsByChapter).map(
      ([chapterId, { questions_total, correct_answers }]) => ({
        exam_attempt_id: attemptId,
        chapter_id: parseInt(chapterId),
        questions_total,
        correct_answers,
      })
    );

    console.log("📤 Final results to insert:", inserts);

    if (inserts.length === 0) {
      alert("❌ No answered questions found. Final exam not submitted.");
      return;
    }

    const { error: insertResultsError } = await supabase
      .from("final_exam_chapter_results")
      .insert(inserts);

    if (insertResultsError) {
      console.error("❌ Failed to insert chapter results:", insertResultsError);
      alert("Failed to store results.");
      return;
    }

    alert("✅ Final exam results stored successfully!");
    navigate("/admin-exam-result");
  };

  const TABS = [
    {
      key: "checkbox",
      label: (
        <>
          Checkbox <br />({answeredPerType.checkbox || 0} /{" "}
          {questionCountPerType.checkbox || 0})
        </>
      ),
      colorClass: "lite-blue",
    },
    {
      key: "radiobutton",
      label: (
        <>
          Radiobutton <br />({answeredPerType.radiobutton || 0} /{" "}
          {questionCountPerType.radiobutton || 0})
        </>
      ),
      colorClass: "yellow",
    },
    {
      key: "truefalse",
      label: (
        <>
          True / False <br />({answeredPerType.truefalse || 0} /{" "}
          {questionCountPerType.truefalse || 0})
        </>
      ),
      colorClass: "red",
    },
    {
      key: "matchcolumns",
      label: (
        <>
          Match the Columns <br />({answeredPerType.matchcolumns || 0} /{" "}
          {questionCountPerType.matchcolumns || 0})
        </>
      ),
      colorClass: "orange",
    },
    {
      key: "fillintheblank",
      label: (
        <>
          Fill in the Blank <br />({answeredPerType.fillintheblank || 0} /{" "}
          {questionCountPerType.fillintheblank || 0})
        </>
      ),
      colorClass: "navy",
    },
  ];

  return (
    <Layout
      title="Admin Final Exam"
      description="View how Final Exams look for each certificate"
    >
      <div className="body__outline">
        <div className="add-question-wrapper">
          <HeroHeading
            heading={
              <div className="group-two">
                <h4>Select Certificate to Preview Final Exam</h4>
                <DDL_SelectCertificate
                  value={certificateId}
                  onChange={setCertificateId}
                />
              </div>
            }
          />

          {certificateId && chapterIds.length > 0 && (
            <>
              <div className="final-exam-timer">
                <ExamTimer totalMinutes={timeLimit} />
              </div>

              <div className="exam-progress">
                <QuestionProgress
                  answered={answeredCount}
                  correct={correctCount}
                  total={questionCount}
                />
              </div>

              <div className="center">
                <button
                  id="finalSubmit"
                  className="button"
                  onClick={submitFinalExam}
                >
                  Submit Final Exam
                </button>
              </div>

              <TabbedPanel tabs={TABS} defaultTab="checkbox">
                {{
                  checkbox: (
                    <FinalCheckbox
                      certificateId={certificateId}
                      chapterIds={chapterIds}
                      submitted={submitted}
                      setSubmitted={setSubmitted}
                      results={results}
                      setResults={setResults}
                      setQuestionIdMap={setQuestionIdMap}
                      onAnswer={(isCorrect) => {
                        setAnsweredCount((prev) => prev + 1);
                        if (isCorrect) setCorrectCount((prev) => prev + 1);
                        setAnsweredPerType((prev) => ({
                          ...prev,
                          checkbox: prev.checkbox + 1,
                        }));
                      }}
                    />
                  ),
                  radiobutton: (
                    <FinalRadiobutton
                      certificateId={certificateId}
                      chapterIds={chapterIds}
                      submitted={submitted}
                      setSubmitted={setSubmitted}
                      results={results}
                      setResults={setResults}
                      setQuestionIdMap={setQuestionIdMap}
                      onAnswer={(isCorrect) => {
                        setAnsweredCount((prev) => prev + 1);
                        if (isCorrect) setCorrectCount((prev) => prev + 1);
                        setAnsweredPerType((prev) => ({
                          ...prev,
                          radiobutton: prev.radiobutton + 1,
                        }));
                      }}
                    />
                  ),
                  truefalse: (
                    <FinalTrueFalse
                      certificateId={certificateId}
                      chapterIds={chapterIds}
                      submitted={submitted}
                      setSubmitted={setSubmitted}
                      results={results}
                      setResults={setResults}
                      setQuestionIdMap={setQuestionIdMap}
                      onAnswer={(isCorrect) => {
                        setAnsweredCount((prev) => prev + 1);
                        if (isCorrect) setCorrectCount((prev) => prev + 1);
                        setAnsweredPerType((prev) => ({
                          ...prev,
                          truefalse: prev.truefalse + 1,
                        }));
                      }}
                    />
                  ),
                  matchcolumns: (
                    <FinalMatchColumns
                      certificateId={certificateId}
                      chapterIds={chapterIds}
                      submitted={submitted}
                      setSubmitted={setSubmitted}
                      results={results}
                      setResults={setResults}
                      setQuestionIdMap={setQuestionIdMap}
                      onAnswer={(isCorrect) => {
                        setAnsweredCount((prev) => prev + 1);
                        if (isCorrect) setCorrectCount((prev) => prev + 1);
                        setAnsweredPerType((prev) => ({
                          ...prev,
                          matchcolumns: prev.matchcolumns + 1,
                        }));
                      }}
                    />
                  ),
                  fillintheblank: (
                    <FinalFillInTheBlank
                      certificateId={certificateId}
                      chapterIds={chapterIds}
                      submitted={submitted}
                      setSubmitted={setSubmitted}
                      results={results}
                      setResults={setResults}
                      setQuestionIdMap={setQuestionIdMap}
                      onAnswer={(isCorrect) => {
                        setAnsweredCount((prev) => prev + 1);
                        if (isCorrect) setCorrectCount((prev) => prev + 1);
                        setAnsweredPerType((prev) => ({
                          ...prev,
                          fillintheblank: prev.fillintheblank + 1,
                        }));
                      }}
                    />
                  ),
                }}
              </TabbedPanel>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
