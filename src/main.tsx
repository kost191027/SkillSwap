import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import AppRouter from './app/AppRouter';

import './app/styles/global.css';


import './shared/assets/styles/tokens/colors.css';
import './shared/assets/styles/tokens/typography.css';
import './shared/assets/styles/fonts.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>
);
