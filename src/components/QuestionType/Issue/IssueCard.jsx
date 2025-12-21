import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import DOMPurify from "dompurify";
import { useEffect, useState } from "react";
import SavedProfileCard from "../../BackendCalc/Card_Profile";
import ButtonAction from "../../Button/ButtonAction";
import LexicalEditor from "../../Input/Input_LexicalEditor";

const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  const { data } = supabase.storage.from("qa-issue-images").getPublicUrl(path);
  return data?.publicUrl || "";
};

const IssueCard = (props) => {
  const { issue, mode, onDelete, onReview } = props;
  const [profilesMap, setProfilesMap] = useState({});
  const [reviewNote, setReviewNote] = useState(issue.review_note || "");
  const imageUrl = getImageUrl(issue.issue_image_url);

  const handleApprove = () => onReview(issue.id, "approved", reviewNote);
  const handleDecline = () => onReview(issue.id, "rejected", reviewNote);

  const renderField = (label, value) => (
    <div className="issue-row pad">
      <div className="issue-label">{label}</div>
      <div className="issue-value">{value || "—"}</div>
    </div>
  );

  useEffect(() => {
    async function fetchProfiles() {
      const { data: profiles, error } = await supabase
        .from("profiles")
        .select("id, first_name, last_name, preferred_name, email");

      if (error) {
        console.error("Error fetching profiles", error);
        return;
      }

      const map = {};
      profiles.forEach((p) => {
        map[p.id] = p;
      });

      setProfilesMap(map);
    }

    fetchProfiles();
  }, []);

  const reporter = profilesMap[issue.created_by];
  const reporterName =
    reporter?.preferred_name ||
    `${reporter?.first_name || ""} ${reporter?.last_name || ""}`.trim() ||
    reporter?.email ||
    "Unknown";

  return (
    <div className="issue-container">
      <div className="issue-card">
        <h2 className="title navy pad">{issue.title}</h2>

        <div className="description lite-blue">
          <div
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(issue.description || ""),
            }}
          />
        </div>

        {imageUrl && (
          <div className="issue-img blue">
            <img
              src={imageUrl}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/issues/bad-img-upload.png";
              }}
              alt="Issue Screenshot"
              style={{ maxWidth: "100%", height: "auto" }}
            />
          </div>
        )}

        <div className="actual-result red pad">
          {renderField("Actual Result", issue.actual_result)}
        </div>

        <div className="expected-result green pad">
          {renderField("Expected Result", issue.expected_result)}
        </div>

        <div className="env purple pad">
          {renderField("Reported By:", reporterName)}
          {renderField(
            "Created At:",
            new Date(issue.created_at).toLocaleString()
          )}
          {renderField("Assigned To:", issue.assigned_to)}
          {renderField("Severity:", issue.severity)}
          {renderField("Status:", issue.status)}
          {renderField("Environment:", issue.environment)}
          {renderField("Operating System:", issue.os)}
          {renderField("Device / Browser:", issue.browser)}
        </div>

        <div className="review yellow pad">
          {mode === "manage" ? (
            <>
              {issue.approved ? (
                <div>
                  <h2>🎉 Promoted to Approved Issues</h2>
                  {/* <ButtonAction
                    id="delete"
                    label="Delete"
                    onClick={() => onDelete(issue.id)}
                  /> */}
                </div>
              ) : issue.review_status === "rejected" ? (
                <div>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(
                        `<b>Reviewer Note:</b> ${issue.review_note || ""}`
                      ),
                    }}
                  />
                  <ButtonAction
                    id="delete"
                    label="Delete"
                    onClick={() => onDelete(issue.id)}
                  />
                </div>
              ) : issue.submitted_for_review ? (
                <div>
                  <h2>🕐 Review in progress</h2>
                  {/* <ButtonAction
                    id="delete"
                    label="Delete"
                    onClick={() => onDelete(issue.id)}
                  /> */}
                </div>
              ) : (
                <div style={{ marginTop: 10 }}>
                  <ButtonAction
                    id="dlt-issue"
                    label="Delete"
                    onClick={() => onDelete(issue.id)}
                  />
                  <ButtonAction
                    id="submitIssue"
                    label="Submit for Review"
                    onClick={() => onReview(issue.id)}
                  />
                </div>
              )}
            </>
          ) : mode === "grade" ? (
            <>
              <LexicalEditor
                id="reviewNote"
                name="reviewNote"
                label="Reviewer Note"
                value={reviewNote}
                onChange={setReviewNote}
                height={100}
                maxLength={150}
                placeholder="Add review feedback here"
                required
              />
              <div style={{ marginTop: 10 }}>
                <ButtonAction
                  id="btn-approve"
                  label="Approve"
                  onClick={handleApprove}
                />
                <ButtonAction
                  id="btn-reject"
                  label="Reject"
                  onClick={handleDecline}
                />
              </div>
            </>
          ) : mode === "view" && reporter ? (
            <div className="member-card">
              <SavedProfileCard profile={reporter} />
            </div>
          ) : mode === "delete" ? (
            <ButtonAction
              id="dlt-issue"
              label="Delete"
              onClick={() => onDelete(issue.id)}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default IssueCard;
