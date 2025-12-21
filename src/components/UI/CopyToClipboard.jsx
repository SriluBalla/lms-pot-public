import { useState } from "react";
import { Copy } from "lucide-react";

const CopyToClipboard = ({
  textToCopy,
  buttonLabel = "Copy",
  className = "",
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      toast?.success?.("Copied to clipboard!"); // Safe-call toast
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      toast?.error?.("Failed to copy!");
    }
  };

  return (
    <div className="center">
      <button onClick={handleCopy} className={"button"}>
        <Copy size={16} />
        {copied ? "Copied!" : buttonLabel}
      </button>
    </div>
  );
};

export default CopyToClipboard;
