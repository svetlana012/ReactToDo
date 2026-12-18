import styles from "./ButtonFilter.module.scss";

interface IButtonFilterProps {
  onFilterChange: (filter: string) => void;
}

export const ButtonFilter = ({ onFilterChange }: IButtonFilterProps) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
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
