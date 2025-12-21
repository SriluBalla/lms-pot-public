import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import Msg_in_Body from "@components/Message/Msg_in_Body";
import IssueCard from "@components/QuestionType/Issue/IssueCard";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";

const ApprovedIssues = () => {
  const [issues, setIssues] = useState([]);
  const [profilesMap, setProfilesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data: issuesRaw, error: issueError } = await supabase
          .from("qa_issues")
          .select("*")
          .eq("approved", true)
          .order("approved_at", { ascending: false });

        if (issueError) throw issueError;

        const creatorIds = [...new Set(issuesRaw.map((i) => i.created_by))];

        let profileMap = {};
        if (creatorIds.length > 0) {
          const { data: profiles, error: profileError } = await supabase
            .from("profiles")
            .select("*")
            .in("id", creatorIds);

          if (profileError) throw profileError;

          profiles?.forEach((p) => {
            profileMap[p.id] = p;
          });
        }

        setProfilesMap(profileMap);
        setIssues(issuesRaw);
      } catch (error) {
        console.error("❌ Error loading data:", error.message);
        setMessage({ type: "error", text: "Failed to load approved issues." });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <p>Loading approved issues…</p>;

  return (
    <Layout title="Approved Issues" description="Approved practice Issues">
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Approved issues for reference"
          description={
            <>Sort and filter by Author Name, Issue Name and Hashtags</>
          }
        />

        <div className="approved-issues">
          {issues.length === 0 ? (
            <p>No approved issues yet.</p>
          ) : (
            issues.map((issue) => (
              <IssueCard
                key={issue.id}
                issue={issue}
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

export default ApprovedIssues;
