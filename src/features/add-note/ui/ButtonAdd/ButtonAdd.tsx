import styles from "./ButtonAdd.module.scss";
import type { JSX } from "react";

interface IButtonAddProps {
  onAddNote: () => void;
}

export const ButtonAdd = ({ onAddNote }: IButtonAddProps): JSX.Element => {
  return (
    <button
      className={styles["add__btn"]}
      type="button"
      aria-label="Add note"
      onClick={onAddNote}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 4v16M4 12h16" />
      </svg>
    </button>
  );
};


