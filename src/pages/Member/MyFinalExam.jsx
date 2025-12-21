import Layout from "@components/Layout/Layout";
import { supabase } from "@db/supabaseClient";
import { useCallback, useEffect, useState } from "react"; // Import useCallback
import { useNavigate, useParams } from "react-router-dom";

import ExamTimer from "@components/Exam/FinalExam/ExamTimer";
import QuestionProgress from "@components/Exam/FinalExam/QuestionProgress";
import ConfirmMessage from "@components/Message/Msg_in_Body";
import TabbedPanel from "@components/UI/TabbedPanel";

// Ensure these imports are correct based on your file structure
import FinalCheckbox from "@components/QuestionType/Checkbox/Final_Checkbox";
import FinalFillInTheBlank from "@components/QuestionType/FillInTheBlank/Final_FillInTheBlank";
import FinalMatchColumns from "@components/QuestionType/MatchColumn/Final_MatchColumn";
import FinalRadiobutton from "@components/QuestionType/Radiobutton/Final_Radiobutton";
import FinalTrueFalse from "@components/QuestionType/TrueFalse/Final_TrueFalse";

const shuffleArray = (array) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export default function MyFinalExam() {
  const { uuid } = useParams();
  const navigate = useNavigate();
  const STORAGE_KEY = `exam_${uuid}_state`;

  const [certificateId, setCertificateId] = useState("");
  const [chapterIds, setChapterIds] = useState([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [questionCountPerType, setQuestionCountPerType] = useState({});
  const [timeLimit, setTimeLimit] = useState(0);
  const [results, setResults] = useState({});
  const [questionIdMap, setQuestionIdMap] = useState({});
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [certificateName, setCertificateName] = useState("");
  const [submitted, setSubmitted] = useState(false); // overall exam submission status
  const [submittedQuestions, setSubmittedQuestions] = useState({}); // per question submission status
  const [answeredPerType, setAnsweredPerType] = useState({
    checkbox: 0,
    radiobutton: 0,
    truefalse: 0,
    matchcolumns: 0,
    fillintheblank: 0,
  });
  const [attemptId, setAttemptId] = useState("");
  const [allQuestionMeta, setAllQuestionMeta] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });

  // 1. submitFinalExam wrapped in useCallback for stable reference and latest state
  const submitFinalExam = useCallback(async () => {
    if (submitted) return; // Prevent multiple submissions

    console.log("📤 Final exam submission triggered.");

    // Validate essential IDs and data before proceeding
    if (
      !attemptId ||
      !certificateId ||
      chapterIds.length === 0 ||
      allQuestionMeta.length === 0
    ) {
      setMessage({
        type: "error",
        text: "❌ Exam setup incomplete. Please refresh.",
      });
      console.error("Submission blocked: Missing IDs or question metadata.", {
        attemptId,
        certificateId,
        chapterIds,
        allQuestionMeta,
      });
      return;
    }

    const resultsByChapter = {};
    allQuestionMeta.forEach(({ question_id, chapter_id }) => {
      // Use the latest state values from useCallback dependencies
      const wasSubmitted = !!submittedQuestions[question_id];
      const isCorrect = results[question_id]?.includes("✅");

      if (!resultsByChapter[chapter_id]) {
        resultsByChapter[chapter_id] = {
          questions_total: 0,
          correct_answers: 0,
        };
      }

      resultsByChapter[chapter_id].questions_total += 1;
      if (wasSubmitted) {
        if (isCorrect) {
          resultsByChapter[chapter_id].correct_answers += 1;
        }
      } else {
        console.warn(
          `🚫 Question ${question_id} was NOT answered and will count as incorrect.`
        );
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

    try {
      // Insert chapter-level results first
      const { error: chapterInsertError } = await supabase
        .from("final_exam_chapter_results")
        .insert(inserts);
      if (chapterInsertError) {
        console.error(
          "❌ Error inserting chapter results:",
          chapterInsertError
        );
        setMessage({
          type: "error",
          text: `Failed to save chapter results: ${chapterInsertError.message}.`,
        });
        return; // Stop if this fails
      }

      // Then update the main exam attempt status (only completed_at)
      const { error: updateError } = await supabase
        .from("final_exam_attempts")
        .update({ completed_at: new Date().toISOString() })
        .eq("id", attemptId);

      if (updateError) {
        console.error("❌ Supabase UPDATE error details:", updateError);
        setMessage({
          type: "error",
          text: `Failed to update exam attempt status: ${
            updateError.message || "Unknown error"
          }.`,
        });
        return; // Stop if this fails
      }

      // If both database operations are successful
      setSubmitted(true); // Mark exam as submitted
      navigate(`/my-final-exam-results/${uuid}`); // Navigate to results page
    } catch (unexpectedError) {
      console.error(
        "❌ An unexpected error occurred during exam submission:",
        unexpectedError
      );
      setMessage({
        type: "error",
        text: "An unexpected error occurred during submission. Please try again.",
      });
    }
  }, [
    submitted,
    allQuestionMeta,
    submittedQuestions,
    results,
    attemptId,
    certificateId,
    chapterIds,
    navigate,
    uuid,
  ]); // Add all dependencies

  // 2. handleTimeUp wrapped in useCallback
  const handleTimeUp = useCallback(async () => {
    // submitFinalExam already has the `if (submitted) return;` check
    console.log("⏰ Timer expired. Submitting exam...");
    await submitFinalExam(); // Just call the main submission function
  }, [submitFinalExam]); // Dependency on submitFinalExam (which is stable due to its useCallback)

  // 3. Timer useEffect for auto-submission
  useEffect(() => {
    let timeout;
    // Set timer only if timeLimit is positive, questions are loaded, AND exam is not yet submitted
    if (timeLimit > 0 && allQuestionMeta.length > 0 && !submitted) {
      console.log("⏱️ Setting/Resetting timer for auto-submission.");
      timeout = setTimeout(() => {
        handleTimeUp(); // Call handleTimeUp when timer expires
      }, timeLimit * 60 * 1000);
    }
    // Cleanup function: Clear timeout if component unmounts or dependencies change (e.g., submitted becomes true)
    return () => {
      if (timeout) {
        clearTimeout(timeout);
        console.log("⏱️ Timer cleared.");
      }
    };
    // Dependencies: handleTimeUp (stable), timeLimit, allQuestionMeta, submitted
  }, [timeLimit, allQuestionMeta, handleTimeUp, submitted]);

  // 4. Initial Exam Load and Access Control (Modified useEffect)
  useEffect(() => {
    const loadExam = async () => {
      // Fetch exam attempt using exam_uuid
      const { data: attempt, error } = await supabase
        .from("final_exam_attempts")
        .select("id, certificate_id, user_id, completed_at, expires_at")
        .eq("exam_uuid", uuid)
        .maybeSingle();

      if (error || !attempt) {
        setMessage({ type: "error", text: "❌ Invalid or expired exam link." });
        return;
      }

      if (attempt.completed_at) {
        console.log(
          "✅ This exam has already been completed. Redirecting to results."
        );
        navigate(`/my-final-exam-results/${uuid}`, {
          replace: true,
          state: { attemptId: attempt.id },
        });
        return;
      }

      // Check for expiration
      if (new Date(attempt.expires_at) < new Date()) {
        setMessage({ type: "error", text: "⛔ This exam link has expired." });
        return;
      }

      const { data: userData, error: userError } =
        await supabase.auth.getUser();
      if (userError || !userData?.user?.id) {
        setMessage({
          type: "error",
          text: "❌ You must be signed in to access this exam.",
        });
        return;
      }
      if (attempt.user_id !== userData.user.id) {
        setMessage({
          type: "error",
          text: "❌ This exam does not belong to your account.",
        });
        return;
      }

      setAttemptId(attempt.id);
      setCertificateId(attempt.certificate_id);
      if (!attempt.started_at) {
        await supabase
          .from("final_exam_attempts")
          .update({ started_at: new Date().toISOString() })
          .eq("id", attempt.id);
      }
    };

    loadExam();
  }, [uuid, navigate]);

  useEffect(() => {
    if (!submitted && allQuestionMeta.length > 0) {
      const stateToSave = {
        results,
        submittedQuestions,
        answeredPerType,
        answeredCount,
        correctCount,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    }
  }, [
    results,
    submittedQuestions,
    answeredPerType,
    answeredCount,
    correctCount,
    submitted,
    STORAGE_KEY,
    allQuestionMeta,
  ]);

  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setResults(parsed.results || {});
        setSubmittedQuestions(parsed.submittedQuestions || {});
        setAnsweredPerType(parsed.answeredPerType || {});
        setAnsweredCount(parsed.answeredCount || 0);
        setCorrectCount(parsed.correctCount || 0);
        console.log("🔁 Restored state from localStorage:", parsed);
      } catch (e) {
        console.error("⚠️ Failed to parse saved exam state:", e);
      }
    }
  }, [STORAGE_KEY]);

  useEffect(() => {
    const fetchCertificateName = async () => {
      if (!certificateId) return;
      const { data, error } = await supabase
        .from("certificates")
        .select("cert_name")
        .eq("id", certificateId)
        .maybeSingle();

      if (data?.cert_name) {
        setCertificateName(data.cert_name);
      }
    };
    fetchCertificateName();
  }, [certificateId]);

  // Existing useEffect for fetching exam configuration
  useEffect(() => {
    const fetchConfig = async () => {
      const allMeta = [];
      if (!certificateId) return;

      const { data, error } = await supabase
        .from("final_exam_config")
        .select("chapter_id, question_count, question_type")
        .eq("certificate_id", certificateId);

      if (error || !data) {
        console.error("Error fetching exam config:", error);
        setMessage({
          type: "error",
          text: "Failed to load exam configuration.",
        });
        return;
      }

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
      // setTimeLimit((Math.ceil(total) * 5) / 60);
      setTimeLimit(Math.ceil(total)); // ✅ 1 minute per question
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
        } else if (qErr) {
          console.error(`Error fetching questions from ${table}:`, qErr);
        }
      }
      setAllQuestionMeta(shuffleArray(allMeta));
    };

    fetchConfig();
  }, [certificateId]);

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
          Match Columns <br />({answeredPerType.matchcolumns || 0} /{" "}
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
    <Layout title="Final Exam" description="Take your certification exam">
      <div className="body__outline">
        {/* Changed message prop name to 'text' to match your ConfirmMessage component */}
        {message.text && (
          <ConfirmMessage type={message.type} text={message.text} persist />
        )}
        <div>
          {certificateName && (
            <div className="center">
              <h2>{certificateName}</h2>
            </div>
          )}
        </div>

        {/* Only render exam content if certificateId is set and questions are potentially loaded */}
        {certificateId &&
          chapterIds.length > 0 &&
          allQuestionMeta.length > 0 &&
          !submitted && (
            <>
              <div className="final-exam-timer">
                {/* 5. Pass isExamSubmitted prop to ExamTimer */}
                <ExamTimer
                  totalMinutes={timeLimit}
                  isExamSubmitted={submitted}
                  examUUID={uuid}
                />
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
                  disabled={submitted}
                >
                  {submitted ? "Exam Submitted" : "Submit Final Exam"}
                </button>
              </div>
              <TabbedPanel tabs={TABS} defaultTab="checkbox">
                {{
                  checkbox: (
                    <FinalCheckbox
                      certificateId={certificateId}
                      chapterIds={chapterIds}
                      submitted={submittedQuestions}
                      setSubmitted={setSubmittedQuestions}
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
                      submitted={submittedQuestions}
                      setSubmitted={setSubmittedQuestions}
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
                      submitted={submittedQuestions}
                      setSubmitted={setSubmittedQuestions}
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
                      submitted={submittedQuestions}
                      setSubmitted={setSubmittedQuestions}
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
                      submitted={submittedQuestions}
                      setSubmitted={setSubmittedQuestions}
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
    </Layout>
  );
}
