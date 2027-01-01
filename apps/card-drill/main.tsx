import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { tx } from '../../shared/i18n';
import { App } from './App';

document.title = tx('字卡雨', 'Card Drill');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
