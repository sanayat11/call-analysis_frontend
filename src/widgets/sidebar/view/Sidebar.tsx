import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.scss';
import { Typography } from '@/shared/ui';
import { IoSettingsOutline, IoPeopleOutline } from 'react-icons/io5';
import { IoCallOutline } from 'react-icons/io5';
import { GrMoney } from 'react-icons/gr';
import { FaRegHeart } from 'react-icons/fa6';

export const Sidebar: FC = () => {
  const navLinks = [
    { path: '/', label: 'Все звонки', icon: <IoCallOutline size={20} /> },
    { path: '/favourite', label: 'Избранное', icon: <FaRegHeart size={20} /> },
    {
      path: '/employees',
      label: 'Сотрудники',
      icon: <IoPeopleOutline size={20} />,
    },
    { path: '/balance', label: 'Баланс', icon: <GrMoney size={20} /> },
    {
      path: '/settings',
      label: 'Настройки',
      icon: <IoSettingsOutline size={20} />,
    },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.inner}>
        {navLinks.map(({ path, label, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            <div className={styles.item}>
              {icon}
              <Typography variant="medium" weight="medium">
                {label}
              </Typography>
            </div>
          </NavLink>
        ))}
      </div>
    </aside>
  );
};
