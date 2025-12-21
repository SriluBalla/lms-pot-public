import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import Add_Issue from "@components/QuestionType/Issue/Add_Issue";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";

const SubmitIssues = () => {
  const [user, setUser] = useState(null);
  const [issueCount, setIssueCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUserAndIssueCount() {
      const { data: authData } = await supabase.auth.getUser();
      const currentUser = authData?.user;
      setUser(currentUser);

      if (currentUser) {
        const { count, error } = await supabase
          .from("qa_issues")
          .select("id", { count: "exact", head: true })
          .eq("created_by", currentUser.id);

        if (!error) setIssueCount(count);
      }
      setLoading(false);
    }

    getUserAndIssueCount();
  }, []);

  return (
    <Layout
      title="Submit Issues"
      description="Submit up to 5 issues to pass the Issues round"
    >
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Practice documenting Issues / Defects / Bugs / Improvements"
          description={
            <>
              <p>
                Explain in as many words what you found, how you found it, and
                how it needs to work or be improved.
              </p>
              <p>
                You may check <b>My Issues</b> page to view your issues.
              </p>
            </>
          }
        />

        {!loading && issueCount >= 5 ? (
          <div>
            <HeroHeading
              colorClass="msg-warn"
              heading="👏 You’ve submitted 5 Issues already."
              description={
                <>
                  <p>
                    {" "}
                    Review and submit your Issues from "My Issues" page. You may
                    delete any Issues at any time to submit better ones.{" "}
                  </p>
                  <p>
                    {" "}
                    Work with your Lead / Admin to look for pointers /
                    improvements.{" "}
                  </p>
                </>
              }
            />
          </div>
        ) : (
          <Add_Issue />
        )}
      </div>
    </Layout>
  );
};

export default SubmitIssues;
