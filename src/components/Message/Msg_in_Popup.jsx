import "@styles/Perm/Message.css";
import { useEffect, useState } from "react";

const PopupMessage = ({ type = "info", message, duration = 10000, onClose }) => {
  const [visible, setVisible] = useState(!!message);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        onClose?.(); // Optional: call parent callback
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration, onClose]);

  if (!visible || !message) return null;

  const classMap = {
    success: "msg-success",
    error: "msg-error",
    info: "msg-info",
    warn: "msg-warn",
  };

  return (
    <div className={`popup-success ${classMap[type] || ""}`}>
      <span data-testid={`${classMap[type]}`} id={`${classMap[type]}`}>
        <strong>{message}</strong>
      </span>
      <button
        className="close-button"
        onClick={() => {
          setVisible(false);
          onClose?.();
        }}
      >
        ×
      </button>
    </div>
  );
};

export default PopupMessage;
