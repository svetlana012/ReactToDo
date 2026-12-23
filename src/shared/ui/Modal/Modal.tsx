import useOutsideClick from "@/shared/lib/hooks/useOutsideClick";
import type { ReactNode } from "react";
import styles from "./Modal.module.scss";

interface IModalProps {
  title?: string;
  onClose: () => void;
  children: ReactNode;
}

export const Modal = ({ title, onClose, children }: IModalProps) => {
  const modalRef = useOutsideClick(onClose);

  return (
    <div className={styles.modal}>
      <div className={styles.modal__dialog} ref={modalRef}>
        {title && <h2 className={styles.modal__title}>{title}</h2>}
        {children}
      </div>
    </div>
  );
};
