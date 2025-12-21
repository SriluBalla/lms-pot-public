import { supabase } from "@db/supabaseClient";
import "@styles/FinalExam/FinalExam.css";
import { useEffect, useState } from "react";
import ButtonAction from "../../Button/ButtonAction";
import InputNumber from "../../Input/Input_Number";
import PopupMessage from "../../Message/Msg_in_Popup";

const questionTypes = [
  { key: "qa_checkbox", label: "Checkboxes", colorClass: "lite-blue" },
  { key: "qa_radiobutton", label: "Radio Buttons", colorClass: "yellow" },
  { key: "qa_truefalse", label: "True/False", colorClass: "red" },
  { key: "qa_matchcolumns", label: "Match Columns", colorClass: "orange" },
  { key: "qa_fillintheblank", label: "Fill in the Blank", colorClass: "navy" },
  { key: "qa_shortanswer", label: "Short Answer", colorClass: "purple" },
];

const ConfigFinalExam = ({ certificate_id }) => {
  const [chapters, setChapters] = useState([]);
  const [config, setConfig] = useState({});
  const [message, setMessage] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState(null);

  useEffect(() => {
    if (!certificate_id) return;

    const fetchInitialData = async () => {
      const { data: chaptersData, error: chapErr } = await supabase
        .from("chapters")
        .select("id, chapter_name")
        .order("chapter_name");

      if (chapErr) {
        setMessage({ type: "error", text: "Failed to load chapters." });
        return;
      }

      setChapters(chaptersData);

      const { data: configData, error: configErr } = await supabase
        .from("final_exam_config")
        .select("chapter_id, question_type, question_count")
        .eq("certificate_id", certificate_id);

      if (configErr) {
        setMessage({ type: "error", text: "Failed to load existing config." });
        return;
      }

      const initConfig = chaptersData.reduce((acc, c) => {
        acc[c.id] = {};
        questionTypes.forEach((qt) => {
          const found = configData.find(
            (r) => r.chapter_id === c.id && r.question_type === qt.key
          );
          acc[c.id][qt.key] = found?.question_count ?? 0;
        });
        return acc;
      }, {});

      setConfig(initConfig);
    };

    fetchInitialData();
  }, [certificate_id]);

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
    if (!certificate_id) {
      console.error("❌ No certificate_id provided.");
      return;
    }

    const chapterConfigs = [];
    for (const chapterId in config) {
      for (const qType in config[chapterId]) {
        const count = parseInt(config[chapterId][qType], 10);
        if (!isNaN(count)) {
          chapterConfigs.push({
            certificate_id,
            chapter_id: parseInt(chapterId, 10),
            question_type: qType,
            question_count: count,
          });
        }
      }
    }

    if (chapterConfigs.length === 0) {
      console.warn("⚠️ Nothing to upsert – skipping DB write.");
      setMessage({ type: "warning", text: "No questions selected to save." });
      return;
    }

    console.log("📦 Payload to upsert:", chapterConfigs);

    const { data, error } = await supabase
      .from("final_exam_config")
      .upsert(chapterConfigs, {
        onConflict: ["certificate_id", "chapter_id", "question_type"],
      });

    if (error) {
      console.error("❌ Upsert failed:", error);
      setPopupMessage({
        message: "Failed to save config.",
        type: "error",
      });
      setShowPopup(true);
    } else {
      console.log("✅ Upsert success:", data);
      setPopupMessage({
        message: (
          <>
            Final exam config saved!
            <br />
            You may now run the Final Exam to test.
          </>
        ),
        type: "success",
      });
      setShowPopup(true);
    }
  };

  return (
    <div className="final-exam-config">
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
              <div
                key={`${chapter.id}-${qt.key}`}
                className={`type-block ${qt.colorClass}`}
              >
                <InputNumber
                  id={`final-${chapter.id}-${qt.key}`}
                  label={qt.label}
                  value={config[chapter.id]?.[qt.key] ?? 0}
                  onChange={(val) => handleChange(chapter.id, qt.key, val)}
                  min={0}
                  max={100}
                  step={1}
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="submit center pad">
        <ButtonAction
          id="saveConfigFinalExam"
          label="Save Final Configuration"
          onClick={handleSave}
        />
        {showPopup && (
          <PopupMessage
            message={popupMessage.message}
            type={popupMessage.type}
            onClose={() => setShowPopup(false)}
          />
        )}
      </div>
    </div>
  );
};

export default ConfigFinalExam;
