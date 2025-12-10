import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Router } from '@/app/routers/router';
import { RouterProvider } from 'react-router-dom';
import '@/app/styles/global.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={Router} />
  </StrictMode>
);
