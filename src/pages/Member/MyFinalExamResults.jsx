// ✅ Corrected FinalExamResults.jsx
import ExamResultTable from "@components/Exam/FinalExam/ExamResultTable";
import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const MyFinalExamResults = () => {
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
          console.error("❌ Failed to fetch latest exam attempt:", fetchError);
        } else if (!latestAttempt) {
          console.warn("⚠️ No previous exam attempt found for user:", userId);
        } else {
          console.log("📌 Found latest attempt ID:", latestAttempt.id);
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
          {/* ✅ Now using the ExamResultTable component */}
          <ExamResultTable
            results={results}
            chapterNames={chaptersMap}
          />
        </div>
      </div>
    </Layout>
  );
};

export default MyFinalExamResults;