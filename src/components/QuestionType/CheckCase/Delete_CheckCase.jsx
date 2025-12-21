import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import Msg_in_Body from "../../Message/Msg_in_Body";
import CheckCaseCard from "./CheckCaseCard";

const DeleteCheckCase = () => {
  const [checkCases, setCheckCases] = useState([]);
  const [stepsMap, setStepsMap] = useState({});
  const [profilesMap, setProfilesMap] = useState({});
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCheckCases = async () => {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData?.user) return setLoading(false);

      const userId = authData.user.id;

      const { data: casesRaw, error: caseError } = await supabase
        .from("qa_check_cases")
        .select("*")
        .eq("created_by", userId)
        .order("created_at", { ascending: false });

      if (caseError || !casesRaw) {
        setLoading(false);
        return;
      }

      const caseIds = casesRaw.map((c) => c.id);
      const { data: stepsRaw } = await supabase
        .from("qa_check_case_steps")
        .select("*")
        .in("check_case_id", caseIds);

      const groupedSteps = {};
      stepsRaw?.forEach((step) => {
        if (!groupedSteps[step.check_case_id]) groupedSteps[step.check_case_id] = [];
        groupedSteps[step.check_case_id].push(step);
      });

      setStepsMap(groupedSteps);
      setProfilesMap(Object.fromEntries(casesRaw.map(c => [c.created_by, { preferred_name: "You" }])));
      setCheckCases(casesRaw);
      setLoading(false);
    };

    loadCheckCases();
  }, []);

  const handleDelete = async (id) => {
    await supabase.from("qa_check_case_steps").delete().eq("check_case_id", id);
    await supabase.from("qa_check_cases").delete().eq("id", id);

    setCheckCases((prev) => prev.filter((c) => c.id !== id));
    setMessage({ type: "info", text: "Check Case deleted successfully." });
  };

  if (loading) return <p>Loading your check cases…</p>;

  return (
    <>
      {checkCases.map((checkCase) => (
        <CheckCaseCard
          key={checkCase.id}
          checkCase={checkCase}
          steps={stepsMap[checkCase.id] || []}
          profilesMap={profilesMap}
          mode="delete"
          onDelete={handleDelete}
        />
      ))}
      {message && <Msg_in_Body type={message.type} text={message.text} />}
    </>
  );
};

export default DeleteCheckCase;
