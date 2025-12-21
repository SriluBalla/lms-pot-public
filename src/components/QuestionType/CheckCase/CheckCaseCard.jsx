import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import DOMPurify from "dompurify";
import { useEffect, useState } from "react";
import SavedProfileCard from "../../BackendCalc/Card_Profile";
import ButtonAction from "../../Button/ButtonAction";
import LexicalEditor from "../../Input/Input_LexicalEditor";

const CheckCaseCard = ({ checkCase, steps = [], mode, onDelete, onReview }) => {
  const [profilesMap, setProfilesMap] = useState({});
  const [reviewNote, setReviewNote] = useState(checkCase.reviewer_note || "");
  const imageUrl = checkCase.issue_image_url;

  const handleApprove = () => onReview(checkCase.id, "approved", reviewNote);
  const handleDecline = () => onReview(checkCase.id, "rejected", reviewNote);

  const renderField = (label, value) => (
    <div className="issue-row pad">
      <div className="issue-label">{label}</div>
      <div className="issue-value">{value || "—"}</div>
    </div>
  );

  useEffect(() => {
    async function fetchProfiles() {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, first_name, last_name, preferred_name, email");

      if (error) {
        console.error("Error fetching profiles", error);
        return;
      }

      const map = {};
      data.forEach((p) => {
        map[p.id] = p;
      });
      setProfilesMap(map);
    }

    fetchProfiles();
  }, []);

  const reporter = profilesMap[checkCase.created_by];
  const reporterName =
    reporter?.preferred_name ||
    `${reporter?.first_name || ""} ${reporter?.last_name || ""}`.trim() ||
    reporter?.email ||
    "Unknown";

  return (
    <div className="issue-container">
      <div className="issue-card">
        <h2 className="title navy pad">{checkCase.title}</h2>

        <div className="description lite-blue">
          <div
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(checkCase.description || ""),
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
              alt="Check Case Screenshot"
              style={{ maxWidth: "100%", height: "auto" }}
            />
          </div>
        )}

        <div className="expected-result green pad">
          <h4>Steps to Reproduce</h4>
          {steps.length === 0 ? (
            <p>— No steps defined —</p>
          ) : (
            <ol>
              {steps
                .sort((a, b) => a.step_order - b.step_order)
                .map((step, index) => (
                  <li key={index} style={{ marginBottom: "1rem" }}>
                    <strong>Action:</strong> {step.action_step} <br />
                    <strong>Expected:</strong> {step.expected_result}
                  </li>
                ))}
            </ol>
          )}
        </div>

        <div className="env purple pad">
          {renderField("Reported By:", reporterName)}
          {renderField(
            "Created At:",
            new Date(checkCase.created_at).toLocaleString()
          )}
        </div>

        <div className="review yellow pad">
          {mode === "manage" ? (
            <>
              {checkCase.approved ? (
                <h2>🎉 Promoted to Approved Check Cases</h2>
              ) : checkCase.review_status === "rejected" ? (
                <>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(
                        `<b>Reviewer Note:</b> ${checkCase.reviewer_note || ""}`
                      ),
                    }}
                  />
                  <ButtonAction
                    id="delete"
                    label="Delete"
                    onClick={() => onDelete(checkCase.id)}
                  />
                </>
              ) : checkCase.submitted_for_review ? (
                <h2>🕐 Review in progress</h2>
              ) : (
                <div style={{ marginTop: 10 }}>
                  <ButtonAction
                    id="dlt-checkcase"
                    label="Delete"
                    onClick={() => onDelete(checkCase.id)}
                  />
                  <ButtonAction
                    id="submitCheckCase"
                    label="Submit for Review"
                    onClick={() => onReview?.(checkCase.id)}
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
              id="dlt-checkcase-delete"
              label="Delete"
              onClick={() => onDelete(checkCase.id)}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default CheckCaseCard;
