import DDL_SelectChapter from "@components/BackendCalc/DDL_SelectChapter";
import Layout from "@components/Layout/Layout";
import DeleteCheckbox from "@components/QuestionType/Checkbox/Delete_Checkbox";
import DeleteFillInTheBlank from "@components/QuestionType/FillInTheBlank/Delete_FillInTheBlank";
import DeleteMatchColumn from "@components/QuestionType/MatchColumn/Delete_MatchColumn";
import DeleteRadiobutton from "@components/QuestionType/Radiobutton/Delete_Radiobutton";
import DeleteShortAnswer from "@components/QuestionType/ShortAnswer/Delete_ShortAnswer";
import DeleteTrueFalse from "@components/QuestionType/TrueFalse/Delete_TrueFalse";
import TabbedPanel from "@components/UI/TabbedPanel";
import { supabase } from "@db/supabaseClient";
import HeroHeading from "@hero/HeroHeading.jsx";
import { useEffect, useState } from "react";

import "@styles/main.css";

const TABS = [
  {
    key: "checkbox",
    label: "Checkbox (Multiple Answers)",
    colorClass: "lite-blue",
  },
  {
    key: "radiobutton",
    label: "Radiobutton (One Answer)",
    colorClass: "yellow",
  },
  { key: "truefalse", label: "True / False", colorClass: "red" },
  {
    key: "matchcolumn",
    label: "Match the Columns",
    colorClass: "orange",
  },
  {
    key: "fillintheblank",
    label: "Fill in the Blank",
    colorClass: "navy",
  },
  { key: "shortanswer", label: "Short Answer", colorClass: "purple" },
];

export default function EditQuestions() {
  const [chapter, setChapter] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        console.log("✅ USER:", user);

        console.error("Failed to fetch user:", error.message);
      } else {
        setUser(data?.user || null);
      }
    }

    fetchUser();
  }, []);

  return (
    <Layout
      title="Approve Questions"
      description="View, edit, Approve, Delete newly uploaded questions"
    >
      <div className="body__outline">
        <div className="main-body">
          <HeroHeading
            heading="View, Edit, Approve, Delete"
            description={
              <>
                <DDL_SelectChapter value={chapter} onChange={setChapter} />
              </>
            }
          />
          <div className="add-question-wrapper">
            <TabbedPanel tabs={TABS} defaultTab="checkbox">
              {{
                checkbox: <DeleteCheckbox chapterId={chapter} user={user} />,
                radiobutton: (
                  <DeleteRadiobutton chapterId={chapter} user={user} />
                ),
                truefalse: <DeleteTrueFalse chapterId={chapter} user={user} />,
                matchcolumn: (
                  <DeleteMatchColumn chapterId={chapter} user={user} />
                ),
                fillintheblank: (
                  <DeleteFillInTheBlank chapterId={chapter} user={user} />
                ),
                shortanswer: (
                  <DeleteShortAnswer chapterId={chapter} user={user} />
                ),
              }}
            </TabbedPanel>
          </div>
        </div>
      </div>
    </Layout>
  );
}
