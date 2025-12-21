import Msg_in_Body from "@components/Message/Msg_in_Body";
import CheckCaseCard from "@components/QuestionType/CheckCase/CheckCaseCard";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";

const GradeCheckCase = () => {
  const [checkCases, setCheckCases] = useState([]);
  const [stepsMap, setStepsMap] = useState({});
  const [profilesMap, setProfilesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState();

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

      if (error) {
        console.error("❌ Error fetching check cases:", error.message);
        setLoading(false);
        return;
      }

      const caseIds = casesRaw.map((c) => c.id);
      const { data: stepsRaw } = await supabase
        .from("qa_check_case_steps")
        .select("*")
        .in("check_case_id", caseIds);

      const groupedSteps = {};
      stepsRaw.forEach((s) => {
        if (!groupedSteps[s.check_case_id]) groupedSteps[s.check_case_id] = [];
        groupedSteps[s.check_case_id].push(s);
      });

      const creatorIds = [...new Set(casesRaw.map((i) => i.created_by))];
      const { data: creators } = await supabase
        .from("profiles")
        .select("id, first_name, last_name")
        .in("id", creatorIds);

      const map = {};
      creators.forEach((c) => {
        map[c.id] = { preferred_name: `${c.first_name} ${c.last_name}` };
      });

      setProfilesMap(map);
      setStepsMap(groupedSteps);
      setCheckCases(casesRaw);
      setLoading(false);
    };

    loadData();
  }, []);

  const handleReview = async (checkCaseId, status, noteText) => {
    const { data: authData } = await supabase.auth.getUser();
    const reviewer = authData?.user;
    if (!reviewer) return;

    const updates =
      status === "approved"
        ? {
            approved: true,
            review_status: "approved",
            review_note: null,
            approved_by: reviewer.id,
            approved_at: new Date().toISOString(),
          }
        : {
            approved: false,
            review_status: "rejected",
            review_note: noteText || "",
            approved_by: null,
            approved_at: null,
          };

    const { error } = await supabase
      .from("qa_check_cases")
      .update(updates)
      .eq("id", checkCaseId);

    if (error) {
      setMessage({ type: "error", text: "Failed to update check case." });
    } else {
      setMessage({ type: "success", text: `✅ Check Case ${status}` });
      setCheckCases((prev) => prev.filter((c) => c.id !== checkCaseId));
    }
  };

  if (loading) return <p>Loading check cases for review…</p>;

  return (
    <>
      {checkCases.map((checkCase) => (
        <CheckCaseCard
          key={checkCase.id}
          checkCase={checkCase}
          steps={stepsMap[checkCase.id] || []}
          profilesMap={profilesMap}
          mode="grade"
          onReview={handleReview}
        />
      ))}
      {message && <Msg_in_Body type={message.type} text={message.text} />}
    </>
  );
};

export default GradeCheckCase;
