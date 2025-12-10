import type { FC } from 'react';
import styles from './OverviewStats.module.scss';

export const OverviewStats: FC = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.label}>Всего звонков</div>
        <div className={styles.value}>1 284</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Рейтинг отдела</div>
        <div className={styles.value}>4.7 / 5</div>
        <div className={styles.subinfo}>↑ 0.3 за неделю</div>
      </div>

      <div className={styles.card}>
        <div className={styles.label}>Топ-3 сотрудника</div>
        <ul className={styles.topList}>
          <li>
            <span>1. Айсулуу</span>
            <span className={styles.score}>4.9</span>
          </li>
          <li>
            <span>2. Санаят</span>
            <span className={styles.score}>4.7</span>
          </li>
          <li>
            <span>3. Эржан </span>
            <span className={styles.score}>4.6</span>
          </li>
        </ul>
      </div>
    </section>
  );
};
