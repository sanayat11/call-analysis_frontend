import type { FC } from 'react';
import styles from './CallMetrics.module.scss';
import { FaSearch } from 'react-icons/fa';
import { FaFilter, FaSortUp, FaSortDown } from 'react-icons/fa';

export const CallsMetrics: FC = () => {
  const metrics = [
    { label: 'Балл', value: 3.9 },
    { label: 'Приветствие', value: 9.3 },
    { label: 'Цель звонка', value: 8.3 },
    { label: 'Выявление потребности', value: 6.5 },
  ];

  return (
    <div className={styles.wrapper}>
      <div className={styles.topBar}>
        <div className={styles.search}>
          <FaSearch className={styles.searchIcon} />
          <input
            placeholder="Поиск по резюме, комментариям..."
            className={styles.searchInput}
          />
        </div>

        <div className={styles.total}>Все звонки: 6</div>
      </div>

      <div className={styles.metricsRow}>
        <div className={styles.metricsLabel}>
          Средние показатели по критериям (баллы)
        </div>

        <div className={styles.metricsValues}>
          {metrics.map((m) => (
            <div key={m.label} className={styles.metricBox}>
              <div className={styles.metricValue} data-score={m.value}>
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.tableHeader}>
        <div className={styles.th}>★</div>
        <div className={styles.th}>Дата/время</div>
        <div className={styles.th}>Сотрудник</div>
        <div className={styles.th}>Мин:сек</div>
        <div className={styles.th}>Резюме</div>

        {metrics.map((m) => (
          <div key={m.label} className={styles.th}>
            {m.label}
            <div className={styles.thControls}>
              <FaSortUp />
              <FaSortDown />
              <FaFilter />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
