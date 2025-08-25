import React from "react";
import styles from "./ButtonV1.module.scss";

interface ButtonV1Props {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  additionalClassName?: string;
}

const ButtonV1: React.FC<ButtonV1Props> = ({
  label,
  onClick,
  type = "button",
  additionalClassName,
}) => {
  return (
    <div
      className={`${styles.ButtonV1Container} ${
        additionalClassName ? additionalClassName : ""
      }`}
    >
      <button type={type} onClick={onClick}>
        {label}
      </button>
    </div>
  );
};

export default ButtonV1;
