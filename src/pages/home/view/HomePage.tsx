import { Container } from '@/shared/ui/container/view/Container';
import { CallsMetrics } from '@/widgets/callMetrics/view/CallMetrics';
import { OverviewStats } from '@/widgets/overviewStats/view/OverviewStats';
import type { FC } from 'react';

export const HomePage: FC = () => {
  return (
    <Container>
      <OverviewStats />
      <CallsMetrics />
    </Container>
  );
};
