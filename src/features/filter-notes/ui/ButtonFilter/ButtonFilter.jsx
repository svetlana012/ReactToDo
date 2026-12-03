import styles from "./ButtonFilter.module.scss";

export const ButtonFilter = ({ onFilterChange }) => {
  const handleChange = (event) => {
    onFilterChange(event.target.value);
  };
  return (
    <select
      className={styles.filter}
      aria-label="Filter"
      onChange={handleChange}
    >
      <option value="ALL" className={styles.filter__option}>
        ALL
      </option>
      <option value="COMPLETE" className={styles.filter__option}>
        COMPLETE
      </option>
      <option value="INCOMPLETE" className={styles.filter__option}>
        INCOMPLETE
      </option>
    </select>
  );
};
