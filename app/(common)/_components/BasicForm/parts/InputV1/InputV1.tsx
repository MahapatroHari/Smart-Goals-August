import React from "react";
import styles from "./InputV1.module.scss";

interface InputProps {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  error?: string;
}

const InputV1: React.FC<InputProps> = ({
  label = "",
  value,
  onChange,
  type = "text",
  error,
}) => {
  return (
    <div className={styles.inputContainer}>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={label}
        style={{
          padding: "0.5rem",
          border: error ? "1px solid red" : "1px solid #ccc",
          borderRadius: "4px",
          width: "100%",
        }}
      />
      {error && <p style={{ color: "red", marginTop: "0.3rem" }}>{error}</p>}
    </div>
  );
};

export default InputV1;
