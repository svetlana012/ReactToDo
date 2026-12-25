import { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import { Modal, Loader } from "@/shared/ui";
import styles from "./AddNoteModal.module.scss";
import type { ChangeEvent } from "react";

interface IAddNoteModalProps {
  onAdd: (title: string) => Promise<boolean>;
  onClose: () => void;
}

export const AddNoteModal = ({ onAdd, onClose }: IAddNoteModalProps) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setError("");
  };

  const handleApply = async (): Promise<void> => {
    const newTitle = value.trim();

    if (!newTitle) {
      setError("Note title cannot be empty");
      return;
    }

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const success = await onAdd(newTitle);

      if (!success) {
        setError("Не удалось добавить задачу. Попробуйте ещё раз.");
        return;
      }

      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal title="NEW NOTE" onClose={onClose}>
      <input
        className={clsx(styles.input, {
          [styles["input--error"]]: error,
        })}
        type="text"
        placeholder="Input your note..."
        onChange={handleChange}
        value={value}
        ref={inputRef}
      />

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.actions}>
        <button
          className={clsx(styles.btn, styles.outline)}
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
        >
          CANCEL
        </button>

        <button
          className={clsx(styles.btn, styles.primary)}
          type="button"
          onClick={handleApply}
          disabled={isSubmitting}
        >
          {isSubmitting ? <Loader isInline /> : "APPLY"}
        </button>
      </div>
    </Modal>
  );
};
