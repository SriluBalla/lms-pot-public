import { toast } from "sonner";

export const Message = (type, message) => {
  const emojiMap = {
    success: "✅ ",
    error: "❌ ",
    info: "ℹ️ ",
    warn: "⚠️ ",
  };

  const colorMap = {
    success: "#4caf50", // Green
    error: "#f44336", // Red
    info: "#2196f3", // Blue
    warn: "#ff9800", // Yellow/Orange
  };

  toast(message, {
    duration: 5000,
    style: {
      backgroundColor: colorMap[type] || "#333",
      color: "white",
      borderRadius: "8px",
    },
    description: `${emojiMap[type] || ""} ${message}`,
  });
};
