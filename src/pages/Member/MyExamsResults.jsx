// ✅ FinalExamResults.jsx
import ExamResultTable from "@components/Exam/FinalExam/ExamResultTable";
import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";

const MyExamsResults = () => {
  const [attemptsByCert, setAttemptsByCert] = useState({});
  const [chaptersMap, setChaptersMap] = useState({});

  useEffect(() => {
    const fetchAllResults = async () => {
      // 1. Get user
      const { data: userData, error: userError } =
        await supabase.auth.getUser();
      if (userError || !userData?.user?.id) {
        console.error("❌ Failed to get user:", userError);
        return;
      }

      const userId = userData.user.id;

      // 2. Fetch all exam attempts by user
      const { data: attemptsRaw, error: attemptsError } = await supabase
        .from("final_exam_attempts")
        .select(
          "id, exam_uuid, certificate_id, created_at, certificates(cert_name)"
        )
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (attemptsError) {
        console.error("❌ Failed to fetch exam attempts:", attemptsError);
        return;
      }

      // 3. Fetch all results
      const { data: allResults, error: resultsError } = await supabase
        .from("final_exam_chapter_results")
        .select(
          "exam_attempt_id, chapter_id, questions_total, correct_answers"
        );

      if (resultsError) {
        console.error("❌ Failed to fetch results:", resultsError);
        return;
      }

      // 4. Fetch chapter names
      const { data: chapters, error: chaptersError } = await supabase
        .from("chapters")
        .select("id, chapter_name");

      if (chaptersError) {
        console.error("❌ Failed to fetch chapters:", chaptersError);
        return;
      }

      const chapterMap = {};
      chapters?.forEach((c) => {
        chapterMap[c.id] = c.chapter_name;
      });
      setChaptersMap(chapterMap);

      // 5. Group attempts by certificate name
      const grouped = {};

      attemptsRaw.forEach((attempt) => {
        const certName =
          attempt.certificates?.cert_name || "Unknown Certificate";
        const attemptId = attempt.id;

        if (!grouped[certName]) {
          grouped[certName] = [];
        }

        grouped[certName].push({
          ...attempt,
          results: allResults.filter((r) => r.exam_attempt_id === attemptId),
        });
      });

      setAttemptsByCert(grouped);
    };

    fetchAllResults();
  }, []);

  return (
    <Layout title="My Exam Results" description="View all your exam attempts">
      <div className="body__outline">
        <div className="add-question-wrapper">
        <HeroHeading heading="📊 My Exam Results" description="" />
        
          {Object.keys(attemptsByCert).length === 0 ? (
            <p>No exam results found.</p>
          ) : (
            Object.entries(attemptsByCert).map(([certName, attempts]) => (
              <div key={certName} className="cert-result-group">
                <h2> 🪪 {certName}</h2>
                {attempts.map((attempt) => (
                  <div key={attempt.id} className="attempt-wrapper">
                    <h4 className="right small-note">
                      Completed On:{" "} 🗓️ {"  "}
                      {new Date(attempt.created_at).toLocaleString()}
                    </h4>
                    <ExamResultTable
                      results={attempt.results}
                      chapterNames={chaptersMap}
                    />
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MyExamsResults;
