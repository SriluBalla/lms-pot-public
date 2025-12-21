import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import PopupMessage from "@components/Message/Msg_in_Popup";
import CheckCaseCard from "@components/QuestionType/CheckCase/CheckCaseCard";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";

const MyCheckCases = () => {
  const [user, setUser] = useState(null);
  const [profilesMap, setProfilesMap] = useState({});
  const [checkCases, setCheckCases] = useState([]);
  const [stepsMap, setStepsMap] = useState({});
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getUser();
      // console.log("👤 Logged-in user:", data);
      setUser(data?.user || null);
    };
    init();
  }, []);

  useEffect(() => {
    if (!user) return;

    const loadMyCheckCases = async () => {
      const response = await supabase
        .from("qa_check_cases")
        .select("*")
        .eq("created_by", user.id)
        .order("created_at", { ascending: false });

      const { data, error } = response;
      if (error) {
        console.error("❌ Query error:", error);
        setCheckCases([]);
        setLoading(false);
        return;
      }

      const caseIds = data.map((c) => c.id);
      const { data: stepsRaw } = await supabase
        .from("qa_check_case_steps")
        .select("*")
        .in("check_case_id", caseIds);

      const stepsGrouped = {};
      stepsRaw?.forEach((step) => {
        if (!stepsGrouped[step.check_case_id])
          stepsGrouped[step.check_case_id] = [];
        stepsGrouped[step.check_case_id].push(step);
      });

      setCheckCases(data || []);
      setStepsMap(stepsGrouped);
      setLoading(false);
    };

    loadMyCheckCases();
  }, [user]);

  const deleteCheckCase = async (id) => {
    const { error } = await supabase
      .from("qa_check_cases")
      .delete()
      .eq("id", id);
    if (error) {
      setMessage({ type: "error", text: "Delete failed." });
    } else {
      setCheckCases((prev) => prev.filter((c) => c.id !== id));
      setMessage({ type: "success", text: "Check case deleted." });
    }
  };

  const sendForReview = async (id) => {
    const checkCaseCount = checkCases.filter(
      (c) => c.submitted_for_review && !c.review_status
    ).length;
    if (checkCaseCount >= 5) {
      setMessage({
        type: "info",
        text: "You can only keep 5 Check Cases total. Please delete one to add more.",
      });
      return;
    }

    const { error } = await supabase
      .from("qa_check_cases")
      .update({ submitted_for_review: true })
      .eq("id", id);

    if (error) {
      setMessage({ type: "error", text: "Failed to send for review." });
    } else {
      setCheckCases((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, submitted_for_review: true } : c
        )
      );
      setMessage({ type: "success", text: "Check case submitted for review." });
    }
  };

  return (
    <Layout
      title="My Check Cases"
      description="Manage your authored QA check cases"
    >
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="My Authored Check Cases (Max 5)"
          description={
            <>
              Review your test cases | Delete or improve before submitting | You
              can submit up to 5 at a time
            </>
          }
        />

        <div>
          {loading ? (
            <p>Loading your check cases…</p>
          ) : checkCases.length === 0 ? (
            <HeroHeading
              colorClass="navy"
              heading="😶 No Check Cases Yet"
              description={
                <>
                  🤔 Start capturing reproducible product based check cases
                  today! 🧪 You can do it
                </>
              }
            />
          ) : (
            checkCases.map((checkCase) => {
              // console.log("🧪 Issue data:", issue);
              return (
                <CheckCaseCard
                  key={checkCase.id}
                  checkCase={checkCase}
                  steps={stepsMap[checkCase.id] || []}
                  mode="manage"
                  onDelete={deleteCheckCase}
                  onReview={sendForReview}
                />
              );
            })
          )}

          {message && (
            <PopupMessage
              type={message.type}
              message={message.text}
              onClose={() => setMessage({ type: "", text: "" })}
            />
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MyCheckCases;
