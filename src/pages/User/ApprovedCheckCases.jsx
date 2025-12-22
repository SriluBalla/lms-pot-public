import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import Msg_in_Body from "@components/Message/Msg_in_Body";
import CheckCaseCard from "@components/QuestionType/CheckCase/CheckCaseCard";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";

const ApprovedCheckCases = () => {
  const [checkCases, setCheckCases] = useState([]);
  const [stepsMap, setStepsMap] = useState({});
  const [profilesMap, setProfilesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data: casesRaw, error: caseError } = await supabase
          .from("qa_check_cases")
          .select("*")
          .eq("approved", true)
          // FIXED: Changed 'approved_at' to 'reviewed_at' based on your DB schema
          .order("reviewed_at", { ascending: false });

        if (caseError) throw caseError;

        if (!casesRaw || casesRaw.length === 0) {
           setCheckCases([]);
           setLoading(false);
           return;
        }

        const caseIds = casesRaw.map((c) => c.id);
        const creatorIds = [...new Set(casesRaw.map((c) => c.created_by))];

        const { data: stepsRaw, error: stepsError } = await supabase
          .from("qa_check_case_steps")
          .select("*")
          .in("check_case_id", caseIds);

        if (stepsError) throw stepsError;

        const stepsGrouped = {};
        stepsRaw?.forEach((step) => {
          if (!stepsGrouped[step.check_case_id]) stepsGrouped[step.check_case_id] = [];
          stepsGrouped[step.check_case_id].push(step);
        });

        const { data: profiles, error: profileError } = await supabase
          .from("profiles")
          .select("id, preferred_name")
          .in("id", creatorIds);

        if (profileError) throw profileError;

        const map = {};
        profiles?.forEach((p) => {
          map[p.id] = p;
        });

        setStepsMap(stepsGrouped);
        setProfilesMap(map);
        setCheckCases(casesRaw);
      } catch (error) {
        console.error("❌ Error loading approved check cases:", error.message);
        setMessage({ type: "error", text: "Failed to load approved check cases." });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <p>Loading approved check cases…</p>;

  return (
    <Layout title="Approved Check Cases" description="Approved QA Check Cases for reference">
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Approved Check Cases"
          description={
            <>Use these examples to guide your own QA test case creation</>
          }
        />

        <div className="approved-issues">
          {checkCases.length === 0 ? (
            <p>No approved check cases yet.</p>
          ) : (
            checkCases.map((checkCase) => (
              <CheckCaseCard
                key={checkCase.id}
                checkCase={checkCase}
                steps={stepsMap[checkCase.id] || []}
                profilesMap={profilesMap}
                mode="view"
              />
            ))
          )}
          {message && <Msg_in_Body type={message.type} text={message.text} />}
        </div>
      </div>
    </Layout>
  );
};

export default ApprovedCheckCases;