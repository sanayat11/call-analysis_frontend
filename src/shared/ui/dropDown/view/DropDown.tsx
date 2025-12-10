import { useState, useRef, useEffect, type FC } from 'react';
import styles from './DropDown.module.scss';
import type { DropDownProps } from '../types/DropDown';
import { Checkbox } from '@/shared/ui/checkbox/view/Checkbox';
import { Button } from '../../button/view/Button';

export const DropDown: FC<DropDownProps> = ({
  label,
  options,
  value,
  placeholder = 'Выберите значение',
  onChange,
  width = '260px',
  quickActions = false,
  multiple = true,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selectedLabels =
    value.length === 0
      ? placeholder
      : options
          .filter((o) => value.includes(o.value))
          .map((o) => o.label)
          .join(', ');

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const toggleValue = (val: string) => {
    if (!multiple) {
      onChange([val]);
      setOpen(false);
      return;
    }

    if (value.includes(val)) {
      onChange(value.filter((v) => v !== val));
    } else {
      onChange([...value, val]);
    }
  };

  const selectAll = () => onChange(options.map((o) => o.value));
  const selectNone = () => onChange([]);

  return (
    <div className={styles.wrapper} style={{ width }} ref={ref}>
      {label && <div className={styles.label}>{label}</div>}

      <button
        className={`${styles.toggle} ${open ? styles.open : ''}`}
        onClick={() => setOpen(!open)}
        type="button"
      >
        <span className={styles.selectedText}>{selectedLabels}</span>
        <div className={styles.arrow} />
      </button>

      {open && (
        <div className={styles.menu}>
          {quickActions && multiple && (
            <div className={styles.quickActions}>
              <Button type="button" onClick={selectAll}>
                Все
              </Button>
              <Button type="button" onClick={selectNone}>
                Очистить
              </Button>
            </div>
          )}

          <ul className={styles.optionsList}>
            {options.map((opt) => (
              <li key={opt.value} className={styles.item}>
                {multiple ? (
                  <Checkbox
                    checked={value.includes(opt.value)}
                    onChange={() => toggleValue(opt.value)}
                    label={opt.label}
                    id={opt.value}
                  />
                ) : (
                  <button
                    type="button"
                    className={styles.singleOption}
                    onClick={() => toggleValue(opt.value)}
                  >
                    {opt.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
