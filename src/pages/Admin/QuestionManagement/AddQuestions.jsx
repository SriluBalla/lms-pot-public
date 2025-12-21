import DDL_SelectChapter from "@components/BackendCalc/DDL_SelectChapter.jsx";
import Layout from "@components/Layout/Layout.jsx";
import AddCheckbox from "@components/QuestionType/Checkbox/Add_Checkbox.jsx";
import AddFillInTheBlank from "@components/QuestionType/FillInTheBlank/Add_FillInTheBlank.jsx";
import AddMatchColumn from "@components/QuestionType/MatchColumn/Add_MatchColumn.jsx";
import AddRadiobutton from "@components/QuestionType/Radiobutton/Add_Radiobutton.jsx";
import AddShortAnswer from "@components/QuestionType/ShortAnswer/Add_ShortAnswer.jsx";
import AddTrueFalse from "@components/QuestionType/TrueFalse/Add_TrueFalse.jsx";
import TabbedPanel from "@components/UI/TabbedPanel.jsx";
import { supabase } from "@db/supabaseClient.js";
import HeroHeading from "@hero/HeroHeading.jsx";
import "@styles/main.css";
import { useEffect, useState } from "react";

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

export default function AddQuestions() {
  const [chapter, setChapter] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user || null);
    }
    getUser();
  }, []);

  return (
    <Layout
      title="Add Questions for Admin"
      description="Add Questions for Admin only"
    >
      <div className="body__outline">
        <div className="main-body">
          <HeroHeading
            heading="Add a New Question for Chapter"
            description={
              <>
                <DDL_SelectChapter value={chapter} onChange={setChapter} />
              </>
            }
          />
          <div className="add-question-wrapper">
            <TabbedPanel tabs={TABS} defaultTab="checkbox">
              {{
                checkbox: <AddCheckbox chapterId={chapter} user={user} />,
                radiobutton: <AddRadiobutton chapterId={chapter} user={user} />,
                truefalse: <AddTrueFalse chapterId={chapter} user={user} />,
                matchcolumn: <AddMatchColumn chapterId={chapter} user={user} />,
                fillintheblank: (
                  <AddFillInTheBlank chapterId={chapter} user={user} />
                ),
                shortanswer: <AddShortAnswer chapterId={chapter} user={user} />,
              }}
            </TabbedPanel>
          </div>
        </div>
      </div>
    </Layout>
  );
}
