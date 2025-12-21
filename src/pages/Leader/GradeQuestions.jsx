import DDL_SelectChapter from "@components/BackendCalc/DDL_SelectChapter";
import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import GradeCheckbox from "@components/QuestionType/Checkbox/Grade_Checkbox";
import GradeFillInTheBlank from "@components/QuestionType/FillInTheBlank/Grade_FillInTheBlank";
import GradeMatchColumn from "@components/QuestionType/MatchColumn/Grade_MatchColumn";
import GradeRadiobutton from "@components/QuestionType/Radiobutton/Grade_Radiobutton";
import GradeShortAnswer from "@components/QuestionType/ShortAnswer/Grade_ShortAnswer";
import GradeTrueFalse from "@components/QuestionType/TrueFalse/Grade_TrueFalse";
import TabbedPanel from "@components/UI/TabbedPanel";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";

export default function GradeQuestions() {
  const [chapter, setChapter] = useState("");
  const [submitted, setSubmitted] = useState({});
  const [results, setResults] = useState({});
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [questionCountPerType, setQuestionCountPerType] = useState({
    checkbox: 0,
    radiobutton: 0,
    truefalse: 0,
    matchcolumn: 0,
    fillintheblank: 0,
  });

  useEffect(() => {
    const fetchApprovedCounts = async () => {
      if (!chapter) return;

      const tables = {
        checkbox: "qa_checkbox",
        radiobutton: "qa_radiobutton",
        truefalse: "qa_truefalse",
        matchcolumn: "qa_matchcolumns",
        fillintheblank: "qa_fillintheblank",
      };

      const counts = {};
      for (const [key, table] of Object.entries(tables)) {
        const { count, error } = await supabase
          .from(table)
          .select("*", { count: "exact", head: true })
          .eq("chapter_id", chapter)
          .eq("is_approved", true);

        counts[key] = error ? 0 : count || 0;
      }

      setQuestionCountPerType(counts);
    };

    fetchApprovedCounts();
  }, [chapter]);

  const TABS = [
    {
      key: "checkbox",
      label: (
        <>
          Checkbox <br />({questionCountPerType.checkbox || 0})
        </>
      ),
      colorClass: "lite-blue",
    },
    {
      key: "radiobutton",
      label: (
        <>
          Radiobutton <br />({questionCountPerType.radiobutton || 0})
        </>
      ),
      colorClass: "yellow",
    },
    {
      key: "truefalse",
      label: (
        <>
          True / False <br />({questionCountPerType.truefalse || 0})
        </>
      ),
      colorClass: "red",
    },
    {
      key: "matchcolumn",
      label: (
        <>
          Match the Columns <br />({questionCountPerType.matchcolumn || 0})
        </>
      ),
      colorClass: "orange",
    },
    {
      key: "fillintheblank",
      label: (
        <>
          Fill in the Blank <br />({questionCountPerType.fillintheblank || 0})
        </>
      ),
      colorClass: "navy",
    },
  ];

  return (
    <Layout title="Grade Questions" description="Grade approved questions">
      <div className="body__outline">
        <HeroHeading
          heading={
            <div className="group-two">
              <h4>Select Chapter for Grading</h4>
              <DDL_SelectChapter value={chapter} onChange={setChapter} />
            </div>
          }
        />
        <div className="add-question-wrapper">
          <TabbedPanel tabs={TABS} defaultTab="checkbox">
            {{
              checkbox: (
                <GradeCheckbox
                  chapterId={chapter}
                  mode="grade"
                  submitted={submitted}
                  setSubmitted={setSubmitted}
                  results={results}
                  setResults={setResults}
                  selectedAnswers={selectedAnswers}
                  setSelectedAnswers={setSelectedAnswers}
                />
              ),
              radiobutton: (
                <GradeRadiobutton
                  chapterId={chapter}
                  mode="grade"
                  submitted={submitted}
                  setSubmitted={setSubmitted}
                  results={results}
                  setResults={setResults}
                  selectedAnswers={selectedAnswers}
                  setSelectedAnswers={setSelectedAnswers}
                />
              ),
              truefalse: (
                <GradeTrueFalse
                  chapterId={chapter}
                  mode="grade"
                  submitted={submitted}
                  setSubmitted={setSubmitted}
                  results={results}
                  setResults={setResults}
                  selectedAnswers={selectedAnswers}
                  setSelectedAnswers={setSelectedAnswers}
                />
              ),
              matchcolumn: (
                <GradeMatchColumn
                  chapterId={chapter}
                  mode="grade"
                  submitted={submitted}
                  setSubmitted={setSubmitted}
                  results={results}
                  setResults={setResults}
                  selectedAnswers={selectedAnswers}
                  setSelectedAnswers={setSelectedAnswers}
                />
              ),
              fillintheblank: (
                <GradeFillInTheBlank
                  chapterId={chapter}
                  mode="grade"
                  submitted={submitted}
                  setSubmitted={setSubmitted}
                  results={results}
                  setResults={setResults}
                  selectedAnswers={selectedAnswers}
                  setSelectedAnswers={setSelectedAnswers}
                />
              ),
              shortanswer: (
                <GradeShortAnswer
                  chapterId={chapter}
                  mode="grade"
                  submitted={submitted}
                  setSubmitted={setSubmitted}
                  results={results}
                  setResults={setResults}
                  selectedAnswers={selectedAnswers}
                  setSelectedAnswers={setSelectedAnswers}
                />
              ),
            }}
          </TabbedPanel>
        </div>
      </div>
    </Layout>
  );
}
