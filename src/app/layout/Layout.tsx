import { Header } from '@/widgets/header/view/Header';
import type { FC } from 'react';
import { Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/shared/ui/scrollToTopButton/view/ScrollToTopButton';
import { Suspense } from 'react';
import { useScrollToTop } from '@/shared/hooks/useScroll';
import { Sidebar } from '@/widgets/sidebar/view/Sidebar';
import styles from './Layout.module.scss';

export const Layout: FC = () => {
  useScrollToTop();

  return (
    <div className={styles.wrapper}>
      <Sidebar />
      <div className={styles.content}>
        <Header />
        <main className={styles.main}>
          <Suspense fallback={<div>Загрузка...</div>}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      <ScrollToTop />
    </div>
  );
};
