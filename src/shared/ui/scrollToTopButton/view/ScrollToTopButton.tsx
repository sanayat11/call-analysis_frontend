import { useScrollToTopButton } from '@/shared/hooks/useScrollToTopButton';
import styles from './ScrollToTopButton.module.scss';
import { Button } from '@/shared/ui/button/view/Button';
import { GoArrowUp } from 'react-icons/go';
import clsx from 'clsx';

export const ScrollToTop = () => {
  const { isVisible, scrollToTop } = useScrollToTopButton(300);

  return (
    <Button
      className={clsx(styles.scrollTopBtn, { [styles.visible]: isVisible })}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <GoArrowUp />
    </Button>
  );
};
