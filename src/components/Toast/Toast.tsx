import { useState, useEffect } from "react";
import type { ToastProps } from "./Toast.types";

type ExtendedToastProps = ToastProps & {
  delay?: number;
  duration?: number;
  closable?: boolean;
};

const Toast = ({
  message,
  type,
  delay = 1000,
  duration = 3000,
  closable = false,
}: ExtendedToastProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setVisible(true);

      const hideTimer = setTimeout(() => {
        setVisible(false);
      }, duration);

      return () => clearTimeout(hideTimer);
    }, delay);

    return () => clearTimeout(showTimer);
  }, [delay, duration]);

  if (!visible) return null;

  return (
    <div
      style={{
        padding: "16px 24px",
        borderRadius: "8px",
        background: type === "success" ? "#d1fae5" : "#fee2e2",
        color: type === "success" ? "#065f46" : "#991b1b",
        fontWeight: 500,
        position: "fixed",
        bottom: "20px",
        right: "20px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        transition: "opacity 0.3s ease",
      }}
    >
      <span>
        {type === "success" && <>✔ {message}</>}
        {type === "error" && <>✖ {message}</>}
      </span>

      {closable && (
        <button
          onClick={() => setVisible(false)}
          style={{
            background: "transparent",
            border: "none",
            color: "inherit",
            fontSize: "20px",
            cursor: "pointer",
            marginLeft: "auto",
          }}
          aria-label="close"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Toast;