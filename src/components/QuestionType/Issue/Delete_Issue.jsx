import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import Msg_in_Body from "../../Message/Msg_in_Body";
import IssueCard from "./Comp_Issue";

const DeleteIssue = () => {
  const [issues, setIssues] = useState([]);
  const [profilesMap, setProfilesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState();

  useEffect(() => {
    const loadData = async () => {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData?.user) return setLoading(false);

      const userId = authData.user.id;

      const { data: issuesRaw } = await supabase
        .from("qa_issues")
        .select("*")
        .eq("created_by", userId)
        .order("created_at", { ascending: false });

      const { data: notes } = await supabase
        .from("qa_issues_review_notes")
        .select("*")
        .in("issue_id", issuesRaw.map((i) => i.id));

      const notesMap = {};
      notes.forEach((n) => (notesMap[n.issue_id] = n));

      const issuesWithNotes = issuesRaw.map((i) => ({
        ...i,
        review_note: notesMap[i.id],
      }));

      setIssues(issuesWithNotes);
      setLoading(false);
    };

    loadData();
  }, []);

  const handleDelete = async (issueId) => {
    await supabase.from("qa_issues").delete().eq("id", issueId);
    await supabase.from("qa_issues_review_notes").delete().eq("issue_id", issueId);

    setIssues((prev) => prev.filter((i) => i.id !== issueId));
    setMessage({ type: "info", text: "Issue deleted successfully." });
  };

  if (loading) return <p>Loading your issues…</p>;

  return (
    <>
      {issues.map((issue) => (
        <IssueCard
          key={issue.id}
          issue={issue}
          mode="delete"
          onDelete={() => handleDelete(issue.id)}
        />
      ))}
      {message && <Msg_in_Body type={message.type} text={message.text} />}
    </>
  );
};

export default DeleteIssue;
