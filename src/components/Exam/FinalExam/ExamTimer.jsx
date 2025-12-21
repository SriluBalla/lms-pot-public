import React, { useEffect, useState, useRef } from "react";
import PopupMessage from "../../Message/Msg_in_Popup";

const ExamTimer = ({ totalMinutes = 0, isExamSubmitted, examUUID }) => {
  const [secondsLeft, setSecondsLeft] = useState(null);
  const [reminderMessage, setReminderMessage] = useState("");
  const intervalId = useRef(null);
  const shown5min = useRef(false);
  const shown1min = useRef(false);
  const shownFinal = useRef(false);
  const LOCAL_KEY = `exam_${examUUID}_timer`;

  // Load from localStorage on mount
  useEffect(() => {
    if (examUUID && !isExamSubmitted) {
      const stored = localStorage.getItem(LOCAL_KEY);
      if (stored) {
        const parsed = parseInt(stored);
        if (!isNaN(parsed)) {
          console.log("⏳ Restored timer from localStorage:", parsed);
          setSecondsLeft(parsed);
          return;
        }
      }
      setSecondsLeft(totalMinutes * 60); // fallback
    }
  }, [examUUID, isExamSubmitted, totalMinutes]);

  // Countdown logic and localStorage sync
  useEffect(() => {
    if (intervalId.current) {
      clearInterval(intervalId.current);
      intervalId.current = null;
    }

    if (isExamSubmitted || secondsLeft === 0 || secondsLeft === null) {
      if (isExamSubmitted && secondsLeft !== 0) {
        setSecondsLeft(0);
      }
      return;
    }

    intervalId.current = setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev - 1;

        // Save current time to localStorage
        localStorage.setItem(LOCAL_KEY, next.toString());

        // Show timed popups
        if (next === 300 && !shown5min.current) {
          shown5min.current = true;
          setReminderMessage("⏳ 5 minutes remaining!");
        } else if (next === 60 && !shown1min.current) {
          shown1min.current = true;
          setReminderMessage("⚠️ Just 1 minute left. Wrap up!");
        } else if (next === 0 && !shownFinal.current) {
          shownFinal.current = true;
          setReminderMessage("🔔 Time is up! Submitting now...");
        }

        return next <= 0 ? 0 : next;
      });
    }, 1000);

    return () => {
      clearInterval(intervalId.current);
      intervalId.current = null;
    };
  }, [secondsLeft, isExamSubmitted, LOCAL_KEY]);

  // Cleanup after exam submission
  useEffect(() => {
    if (isExamSubmitted) {
      localStorage.removeItem(LOCAL_KEY);
      console.log("🧹 Timer removed from localStorage");
    }
  }, [isExamSubmitted]);

  // Auto-dismiss popup
  useEffect(() => {
    if (!reminderMessage) return;
    const timeout = setTimeout(() => {
      setReminderMessage("");
    }, 4000);
    return () => clearTimeout(timeout);
  }, [reminderMessage]);

  const formatTime = () => {
    const min = Math.floor((secondsLeft ?? 0) / 60)
      .toString()
      .padStart(2, "0");
    const sec = ((secondsLeft ?? 0) % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  };

  if (secondsLeft === null || totalMinutes === 0) return null;

  return (
    <>
      {reminderMessage && (
        <PopupMessage
          type="WARN"
          message={reminderMessage}
          onClose={() => setReminderMessage("")}
        />
      )}
      <div className="timer-box">
        <span className="timer-label">⏰ Time Left: </span>
        <span className={secondsLeft === 0 ? "expired" : ""}>
          {formatTime()}
        </span>
      </div>
    </>
  );
};

export default ExamTimer;
