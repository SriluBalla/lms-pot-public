import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import ImageUploader from "../../BackendCalc/Upload_Helper";
import ButtonAction from "../../Button/ButtonAction";
import ButtonSubmit from "../../Button/ButtonSubmit";
import LexicalEditor from "../../Input/Input_LexicalEditor";
import TextInput from "../../Input/Input_TextField";
import PopupMessage from "../../Message/Msg_in_Popup";

const AddCheckCase = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [steps, setSteps] = useState([{ action: "", expected: "" }]);
  const [message, setMessage] = useState(null);
  const [checkCaseCount, setCheckCaseCount] = useState(0);

  const handleImageChange = (file) => setImageFile(file);

  const handleAddStep = () => {
    setSteps([...steps, { action: "", expected: "" }]);
  };

  const handleRemoveStep = (index) => {
    const updated = steps.filter((_, i) => i !== index);
    setSteps(updated.length ? updated : [{ action: "", expected: "" }]);
  };

  const handleStepChange = (index, field, value) => {
    const updated = [...steps];
    updated[index][field] = value;
    setSteps(updated);
  };

  const handleSubmit = async () => {
    console.log("🔄 Submitting check case...");
    setMessage(null);

    if (checkCaseCount >= 5) {
      setMessage({
        type: "warn",
        text: "🚫 You can only submit up to 5 Check Cases at a time. Please delete or update existing check cases first.",
      });
      return;
    }

    try {
      let imageUrl = null;

      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop();
        const fileName = `${uuidv4()}.${fileExt}`;
        console.log("📤 Uploading image:", fileName);

        const { error: uploadError } = await supabase.storage
          .from("qa-checkcase-images")
          .upload(fileName, imageFile);

        if (uploadError) {
          console.error("❌ Upload error:", uploadError);
          setMessage({ type: "error", text: "Image upload failed." });
          return;
        }

        const { data } = supabase.storage
          .from("qa-checkcase-images")
          .getPublicUrl(fileName);

        imageUrl = data?.publicUrl;
        console.log("✅ Image URL:", imageUrl);
      }
      console.log("📝 Submitting Check Case with:", {
        title,
        description,
        issue_image_url: imageUrl,
      });

      const { data: checkCase, error: insertError } = await supabase
        .from("qa_check_cases")
        .insert([{ title, description, issue_image_url: imageUrl }])
        .select()
        .single();

      if (insertError) {
        console.error("❌ Insert error:", insertError);
        setMessage({ type: "error", text: "Failed to save check case." });
        return;
      }

      console.log("✅ Check case inserted:", checkCase);

      const stepsData = steps.map((s, i) => ({
        check_case_id: checkCase.id,
        step_order: i + 1,
        action_step: s.action,
        expected_result: s.expected,
      }));

      const { error: stepsError } = await supabase
        .from("qa_check_case_steps")
        .insert(stepsData);

      if (stepsError) {
        console.error("⚠️ Step insert error:", stepsError);
        setMessage({
          type: "error",
          text: "Check case saved but steps failed.",
        });
      } else {
        console.log("✅ Steps saved");
        setMessage({
          type: "success",
          text: "Check Case saved. Review it on My Check Cases. Submit for review when you are ready.",
        });

        setTimeout(() => {
          window.location.reload();
        }, 5000);

        setTitle("");
        setDescription("");
        setSteps([{ action: "", expected: "" }]);
        setImageFile(null);
      }
    } catch (err) {
      console.error("💥 Unexpected error:", err);
      setMessage({
        type: "info",
        text: "❌ Fill out every field. Only images are optional",
      });
    }
  };

  return (
    <div>
      {message && (
        <PopupMessage
          type={message.type}
          message={message.text}
          onClose={() => setMessage({ type: "", text: "" })}
        />
      )}

      <form
        className="checkcase-container"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <section className="checkcase-form">
          <div className="title navy pad">
            <TextInput
              id="checkcaseTitle"
              name="checkcaseTitle"
              label="Check Case Title"
              placeholder="Product: Component: Page: Feature"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />
          </div>

          <div className="description lite-blue">
            <LexicalEditor
              label="Description"
              p={`Describe the Check Case with relevant technical or business context.`}
              value={description}
              onChange={setDescription}
              maxLength={1500}
              height={300}
              placeholder="Detailed Check Case Overview"
              required
            />
          </div>

          <div className="upload blue pad">
            <ImageUploader
              userId="checkcase-author"
              bucketName="qa-checkcase-images"
              onUpload={handleImageChange}
            />
          </div>

          <div className="checkcase-steps green group-steps">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`step-row ${
                  index % 2 === 0 ? "step-default" : "step-alt"
                }`}
              >
                <TextInput
                  id={`actionStep-${index}`}
                  name="actionStep"
                  label={`Step ${index + 1} - Action`}
                  value={step.action}
                  onChange={(e) =>
                    handleStepChange(index, "action", e.target.value)
                  }
                  required
                />
                <TextInput
                  id={`expectedResult-${index}`}
                  name="expectedResult"
                  label={`Step ${index + 1} - Expected`}
                  value={step.expected}
                  onChange={(e) =>
                    handleStepChange(index, "expected", e.target.value)
                  }
                  required
                />
                <button
                  type="button"
                  className="delete-step-btn"
                  onClick={() => handleRemoveStep(index)}
                  title="Remove Step"
                >
                  ❎
                </button>
              </div>
            ))}
            <div className="addStep">
              <ButtonAction
                id="addStep"
                label="Add Step"
                onClick={handleAddStep}
              />
            </div>
          </div>

          <div className="submit yellow pad">
            <ButtonSubmit label="Submit Check Case" />
          </div>
        </section>
      </form>
    </div>
  );
};

export default AddCheckCase;
