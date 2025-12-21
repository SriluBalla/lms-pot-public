import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import Msg_in_Body from "../../Message/Msg_in_Body";
import CheckCaseCard from "./CheckCaseCard";

const ViewCheckCase = () => {
  const [checkCases, setCheckCases] = useState([]);
  const [stepsMap, setStepsMap] = useState({});
  const [profilesMap, setProfilesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState();

  useEffect(() => {
    const loadData = async () => {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData?.user) return setLoading(false);
      const userId = authData.user.id;

      const { data: casesRaw } = await supabase
        .from("qa_check_cases")
        .select("*")
        .eq("created_by", userId)
        .order("created_at", { ascending: false });

      const { data: stepsRaw } = await supabase
        .from("qa_check_case_steps")
        .select("*")
        .in("check_case_id", casesRaw.map((c) => c.id));

      const stepsGrouped = {};
      stepsRaw?.forEach((step) => {
        if (!stepsGrouped[step.check_case_id]) stepsGrouped[step.check_case_id] = [];
        stepsGrouped[step.check_case_id].push(step);
      });

      const map = {
        [userId]: { preferred_name: "You" }
      };

      setStepsMap(stepsGrouped);
      setProfilesMap(map);
      setCheckCases(casesRaw);
      setLoading(false);
    };

    loadData();
  }, []);

  const handleDelete = async (id) => {
    await supabase.from("qa_check_cases").delete().eq("id", id);
    await supabase.from("qa_check_case_steps").delete().eq("check_case_id", id);

    setCheckCases((prev) => prev.filter((c) => c.id !== id));
    setMessage({ type: "info", text: "Check Case deleted." });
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

export default ViewCheckCase;
