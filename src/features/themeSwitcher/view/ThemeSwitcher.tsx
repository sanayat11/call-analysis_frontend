import { useEffect, useState, type FC } from 'react';
import { IoMoon, IoSunny } from 'react-icons/io5';
import styles from './ThemeSwitcher.module.scss';

export const ThemeSwitcher: FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(
    (localStorage.getItem('theme') as 'light' | 'dark') || 'dark'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <button
      className={styles.switcher}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      <div className={styles.iconWrapper}>
        {theme === 'dark' ? <IoSunny size={18} /> : <IoMoon size={18} />}
      </div>
    </button>
  );
};
