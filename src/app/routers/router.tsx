import { ROUTES } from '@/shared/constants/constants';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/app/layout/Layout';
import { HomePage } from '@/pages/home/view/HomePage';
import { EmployeesPage } from '@/pages/employees/view/EmployeesPage';
import { SettingPage } from '@/pages/setting/view/SettingPage';
import { AllCallsPage } from '@/pages/allCalls/view/AllCallsPage';
import { FavouritePage } from '@/pages/favourite';
import { BalancePage } from '@/pages/balance/view/BalancePage';

export const Router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <HomePage />,
      },
      {
        path: ROUTES.FAVOURITE,
        element: <FavouritePage />,
      },
      {
        path: ROUTES.EMPLOYEES,
        element: <EmployeesPage />,
      },
      {
        path: ROUTES.SETTINGS,
        element: <SettingPage />,
      },
      {
        path: ROUTES.ALL_CALLS,
        element: <AllCallsPage />,
      },
      {
        path: ROUTES.BALANCE,
        element: <BalancePage />,
      },
    ],
  },
]);
