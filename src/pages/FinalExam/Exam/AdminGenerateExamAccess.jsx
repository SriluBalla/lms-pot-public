import SavedProfileCard from "@components/BackendCalc/Card_Profile";
import ComboBoxSelect from "@components/Input/Input_ComboBox";
import DateInput from "@components/Input/Input_Date";
import SelectInput from "@components/Input/Input_Select";
import Layout from "@components/Layout/Layout";
import CopyToClipboard from "@components/UI/CopyToClipboard";
import { supabase } from "@db/supabaseClient";
import "@styles/FinalExam/FinalExam.css";
import "@styles/main.css";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const AdminGenerateExamAccess = () => {
  const [users, setUsers] = useState([]);
  const [certs, setCerts] = useState([]);
  const [userId, setUserId] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [certId, setCertId] = useState("");
  const [password, setPassword] = useState("");
  const [examUUID, setExamUUID] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const fetchUsersAndCerts = async () => {
      try {
        const { data: userData, error: userError } = await supabase.from(
          "profiles"
        ).select(`
          id,
          email,
          first_name,
          last_name,
          preferred_name,
          profile_img_url,
          gender,
          birth_month,
          birth_day,
          country,
          years_experience,
          self_intro,
          linkedin,
          github,
          blog
        `);

        if (userError) {
          console.error("Error fetching users:", userError.message);
          setUsers([]);
        } else {
          setUsers(userData || []);
        }

        const { data: certData, error: certError } = await supabase
          .from("certificates")
          .select("id, cert_name");

        if (certError) {
          console.error("Error fetching certificates:", certError.message);
          setCerts([]);
        } else {
          setCerts(certData || []);
        }
      } catch (err) {
        console.error("Unexpected error fetching users or certs:", err);
      }
    };

    fetchUsersAndCerts();
  }, []);

  const handleUserSelect = (id) => {
    const found = users.find((u) => u.id === id);
    setUserId(id);
    setSelectedUser(found || null);
  };

  useEffect(() => {
    const defaultExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]; // Format: YYYY-MM-DD
    setExpiresAt(defaultExpiry);
  }, []);

  const generateAccess = async () => {
    if (!userId || !certId) {
      alert("Please select a user and certificate.");
      return;
    }

    const expiry = expiresAt
      ? new Date(expiresAt)
      : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    const cert = certs.find((c) => c.id === certId);
    const certName = cert?.cert_name || "Certificate";

    // Check for existing access
    const { data: existingAccess, error: fetchError } = await supabase
      .from("final_exam_attempts")
      .select("*")
      .eq("user_id", userId)
      .eq("certificate_id", certId)
      .order("created_at", { ascending: false })
      .limit(1);

    if (fetchError) {
      alert("❌ Error checking existing access: " + fetchError.message);
      return;
    }

    // Reuse if valid and not started
    if (
      existingAccess &&
      existingAccess.length > 0 &&
      new Date(existingAccess[0].expires_at) > new Date() &&
      !existingAccess[0].started_at
    ) {
      const reused = existingAccess[0];
      setExamUUID(reused.exam_uuid); // ✅ fix here
      setPassword(reused.password); // ✅ fix here
      setSuccessMsg(
        `👤 Name: ${selectedUser?.first_name || ""} ${
          selectedUser?.last_name || ""
        }
      📧 Email: ${selectedUser?.email}
      🏷️ Certificate: ${certName}
      🔐 Password: ${reused.pwd}
      🔗 Exam Link: ${reused.uuid}
      📅 Expires on: ${new Date(reused.expires_at).toLocaleString()}`

        // `✅ Exam access already exists!
      );

      return;
    }

    // Create new access
    const uuid = uuidv4();
    const pwd = uuidv4().slice(0, 8);

    const { error: insertError } = await supabase
      .from("final_exam_attempts")
      .insert([
        {
          password: pwd,
          exam_uuid: uuid,
          user_id: userId,
          certificate_id: certId,
          expires_at: expiry,
        },
      ]);

    if (insertError) {
      alert("❌ Failed to generate exam access: " + insertError.message);
      return;
    }

    setExamUUID(uuid);
    setPassword(pwd);
    setSuccessMsg(
      `👤 Name: ${selectedUser?.first_name || ""} ${
        selectedUser?.last_name || ""
      }
      📧 Email: ${selectedUser?.email}
      🏷️ Certificate: ${certName}
      🔐 Password: ${pwd}
      🔗 Exam Link: ${uuid}
      📅 Expires on: ${expiry.toLocaleString()}`

      // `✅ Exam access for the first time
    );
  };

  return (
    <Layout
      title="Admin Generate Exam Code"
      description="Admin Generate Exam Code for Product Owner in Test Certification"
    >
      <div className="body__outline">
        <div className="exam-access">
          <div className="admin-setup lite-blue pad">
            <h2 className="center"> Set up Access Code </h2>

            <ComboBoxSelect
              items={users}
              displayField="first_name"
              valueField="id"
              label="Search by Name"
              placeholder="Search by name"
              onSelect={handleUserSelect}
            />

            <ComboBoxSelect
              items={users}
              displayField="email"
              valueField="id"
              label="Search by Email"
              placeholder="Search by email"
              onSelect={handleUserSelect}
            />

            <SelectInput
              id="certificateName"
              name="certificateName"
              label="Certificate Name:"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              options={certs.map((c) => ({
                value: c.id,
                label: c.cert_name,
              }))}
              placeholder="-- Select Certificate --"
            />

            <DateInput
              id="expirationDate"
              name="expirationDate"
              label="Expiration Date:"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              required
              type="error"
            />

            <button className="button" onClick={generateAccess}>
              🚀 Generate Access
            </button>
          </div>
          <div className="profile-card">
            {selectedUser && (
              <div className="member-card">
                <SavedProfileCard profile={selectedUser} />
              </div>
            )}
          </div>
          <div className="generate-code blue pad">
            <h2 className="center"> User Access Code </h2>

            {successMsg && (
              <div className="success-msg">
                {successMsg.split("\n").map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}

                <CopyToClipboard
                  textToCopy={successMsg}
                  buttonLabel="📋 Copy Exam Info"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminGenerateExamAccess;
