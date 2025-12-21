import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import PopupMessage from "@components/Message/Msg_in_Popup";
import IssueCard from "@components/QuestionType/Issue/IssueCard";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";

const GradeIssuesPage = () => {
  const [issues, setIssues] = useState([]);
  const [profilesMap, setProfilesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData?.user) return setLoading(false);

      const { data: issuesRaw, error } = await supabase
        .from("qa_issues")
        .select("*")
        .eq("submitted_for_review", true)
        .is("review_status", null)
        .order("created_at", { ascending: false });
      // console.log("🧪 Fetched Issues:", issuesRaw);

      if (error) {
        console.error("❌ Error loading issues:", error.message);
        setLoading(false);
        return;
      }

      const creatorIds = issuesRaw.map((i) => i.created_by);
      const { data: creators } = await supabase
        .from("profiles")
        .select("id, first_name, last_name")
        .in("id", creatorIds);

      const map = {};
      creators?.forEach((c) => {
        map[c.id] = `${c.first_name} ${c.last_name}`;
      });

      setProfilesMap(map);
      setIssues(issuesRaw);
      setLoading(false);
    };

    loadData();
  }, []);

  const handleReview = async (issueId, status, noteText) => {
    const { data: authData } = await supabase.auth.getUser();
    const reviewer = authData?.user;
    if (!reviewer) return;

    // 🚫 Prevent rejection without a review note
    if (status === "rejected" && (!noteText || noteText.trim() === "")) {
      setMessage({
        type: "warn",
        text: "❌ Please enter a review note before rejecting the issue.",
      });
      return;
    }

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
            review_note: noteText.trim(),
            approved_by: null,
            approved_at: null,
          };

    const { error } = await supabase
      .from("qa_issues")
      .update(updates)
      .eq("id", issueId);

    if (error) {
      setMessage({ type: "error", text: "Failed to update issue." });
      return;
    }

    setMessage({ type: "success", text: `✅ Issue ${status}` });
    setIssues((prev) => prev.filter((i) => i.id !== issueId));
  };

  if (loading) return <p>Loading reviewable issues…</p>;

  return (
    <Layout
      title="Grade Issues"
      description="Review issues submitted for approval"
    >
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Grade Submitted Issues"
          description={
            <>
              Approve Complete Issues without comments Reject respectfully with
              sufficient information.
            </>
          }
        />
        {issues.length === 0 ? (
          <HeroHeading
            colorClass="navy"
            heading="No Issues pending for review"
            description="Go home get some rest. "
          />
        ) : (
          issues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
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

export default GradeIssuesPage;
