import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import ImageUploader from "../../BackendCalc/Upload_Helper";
import ButtonSubmit from "../../Button/ButtonSubmit";
import LexicalEditor from "../../Input/Input_LexicalEditor";
import SelectInput from "../../Input/Input_Select";
import TextInput from "../../Input/Input_TextField";
import PopupMessage from "../../Message/Msg_in_Popup";

const Add_Issue = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [actualResult, setActualResult] = useState("");
  const [expectedResult, setExpectedResult] = useState("");
  const [severity, setSeverity] = useState("");
  const [status, setStatus] = useState("");
  const [environment, setEnvironment] = useState("");
  const [browser, setBrowser] = useState("");
  const [os, setOS] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [issueCount, setIssueCount] = useState(0);

  useEffect(() => {
    async function fetchUserAndProfile() {
      const { data: authData } = await supabase.auth.getUser();
      const currentUser = authData?.user;
      if (!currentUser) return;

      setUser(currentUser);

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("first_name, last_name")
        .eq("id", currentUser.id)
        .single();

      if (!error && profile) {
        setFullName(`${profile.first_name} ${profile.last_name}`);
      }

      // Count existing issues
      const { count, error: countError } = await supabase
        .from("qa_issues")
        .select("id", { count: "exact", head: true })
        .eq("created_by", currentUser.id);

      if (!countError) setIssueCount(count);
    }

    fetchUserAndProfile();
  }, []);

  const handleImageChange = (file) => setImageFile(file);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (issueCount >= 5) {
      setMessage({
        type: "warn",
        text: "🚫 You can only submit up to 5 issues at a time. Please delete or update existing issues first.",
      });
      return;
    }

    try {
      if (!user) {
        setMessage({ type: "info", text: "You must be logged in to submit." });
        return;
      }

      const BUCKET_NAME = "qa-issue-images";
      let issue_image_url = null;

      if (imageFile) {
        const fileExt = imageFile.name.split(".").pop();
        const fileName = `${uuidv4()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(filePath, imageFile);

        if (uploadError) {
          console.error("Upload error:", uploadError);
          setMessage({ type: "error", text: "Image upload failed." });
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(filePath);

        issue_image_url = publicUrlData.publicUrl;
      }

      const { error: issueError } = await supabase.from("qa_issues").insert([
        {
          title,
          description,
          actual_result: actualResult,
          expected_result: expectedResult,
          severity,
          status,
          environment,
          browser,
          os,
          assigned_to: assignedTo,
          created_by: user.id,
          issue_image_url,
        },
      ]);

      if (issueError) throw issueError;

      setMessage({
        type: "success",
        text: "✅ Issue saved. Review it on My Issues. Submit for review when you are ready.",
      });

      setTimeout(() => {
        window.location.reload();
      }, 5000);

      setTitle("");
      setDescription("");
      setActualResult("");
      setExpectedResult("");
      setSeverity("");
      setStatus("");
      setEnvironment("");
      setBrowser("");
      setOS("");
      setAssignedTo("");
      setImageFile(null);
    } catch (err) {
      console.error(err);
      setMessage({
        type: "info",
        text: "❌ Fill out every field and environment variable. Only images are optional",
      });
    }
  };

  return (
    <div>
      <PopupMessage
        type={message.type}
        message={message.text}
        onClose={() => setMessage({ type: "", text: "" })}
      />

      <form onSubmit={handleSubmit} className="issue-container">
        <section className="issue-form ">
          <div className="title navy pad">
            <TextInput
              id="issueTitle"
              name="issueTitle"
              label="Issue Title"
              placeholder="Product: Component: Issue"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />
          </div>
          <div className="description lite-blue">
            <LexicalEditor
              label="Description"
              p={`Describe the issue, enhancement, or idea in as much detail as needed. Include any relevant database or API details, SQL queries, affected screens or workflows, and any patterns or steps that help reproduce the behavior.`}
              value={description}
              onChange={setDescription}
              maxLength={1500}
              height={500}
              width="auto"
              required
            />
          </div>

          <div className="issue-img blue">
            <ImageUploader
              userId={user?.id}
              bucketName="qa-issue-images"
              onUpload={(file) => handleImageChange(file)}
            />
          </div>

          <div className="actual-result red pad">
            <TextInput
              id="actualResult"
              name="actualResult"
              label="Actual Result"
              placeholder="What actually happened?"
              value={actualResult}
              onChange={(e) => setActualResult(e.target.value)}
              required
            />
          </div>
          <div className="expected-result green pad">
            <TextInput
              id="expectedResult"
              name="expectedResult"
              label="Expected Result"
              placeholder="What should have happened?"
              value={expectedResult}
              onChange={(e) => setExpectedResult(e.target.value)}
              required
            />
          </div>

          <div className="env purple pad">
            <h2>Extra Details</h2>

            {fullName && (
              <div className="group-two">
                <p>
                  Reported by : <strong>{fullName} </strong>
                </p>
              </div>
            )}

            <SelectInput
              id="assignedTo"
              name="assignedTo"
              label="Assign To"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              options={[
                "Product Owner",
                "Particular Dev",
                "Dev Lead",
                "Default",
              ]}
              placeholder="Select Assignee Role"
            />

            <SelectInput
              id="severity"
              name="severity"
              label="Severity"
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              options={["Blocker", "Critical", "Major", "Minor", "Trivial"]}
              placeholder="Severity"
            />

            <SelectInput
              id="status"
              name="status"
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={[
                "Open",
                "In Progress",
                "Ready for Re-Check",
                "In Checking",
                "Ready for Prod",
                "In Prod",
                "Cannot Reproduce",
                "Closed",
              ]}
              placeholder="----- Status -----"
            />

            <SelectInput
              id="environment"
              name="environment"
              label="Environment"
              value={environment}
              onChange={(e) => setEnvironment(e.target.value)}
              options={["Dev", "Prod", "Stage", "Test", "UAT"]}
              placeholder="Environment"
            />

            <TextInput
              id="os"
              name="os"
              label="Operating System"
              placeholder="Device, operating system, etc."
              value={os}
              onChange={(e) => setOS(e.target.value)}
            />
            <TextInput
              id="browser"
              name="browser"
              label="Browser / App"
              placeholder="Browser, App name"
              value={browser}
              onChange={(e) => setBrowser(e.target.value)}
            />
          </div>
          <div className="submit yellow pad">
            <ButtonSubmit
              className="flagged"
              data-testid="submitIssue"
              label="Submit Issue"
            />
          </div>
        </section>
      </form>
    </div>
  );
};

export default Add_Issue;
