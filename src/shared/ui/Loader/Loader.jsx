import clsx from "clsx";
import styles from "./Loader.module.scss";

export const Loader = ({ isInline = false }) => {
  return (
    <div
      className={clsx(
        styles.loaderContainer,
        isInline && styles["loaderContainer--inline"],
      )}
    >
      <div
        className={clsx(styles.loader, isInline && styles["loader--inline"])}
      ></div>
    </div>
  );
};
