import useOutsideClick from "@/shared/lib/hooks/useOutsideClick";

import styles from "./Modal.module.scss";

export const Modal = ({ title, onClose, children }: { title?: string; onClose: () => void; children: React.ReactNode }) => {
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
