import { EFilter } from "@/entities/note/model/useTodo";
import styles from "./ButtonFilter.module.scss";
import type { ChangeEvent } from "react";

interface IButtonFilterProps {
  onFilterChange: (filter: EFilter) => void;
}

export const ButtonFilter = ({ onFilterChange }: IButtonFilterProps) => {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onFilterChange(event.target.value as EFilter);
  };
  return (
    <select
      className={styles.filter}
      aria-label="Filter"
      onChange={handleChange}
    >
      <option value={EFilter.ALL} className={styles.filter__option}>
        ALL
      </option>
      <option value={EFilter.COMPLETE} className={styles.filter__option}>
        COMPLETE
      </option>
      <option value={EFilter.INCOMPLETE} className={styles.filter__option}>
        INCOMPLETE
      </option>
    </select>
  );
};
