import { useState } from "react";
import type { InputProps } from "./Input.types";
import styles from "./Input.module.css";

const Input = ({ type = "text", placeholder, clearable }: InputProps) => {
  const [value, setValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => setValue("");
  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  const isPassword = type === "password";

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <input
        className={styles.inputPassword}
        type={isPassword && showPassword ? "text" : type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          paddingRight: (clearable || isPassword) ? "30px" : undefined,
        }}
      />

      {clearable && value && (
        <button
          onClick={handleClear}
          type="button"
          className={styles.closeButton}
          aria-label="Clear input"
        >
          ✕
        </button>
      )}

      {isPassword && (
        <button
          onClick={toggleShowPassword}
          type="button"
          className={styles.eyeButton}
          aria-label={showPassword ? "Close passwort" : "Open password"}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      )}

      
    </div>
  );
};

export default Input;