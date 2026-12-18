import { useState, useEffect, useRef } from "react";
import clsx from "clsx";

import { Modal } from "@/shared/ui";

import styles from "./EditNoteModal.module.scss";

interface IEditNoteModalProps {
  id: string;
  title: string;
  onEdit: (id: string, newTitle: string) => Promise<boolean>;
  onClose: () => void;
}

export const EditNoteModal = ({ id, title, onEdit, onClose }: IEditNoteModalProps) => {
  const [value, setValue] = useState(title);
  const [error, setError] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (event) => {
    setValue(event.target.value);
    setError("");
  };

  const handleApply = async () => {
    const newTitle = value.trim();

    if (!newTitle) {
      setError("Note title cannot be empty");
      return;
    }

    const success = await onEdit(id, newTitle);

    if (!success) {
      setError("Не удалось обновить заметку. Попробуйте ещё раз.");
      return;
    }

    onClose();
  };

  return (
    <Modal title="EDIT NOTE" onClose={onClose}>
      <input
        className={clsx(styles.input, {
          [styles["input--error"]]: error,
        })}
        type="text"
        placeholder="Input your note..."
        value={value}
        onChange={handleChange}
        ref={inputRef}
      />

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.actions}>
        <button
          className={clsx(styles.btn, styles.outline)}
          type="button"
          onClick={onClose}
        >
          CANCEL
        </button>

        <button
          className={clsx(styles.btn, styles.primary)}
          type="button"
          onClick={handleApply}
        >
          APPLY
        </button>
      </div>
    </Modal>
  );
};
