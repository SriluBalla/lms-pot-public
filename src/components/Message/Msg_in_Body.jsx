import "@styles/Body/Message.css";
import { useEffect, useState } from "react";

// 1. Set the default duration to 10000ms (10 seconds)
const DEFAULT_DURATION = 10000; 

const Msg_in_Body = ({ 
  type, 
  text, 
  duration = DEFAULT_DURATION, // Use the new default
  onExpire, 
  persist = false 
}) => {
  const [visible, setVisible] = useState(!!text);

  useEffect(() => {
    if (text) {
      setVisible(true);
      
      // Logic for non-persistent messages with a valid duration
      if (!persist && typeof duration === "number" && duration > 0) {
        const timer = setTimeout(() => {
          setVisible(false);
          onExpire?.(); // notify parent
        }, duration);
        
        return () => clearTimeout(timer);
      } 
      // 💡 If 'persist' is true, the timer is NOT set, and the message remains
      // visible as long as 'text' is provided and the component is mounted.
    }
  }, [text, duration, onExpire, persist]);

  if (!visible || !text) return null;

  const classMap = {
    success: "msg-success",
    error: "msg-error",
    info: "msg-info",
    warn: "msg-warn",
  };

  return (
    <div className={`msg-wrapper ${classMap[type] || ""}`}>
      <span data-testid={`${classMap[type]}`} id={`${classMap[type]}`}>
        {text}
      </span>
    </div>
  );
};

export default Msg_in_Body;