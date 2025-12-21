import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import AddCheckCase from "@components/QuestionType/CheckCase/Add_CheckCase";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";

const SubmitCheckCase = () => {
  const [user, setUser] = useState(null);
  const [checkCaseCount, setCheckCaseCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUserAndCount() {
      const { data: authData } = await supabase.auth.getUser();
      const currentUser = authData?.user;
      setUser(currentUser);

      if (currentUser) {
        const { count, error } = await supabase
          .from("qa_check_cases")
          .select("id", { count: "exact", head: true })
          .eq("created_by", currentUser.id);

        if (!error) setCheckCaseCount(count);
      }
      setLoading(false);
    }

    getUserAndCount();
  }, []);

  return (
    <Layout
      title="Submit Check Cases"
      description="Submit Check Cases upto 5 to pass the Issues round"
    >
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Practice writing Check Cases"
          description={
            <>
              <p>
                🔍 Explore the app thoroughly to understand how to navigate and
                trigger each feature. 🧪 Your goal is to execute the
                functionality and observe how it behaves. 📝 Don’t skip any
                details — include everything that helps paint the full picture:
                🔗 URLs • 📡 APIs • 🧮 SQL queries • 📱 Responsive behavior • 🖱️
                Click paths — all of it!
              </p>
              <p>
                You may check <b>My Check Cases</b> page to view your Check
                Cases.
              </p>
            </>
          }
        />

        {!loading && checkCaseCount >= 5 ? (
          <div>
          <HeroHeading
            colorClass="msg-warn"
            heading="👏 You’ve submitted 5 Check Cases already."
            description={
              <>
                 <p>
                    {" "}
                    Review and submit your Check Cases from "My Check Cases" page. You may
                    delete any Check Cases at any time to submit better ones.{" "}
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
          <AddCheckCase />
        )}
      </div>
    </Layout>
  );
};

export default SubmitCheckCase;
