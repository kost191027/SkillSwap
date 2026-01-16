import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import AppRouter from './app/AppRouter';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>
);
