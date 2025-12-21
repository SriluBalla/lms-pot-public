// ✅ FinalExamResults.jsx
import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const FinalExamResults = () => {
  const location = useLocation();
  const [results, setResults] = useState([]);
  const [chaptersMap, setChaptersMap] = useState({});

  useEffect(() => {
    const fetchResults = async () => {
      let attemptId = location?.state?.attemptId;

      if (!attemptId) {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError || !userData?.user?.id) {
          console.error("❌ Failed to get user ID:", userError);
          return;
        }

        const userId = userData.user.id;

        const { data: latestAttempt, error: fetchError } = await supabase
          .from("final_exam_attempts")
          .select("id")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (fetchError) {
          // console.error("❌ Failed to fetch latest exam attempt:", fetchError);
        } else if (!latestAttempt) {
          // console.warn("⚠️ No previous exam attempt found for user:", userId);
        } else {
          // console.log("📌 Found latest attempt ID:", latestAttempt.id);
          attemptId = latestAttempt.id;
        }
      }

      if (!attemptId) return;

      const { data: resultsRaw } = await supabase
        .from("final_exam_chapter_results")
        .select("chapter_id, questions_total, correct_answers")
        .eq("exam_attempt_id", attemptId);

      setResults(resultsRaw);

      const { data: chapters } = await supabase
        .from("chapters")
        .select("id, chapter_name");

      const chapterMap = {};
      chapters?.forEach((c) => {
        chapterMap[c.id] = c.chapter_name;
      });

      setChaptersMap(chapterMap);
    };

    fetchResults();
  }, [location]);

  return (
    <Layout
      title="Final Exam Results"
      description="View how Final Exams look for each certificate"
    >
      <div className="body__outline">
        <HeroHeading heading="Your Final Exam Results" />

        <div className="add-question-wrapper">
          {(() => {
            const totalCorrect = results.reduce(
              (sum, r) => sum + r.correct_answers,
              0
            );
            const totalQuestions = results.reduce(
              (sum, r) => sum + r.questions_total,
              0
            );
            const percent =
              totalQuestions > 0
                ? Math.round((totalCorrect / totalQuestions) * 100)
                : 0;

            if (percent < 74) {
              return (
                <p className="msg-wrapper msg-error">
                  ❌ {percent}% – FAIL: Please try again. You are almost there.
                </p>
              );
            } else if (percent === 75) {
              return (
                <p className="msg-wrapper msg-warn">
                  ⚠️ {percent}% – Conditional Pass: Interview Required.
                </p>
              );
            } else if (percent >= 85) {
              return (
                <p className="msg-wrapper msg-success">
                  ✅ {percent}% – Passed! Congratulations!
                </p>
              );
            } else {
              return (
                <p className="msg-wrapper msg-info">
                  {percent}% – Keep going! You’re making progress.
                </p>
              );
            }
          })()}
        </div>

        <div className="body__outline">
          <h1></h1>
          {results.length === 0 ? (
            <p>No results found.</p>
          ) : (
            <>
              <table className="table results">
                <thead>
                  <tr>
                    <th>Chapter</th>
                    <th>Correct / Total</th>
                    <th>Score %</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, index) => (
                    <tr key={index}>
                      <td>{chaptersMap[r.chapter_id] || r.chapter_id}</td>
                      <td>
                        {r.correct_answers} / {r.questions_total}
                      </td>
                      <td>
                        {r.questions_total > 0
                          ? `${Math.round(
                              (r.correct_answers / r.questions_total) * 100
                            )}%`
                          : "0%"}
                      </td>
                    </tr>
                  ))}

                  {/* Summary Row (no pass/fail message here) */}
                  <tr className="total">
                    <td>Total</td>
                    <td>
                      {results.reduce((sum, r) => sum + r.correct_answers, 0)} /{" "}
                      {results.reduce((sum, r) => sum + r.questions_total, 0)}
                    </td>
                    <td>
                      {(() => {
                        const totalCorrect = results.reduce(
                          (sum, r) => sum + r.correct_answers,
                          0
                        );
                        const totalQuestions = results.reduce(
                          (sum, r) => sum + r.questions_total,
                          0
                        );
                        return totalQuestions > 0
                          ? `${Math.round(
                              (totalCorrect / totalQuestions) * 100
                            )}%`
                          : "0%";
                      })()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default FinalExamResults;
