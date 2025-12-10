import type { FC } from 'react';
import { useState } from 'react';
import styles from './Header.module.scss';
import { Button } from '@/shared/ui';
import { ThemeSwitcher } from '@/features/themeSwitcher/view/ThemeSwitcher';
import { DropDown } from '@/shared/ui/dropDown/view/DropDown';
import { IoCloudDownloadOutline } from 'react-icons/io5';

export const Header: FC = () => {
  const [employees, setEmployees] = useState<string[]>([]);
  const [scenarios, setScenarios] = useState<string[]>([]);
  const [period, setPeriod] = useState<string[]>([]);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.filters}>
          <DropDown
            label="Период"
            width="180px"
            placeholder="Выберите период"
            multiple={false}
            value={period}
            onChange={(v) => setPeriod(v)}
            options={[
              { label: 'Сегодня', value: 'today' },
              { label: 'Последние 7 дней', value: '7d' },
              { label: 'Последние 30 дней', value: '30d' },
              { label: 'Этот месяц', value: 'month' },
              { label: 'Этот год', value: 'year' },
            ]}
          />

          <DropDown
            label="Сотрудники"
            width="240px"
            multiple
            quickActions
            placeholder="Выберите сотрудника"
            value={employees}
            onChange={setEmployees}
            options={[
              { label: 'Иванов', value: 'ivanov' },
              { label: 'Петров', value: 'petrov' },
              { label: 'Сидоров', value: 'sidorov' },
            ]}
          />

          <DropDown
            label="Сценарии"
            width="240px"
            multiple
            quickActions
            value={scenarios}
            onChange={setScenarios}
            options={[
              { label: 'Все', value: 'all' },
              { label: 'Холодный обзвон', value: 'cold' },
              { label: 'Техподдержка', value: 'support' },
              { label: 'Повторный звонок', value: 'repeat' },
            ]}
          />
        </div>

        <div className={styles.actions}>
          <Button className={styles.exportButton}>
            Экспорт
            <IoCloudDownloadOutline size={18} className={styles.icon} />
          </Button>
          <div className={styles.themeSwitcherWrap}>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
};
