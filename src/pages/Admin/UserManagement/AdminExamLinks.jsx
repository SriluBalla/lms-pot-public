import ExamLinksTable from "@components/Exam/FinalExam/ExamLinksTable";
import Layout from "@components/Layout/Layout";
import Msg_in_Body from "@components/Message/Msg_in_Body";
import Loading from "@components/UI/Loading";
import { supabase } from "@db/supabaseClient";
import HeroHeading from "@hero/HeroHeading.jsx";
import "@styles/main.css";
import { useEffect, useState } from "react";

export default function AdminExamLinks() {
  const [examList, setExamList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(""); // Clear previous errors

      // 1. Fetch all exam attempts with joins
      const { data: attempts, error: attemptError } = await supabase
        .from("final_exam_attempts")
        .select(
          `
          id,
          exam_uuid,
          password,
          expires_at,
          completed_at,
          user_id,
          certificate_id,
          certificate:certificates ( cert_name ),
          profile:profiles ( first_name, last_name )
        `
        )
        .order("completed_at", { ascending: false, nullsFirst: true })
        .order("expires_at", { ascending: true });

      if (attemptError) {
        setError(
          "❌ Failed to fetch exam attempts. Check console for details."
        );
        console.error("❌ Supabase error fetching attempts:", attemptError);
        setLoading(false);
        return;
      }

      // --- ADD THIS CONSOLE LOG ---
      //   console.log("➡️ Raw attempts data from Supabase:", attempts);

      if (!attempts || attempts.length === 0) {
        setExamList([]);
        setLoading(false);
        return;
      }

      const resultPromises = attempts.map(async (row) => {
        if (!row.completed_at) return null;

        const { data: results, error: chapterResultError } = await supabase
          .from("final_exam_chapter_results")
          .select("correct_answers, questions_total")
          .eq("exam_attempt_id", row.id);

        if (chapterResultError) {
          console.error(
            `❌ Error fetching chapter results for attempt ${row.id}:`,
            chapterResultError
          );
          return null;
        }

        if (results && results.length > 0) {
          const totalCorrect = results.reduce(
            (sum, r) => sum + r.correct_answers,
            0
          );
          const totalQuestions = results.reduce(
            (sum, r) => sum + r.questions_total,
            0
          );
          const score = totalQuestions
            ? Math.round((totalCorrect / totalQuestions) * 100)
            : 0;
          return { exam_uuid: row.exam_uuid, score_percent: score };
        }
        return null;
      });

      const resolvedResults = await Promise.all(resultPromises);
      const resultMap = {};
      resolvedResults.forEach((item) => {
        if (item) {
          resultMap[item.exam_uuid] = item.score_percent;
        }
      });

      // --- ADD THIS CONSOLE LOG ---
      //   console.log("➡️ resultMap (calculated scores):", resultMap);

      const examRows = attempts.map((row) => {
        const certName = row.certificate?.cert_name || "N/A";
        const first = row.profile?.first_name || "";
        const last = row.profile?.last_name || "";
        const memberName = `${first} ${last}`.trim() || "N/A";

        return {
          member_name: memberName,
          cert_name: certName,
          password: row.password,
          expires_at: row.expires_at,
          completed_at: row.completed_at,
          score_percent: resultMap[row.exam_uuid] ?? null,
          exam_uuid: row.exam_uuid, // Keep exam_uuid for debugging if needed in table
        };
      });

      // --- ADD THIS CONSOLE LOG ---
      //   console.log("➡️ Final examRows for table:", examRows);

      setExamList(examRows);
      setLoading(false);
    };

    fetchData();
  }, []);

  const filteredExamList = examList.filter((row) =>
    row.member_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout
      title="All Exam Access"
      description="View all exam links issued to users"
    >
      <div className="body__outline">
        <div className="main-body">
          <HeroHeading
            heading="🧾 All Issued Final Exams"
            
          />

          {loading && <Loading />}
          {error && <Msg_in_Body type="error" text={error} />}
          {!loading && !error && examList.length === 0 ? (
            <Msg_in_Body type="info" text="ℹ️ No exams issued yet." persist />
          ) : (
            !loading &&
            !error &&
            examList.length > 0 && <ExamLinksTable data={filteredExamList} />
          )}
        </div>
      </div>
    </Layout>
  );
}
