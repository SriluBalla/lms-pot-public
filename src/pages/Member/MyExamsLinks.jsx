import HeroHeading from "@components/Hero/HeroHeading";
import HeroTable from "@components/Hero/HeroTable";
import Layout from "@components/Layout/Layout";
import Msg_in_Body from "@components/Message/Msg_in_Body";
import Loading from "@components/UI/Loading";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function MyExamsLinks() {
  const [examList, setExamList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [examResults, setExamResults] = useState({}); // { [exam_uuid]: "85%" }

  const formatScore = (percent) => {
    if (percent == null) return "—";
    const p = Number(percent);
    const label = `${p}%`;
    if (p < 75) return `❌ ${label}`;
    if (p < 85) return `⚠️ ${label}`;
    return `✅ ${label}`;
  };

  const formatDate = (dt) =>
    dt ? new Date(dt).toLocaleString() : "⏳ Not Started";

  const isExpired = (exam) =>
    !!exam.expires_at &&
    Date.parse(exam.expires_at) < Date.now() &&
    !exam.completed_at;

  const getStatus = (exam) => {
    if (exam.completed_at) return "✅ Completed";
    if (isExpired(exam)) return "⛔ Expired";
    if (exam.started_at) return "🕓 In Progress";
    return "⏳ Not Started";
  };

  useEffect(() => {
    const fetchExamAccess = async () => {
      setLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setError("Failed to retrieve user info.");
        setLoading(false);
        return;
      }

      const { data: exams, error: examError } = await supabase
        .from("final_exam_attempts")
        .select(
          `
          id,
          exam_uuid,
          password,
          expires_at,
          started_at,
          completed_at,
          certificate_id,
          certificates ( cert_name )
        `
        )
        .eq("user_id", user.id)
        .order("expires_at", { ascending: false });

      if (examError) {
        setError("Failed to fetch exam access codes.");
        setLoading(false);
        return;
      }

      setExamList(exams || []);

      // fetch per-exam aggregated score (only for completed attempts)
      const resultMap = {};
      for (const exam of exams || []) {
        if (!exam.completed_at) continue;

        const { data: results } = await supabase
          .from("final_exam_chapter_results")
          .select("correct_answers, questions_total")
          .eq("exam_attempt_id", exam.id);

        if (results?.length) {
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
          resultMap[exam.exam_uuid] = `${score}%`;
        }
      }
      setExamResults(resultMap);

      setLoading(false);
    };

    fetchExamAccess();
  }, []);

  // Build rows for HeroTable
  const rows = useMemo(
    () =>
      (examList || []).map((exam) => {
        const status = getStatus(exam);
        const scoreNum =
          exam.completed_at && examResults[exam.exam_uuid] != null
            ? parseInt(examResults[exam.exam_uuid], 10)
            : null;

        return {
          _key: exam.exam_uuid,
          cert: exam.certificates?.cert_name || "N/A",
          password: <code>{exam.password || "—"}</code>,
          expires: formatDate(exam.expires_at),
          status,
          completed: formatDate(exam.completed_at),
          action:
            status === "⛔ Expired" ? (
              <span style={{ opacity: 0.6 }}>⛔ Expired</span>
            ) : exam.completed_at ? (
              <span>{formatScore(scoreNum)}</span>
            ) : (
              <Link
                to={`/my-final-exam/${exam.exam_uuid}`}
                className="button"
                target="_blank"
                rel="noreferrer"
              >
                Start Exam
              </Link>
            ),
        };
      }),
    [examList, examResults]
  );

  return (
    <Layout
      title="My Final Exam Links"
      description="Access your Final Exam codes and links"
    >
      <div className="body__outline">
        <div className="main-body">
          <HeroHeading
            heading="📘 My Exams Links"
            description=""
            colorClass=""
          />

              {loading && <Loading />}
              {error && <Msg_in_Body type="error" text={error} />}

              {!loading && examList.length === 0 && (
                <Msg_in_Body
                  type="info"
                  text="ℹ️ No exam access codes found. Contact your Admin or Lead."
                  persist
                />
              )}

              {!loading && examList.length > 0 && (
                <HeroTable
                  id="my-exams-links"
                  colorClass="lite-blue"
                  heading="Your Exam Access"
                  ariaLabel="Issued exams with access status and actions"
                  headers={[
                    { label: "Certificate", accessor: "cert", align: "left" },
                    {
                      label: "Password",
                      accessor: "password",
                      align: "center",
                    },
                    { label: "Expires", accessor: "expires", align: "left" },
                    { label: "Status", accessor: "status", align: "left" },
                    {
                      label: "Completed On",
                      accessor: "completed",
                      align: "left",
                    },
                    {
                      label: "Launch / Result",
                      accessor: "action",
                      align: "center",
                    },
                  ]}
                  rows={rows}
                />
              )}
            </div>
          </div>
    </Layout>
  );
}
