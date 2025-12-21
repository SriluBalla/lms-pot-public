import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import PopupMessage from "@components/Message/Msg_in_Popup";
import IssueCard from "@components/QuestionType/Issue/IssueCard";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";

const MyIssues = () => {
  const [user, setUser] = useState(null);
  const [issues, setIssues] = useState([]);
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
    const init = async () => {
      const { data, error } = await supabase.auth.getUser();
      // console.log("👤 Auth user object:", data, "error?", error);
      if (data?.user) setUser(data.user);
    };
    init();
  }, []);

  useEffect(() => {
    if (!user) {
      // console.log("⚠️ No user present yet (user =", user, ")");
      return;
    }

    const loadMyIssues = async () => {
      // console.log("🔄 Fetching issues for user ID:", user.id);
      const response = await supabase
        .from("qa_issues")
        .select("*")
        .eq("created_by", user.id)
        .order("created_at", { ascending: false });
      // .eq("approved", false) for testing

      // console.log("❓ Supabase response:", response);
      const { data, error } = response;
      if (error) console.error("❌ Query error:", error);
      // else console.log("✅ Retrieved issues:", data);
      setIssues(data || []);
      setLoading(false);
    };
    loadMyIssues();
  }, [user]);

  const deleteIssue = async (issueId) => {
    const { error } = await supabase
      .from("qa_issues")
      .delete()
      .eq("id", issueId);
    if (error) {
      setMessage({ type: "error", text: "Delete failed." });
    } else {
      setIssues((prev) => prev.filter((i) => i.id !== issueId));
      setMessage({ type: "info", text: "Issue deleted." });
    }
  };

  const sendForReview = async (issueId) => {
    const issueCount = issues.filter(
      (i) => i.approved || i.submitted_for_review
    ).length;

    if (issueCount >= 5) {
      setMessage({
        type: "info",
        text: "You can only keep 5 issues total. Please delete one to add more.",
      });
      return;
    }
    const { error } = await supabase
      .from("qa_issues")
      .update({ submitted_for_review: true })
      .eq("id", issueId);

    if (error) {
      setMessage({ type: "error", text: "Failed to send for review." });
    } else {
      setIssues((prev) =>
        prev.map((i) =>
          i.id === issueId ? { ...i, submitted_for_review: true } : i
        )
      );
      setMessage({ type: "info", text: "Issue submitted for review." });
    }
  };

  return (
    <Layout title="My Issues" description="Manage your submitted QA issues">
      <div className="body__outline">
        <HeroHeading
          heading="My Authored Issues (Max 5)"
          description={
            <>
              Review your issues | Delete or improve before submitting | You can
              submit up to 5 at a time
            </>
          }
        />
        <div>
          {loading ? (
            <p>Loading your issues…</p>
          ) : issues.length === 0 ? (
            <HeroHeading
              colorClass="navy"
              heading="😶 You haven’t submitted any issues yet. "
              description={
                <>
                  😲 Are you saying - these apps have no room to improve? 🚀 Get
                  in there and help your team make them better.
                </>
              }
            />
          ) : (
            issues.map((issue) => {
              // console.log("🧪 Issue data:", issue);
              return (
                <IssueCard
                  key={issue.id}
                  issue={issue}
                  mode="manage"
                  onDelete={deleteIssue}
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

export default MyIssues;
