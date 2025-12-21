import { supabase } from "@db/supabaseClient";
import "@styles/FinalExam/FinalExam.css";
import { useEffect, useState } from "react";
import ButtonAction from "../../Button/ButtonAction";
import InputNumber from "../../Input/Input_Number";
import Msg_in_Body from "../../Message/Msg_in_Body";

const questionTypes = [
  { key: "qa_checkbox", label: "Checkboxes", colorClass: "lite-blue" },
  { key: "qa_radiobutton", label: "Radio Buttons", colorClass: "yellow" },
  { key: "qa_truefalse", label: "True/False", colorClass: "red" },
  { key: "qa_matchcolumns", label: "Match Columns", colorClass: "orange" },
  { key: "qa_fillintheblank", label: "Fill in the Blank", colorClass: "navy" },
  { key: "qa_shortanswer", label: "Short Answer", colorClass: "purple" },
];

const AdminPracticeConfig = () => {
  const [chapters, setChapters] = useState([]);
  const [config, setConfig] = useState({});
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const { data: chaptersData, error: chaptersError } = await supabase
         .from("chapters")
        .select("id, chapter_name")
        .order("chapter_name");

      if (chaptersError) {
        setMessage({ type: "error", text: "Failed to load chapters." });
        return;
      }

      const { data: configData, error: configError } = await supabase
        .from("qa_practice_question_config")
        .select("*");

      if (configError) {
        setMessage({ type: "error", text: "Failed to load existing config." });
        return;
      }

      // Build initial config from database values
      const initialConfig = {};
      chaptersData.forEach((chapter) => {
        const chapterConfig = {};
        questionTypes.forEach((qt) => {
          const saved = configData.find(
            (c) =>
              c.chapter_id === chapter.id && c.question_type === qt.key
          );
          chapterConfig[qt.key] = saved?.question_count || 0;
        });
        initialConfig[chapter.id] = chapterConfig;
      });

      setChapters(chaptersData);
      setConfig(initialConfig);
    };

    fetchData();
  }, []);

  const handleChange = (chapterId, type, value) => {
    setConfig((prev) => ({
      ...prev,
      [chapterId]: {
        ...prev[chapterId],
        [type]: value,
      },
    }));
  };

  const handleSave = async () => {
    const updates = [];

    for (const chapterId in config) {
      for (const qt of questionTypes) {
        updates.push({
          chapter_id: parseInt(chapterId),
          question_type: qt.key,
          question_count: parseInt(config[chapterId][qt.key]) || 0,
        });
      }
    }

    const { error } = await supabase
      .from("qa_practice_question_config")
      .upsert(updates, { onConflict: ["chapter_id", "question_type"] });

    if (error) {
      setMessage({ type: "error", text: "Failed to save configuration." });
    } else {
      setMessage({ type: "success", text: "Configuration saved successfully." });
    }
  };

  return (
    <div className="practice-quiz-config">
      {chapters.map((chapter, index) => (
        <div
          key={chapter.id}
          className={`config-row horizontal ${
            index % 2 === 0 ? "bg-grey" : "bg-white"
          }`}
        >
          <h3 className="chapter-name">{chapter.chapter_name}</h3>
          <div className="horizontal-questions">
            {questionTypes.map((qt) => (
              <div className={`type-block ${qt.colorClass}`} key={qt.key}>
                <label>{qt.label}</label>
                <InputNumber
                  value={config[chapter.id]?.[qt.key] || 0}
                  onChange={(val) => handleChange(chapter.id, qt.key, val)}
                  min={0}
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="submit center pad">
        <ButtonAction id="saveConfigQuiz" label="Save Practice Quiz Configurations" onClick={handleSave} />
        {message && <Msg_in_Body type={message.type} text={message.text} />}
      </div>
    </div>
  );
};

export default AdminPracticeConfig;
