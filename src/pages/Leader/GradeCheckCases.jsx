import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import PopupMessage from "@components/Message/Msg_in_Popup";
import CheckCaseCard from "@components/QuestionType/CheckCase/CheckCaseCard";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";

const GradeCheckCasesPage = () => {
  const [checkCases, setCheckCases] = useState([]);
  const [stepsMap, setStepsMap] = useState({});
  const [profilesMap, setProfilesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData?.user) return setLoading(false);

      const { data: casesRaw, error } = await supabase
        .from("qa_check_cases")
        .select("*")
        .eq("submitted_for_review", true)
        .is("review_status", null)
        .order("created_at", { ascending: false });
      // console.log("🧪 Fetched Check Case:", issuesRaw);

      if (error) {
        console.error("❌ Error loading check cases:", error.message);
        setLoading(false);
        return;
      }

      const caseIds = casesRaw.map((c) => c.id);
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

      const creatorIds = casesRaw.map((c) => c.created_by);
      const { data: creators } = await supabase
        .from("profiles")
        .select("id, first_name, last_name")
        .in("id", creatorIds);

      const map = {};
      creators?.forEach((c) => {
        map[c.id] = { preferred_name: `${c.first_name} ${c.last_name}` };
      });

      setProfilesMap(map);
      setStepsMap(stepsGrouped);
      setCheckCases(casesRaw);
      setLoading(false);
    };

    loadData();
  }, []);

  const handleReview = async (id, status, noteText) => {
    const { data: authData } = await supabase.auth.getUser();
    const reviewer = authData?.user;
    if (!reviewer) return;

    if (status === "rejected" && (!noteText || noteText.trim() === "")) {
      setMessage({
        type: "warn",
        text: "❌ Please enter a review note before rejecting the check case.",
      });
      return;
    }

    const updates =
      status === "approved"
        ? {
            approved: true,
            review_status: "approved",
            reviewer_note: null,
            reviewed_by: reviewer.id,
            reviewed_at: new Date().toISOString(),
          }
        : {
            approved: false,
            review_status: "rejected",
            reviewer_note: noteText.trim(),
            reviewed_by: reviewer.id,
            reviewed_at: new Date().toISOString(),
          };

    const { error } = await supabase
      .from("qa_check_cases")
      .update(updates)
      .eq("id", id);

    if (error) {
      setMessage({ type: "error", text: "Failed to update check case." });
      return;
    }

    setMessage({ type: "success", text: `✅ Check Case ${status}` });
    setCheckCases((prev) => prev.filter((c) => c.id !== id));
  };

  if (loading) return <p>Loading check cases…</p>;

  return (
    <Layout
      title="Grade Check Cases"
      description="Review submitted check cases"
    >
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Grade Submitted Check Cases"
          description={
            <>
              Approve Complete Check cases without comments. Reject respectfully
              with sufficient information.
            </>
          }
        />

        {checkCases.length === 0 ? (
          <HeroHeading
            colorClass="navy"
            heading="No Check Cases pending for review"
            description="Go home get some rest. "
          />
        ) : (
          checkCases.map((checkCase) => (
            <CheckCaseCard
              key={checkCase.id}
              checkCase={checkCase}
              steps={stepsMap[checkCase.id] || []}
              profilesMap={profilesMap}
              mode="grade"
              onReview={handleReview}
            />
          ))
        )}

        {message && (
          <PopupMessage
            type={message.type}
            message={message.text}
            onClose={() => setMessage({ type: "", text: "" })}
          />
        )}
      </div>
    </Layout>
  );
};

export default GradeCheckCasesPage;
