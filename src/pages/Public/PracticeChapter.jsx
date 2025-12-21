import DDL_SelectChapter from "@components/BackendCalc/DDL_SelectChapter";
import ExamTimer from "@components/Exam/FinalExam/ExamTimer";
import QuestionProgress from "@components/Exam/FinalExam/QuestionProgress";
import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import TabbedPanel from "@components/UI/TabbedPanel";
import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";

import GradeCheckbox from "@components/QuestionType/Checkbox/Grade_Checkbox";
import GradeFillInTheBlank from "@components/QuestionType/FillInTheBlank/Grade_FillInTheBlank";
import GradeMatchColumns from "@components/QuestionType/MatchColumn/Grade_MatchColumn";
import GradeRadiobutton from "@components/QuestionType/Radiobutton/Grade_Radiobutton";
import GradeTrueFalse from "@components/QuestionType/TrueFalse/Grade_TrueFalse";

import "@styles/main.css";

export default function PracticeChapter() {
  const [chapter, setChapter] = useState("");
  const [questionCount, setQuestionCount] = useState(0);
  const [questionCountPerType, setQuestionCountPerType] = useState({});
  const [timeLimit, setTimeLimit] = useState(0);
  const [submitted, setSubmitted] = useState({});
  const [results, setResults] = useState({});
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredPerType, setAnsweredPerType] = useState({
    checkbox: 0,
    radiobutton: 0,
    truefalse: 0,
    matchcolumns: 0,
    fillintheblank: 0,
  });

  useEffect(() => {
    const fetchConfig = async () => {
      if (!chapter) return;

      const { data, error } = await supabase
        .from("qa_practice_question_config")
        .select("question_count, question_type")
        .eq("chapter_id", chapter);

      if (error || !data) return;

      const countByType = {};
      let total = 0;

      for (const row of data) {
        const type = row.question_type.replace("qa_", "");
        countByType[type] = row.question_count || 0;
        total += row.question_count || 0;
      }

      setQuestionCount(total);
      setQuestionCountPerType(countByType);
      setTimeLimit(Math.ceil(total)); // 1 min per question
    };

    fetchConfig();
  }, [chapter]);

  const TABS = [
    {
      key: "checkbox",
      label: (
        <>
          Checkbox <br />({answeredPerType.checkbox || 0} /{" "}
          {questionCountPerType.checkbox || 0})
        </>
      ),
      colorClass: "lite-blue",
    },
    {
      key: "radiobutton",
      label: (
        <>
          Radiobutton <br />({answeredPerType.radiobutton || 0} /{" "}
          {questionCountPerType.radiobutton || 0})
        </>
      ),
      colorClass: "yellow",
    },
    {
      key: "truefalse",
      label: (
        <>
          True / False <br />({answeredPerType.truefalse || 0} /{" "}
          {questionCountPerType.truefalse || 0})
        </>
      ),
      colorClass: "red",
    },
    {
      key: "matchcolumns",
      label: (
        <>
          Match the Columns <br />({answeredPerType.matchcolumns || 0} /{" "}
          {questionCountPerType.matchcolumns || 0})
        </>
      ),
      colorClass: "orange",
    },
    {
      key: "fillintheblank",
      label: (
        <>
          Fill in the Blank <br />({answeredPerType.fillintheblank || 0} /{" "}
          {questionCountPerType.fillintheblank || 0})
        </>
      ),
      colorClass: "navy",
    },
  ];

  return (
    <Layout
      title="Practice Chapter Questions"
      description="Practice your skills by question type"
    >
      <div className="body__outline">
        <div className="main-body">
          <HeroHeading
            heading={
              <div className="group-two">
                <h4>Select Chapter to start Practice</h4>
                <DDL_SelectChapter value={chapter} onChange={setChapter} />
              </div>
            }
          />
          <div className="add-question-wrapper">
            {chapter && questionCount > 0 && (
              <>
                <div className="final-exam-timer">
                  <ExamTimer totalMinutes={timeLimit} />
                </div>

                <div className="exam-progress">
                  <QuestionProgress
                    answered={answeredCount}
                    correct={correctCount}
                    total={questionCount}
                  />
                </div>

                <TabbedPanel tabs={TABS} defaultTab="checkbox">
                  {{
                    checkbox: (
                      <GradeCheckbox
                        chapterId={chapter}
                        mode="practice"
                        submitted={submitted}
                        setSubmitted={setSubmitted}
                        results={results}
                        setResults={setResults}
                        onAnswer={(isCorrect) => {
                          setAnsweredCount((prev) => prev + 1);
                          if (isCorrect) setCorrectCount((prev) => prev + 1);
                          setAnsweredPerType((prev) => ({
                            ...prev,
                            checkbox: prev.checkbox + 1,
                          }));
                        }}
                      />
                    ),
                    radiobutton: (
                      <GradeRadiobutton
                        chapterId={chapter}
                        mode="practice"
                        submitted={submitted}
                        setSubmitted={setSubmitted}
                        results={results}
                        setResults={setResults}
                        onAnswer={(isCorrect) => {
                          setAnsweredCount((prev) => prev + 1);
                          if (isCorrect) setCorrectCount((prev) => prev + 1);
                          setAnsweredPerType((prev) => ({
                            ...prev,
                            radiobutton: prev.radiobutton + 1,
                          }));
                        }}
                      />
                    ),
                    truefalse: (
                      <GradeTrueFalse
                        chapterId={chapter}
                        mode="practice"
                        submitted={submitted}
                        setSubmitted={setSubmitted}
                        results={results}
                        setResults={setResults}
                        onAnswer={(isCorrect) => {
                          setAnsweredCount((prev) => prev + 1);
                          if (isCorrect) setCorrectCount((prev) => prev + 1);
                          setAnsweredPerType((prev) => ({
                            ...prev,
                            truefalse: prev.truefalse + 1,
                          }));
                        }}
                      />
                    ),
                    matchcolumns: (
                      <GradeMatchColumns
                        chapterId={chapter}
                        mode="practice"
                        submitted={submitted}
                        setSubmitted={setSubmitted}
                        results={results}
                        setResults={setResults}
                        onAnswer={(isCorrect) => {
                          setAnsweredCount((prev) => prev + 1);
                          if (isCorrect) setCorrectCount((prev) => prev + 1);
                          setAnsweredPerType((prev) => ({
                            ...prev,
                            matchcolumns: prev.matchcolumns + 1,
                          }));
                        }}
                      />
                    ),
                    fillintheblank: (
                      <GradeFillInTheBlank
                        chapterId={chapter}
                        mode="practice"
                        submitted={submitted}
                        setSubmitted={setSubmitted}
                        results={results}
                        setResults={setResults}
                        onAnswer={(isCorrect) => {
                          setAnsweredCount((prev) => prev + 1);
                          if (isCorrect) setCorrectCount((prev) => prev + 1);
                          setAnsweredPerType((prev) => ({
                            ...prev,
                            fillintheblank: prev.fillintheblank + 1,
                          }));
                        }}
                      />
                    ),
                  }}
                </TabbedPanel>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
