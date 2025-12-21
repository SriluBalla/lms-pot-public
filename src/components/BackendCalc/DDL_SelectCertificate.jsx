import { supabase } from "@db/supabaseClient";
import { useEffect, useState } from "react";
import Msg_in_Body from "../Message/Msg_in_Body";

export default function DDL_SelectCertificate({ value, onChange }) {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    async function fetchCertificates() {
      setLoading(true);
      const { data, error } = await supabase
        .from("certificates")
        .select("id, cert_name")
        .order("cert_name");

      if (error) {
        console.error("Error fetching certificates:", error.message);
        setMessage({
          type: "error",
          text: `Failed to load certificates: ${error.message}`,
        });
      } else {
        setCertificates(data);
        setMessage({ type: "", text: "" });
      }
      setLoading(false);
    }

    fetchCertificates();
  }, []);

  return (
    <div className="ddl-chapter">
      <Msg_in_Body type={message.type} text={message.text} />
      <select
        id="certificate"
        name="certificate"
        className="dropdown"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        disabled={loading}
      >
        <option value="">-- Select Certificate --</option>
        {certificates.map((cert) => (
          <option key={cert.id} value={cert.id}>
            {cert.cert_name}
          </option>
        ))}
      </select>
    </div>
  );
}
