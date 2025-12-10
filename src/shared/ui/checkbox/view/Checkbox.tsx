import type { FC } from 'react';
import styles from './Checkbox.module.scss';
import type { CheckboxProps } from '../types/Checkbox';

export const Checkbox: FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
  id,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      onChange(e.target.checked);
    }
  };

  return (
    <label htmlFor={id} className={styles.checkboxContainer}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className={styles.checkboxInput}
      />
      <span className={styles.customCheckbox} />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};
