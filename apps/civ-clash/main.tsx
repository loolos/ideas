import { tx } from '../../shared/i18n';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

// The page title in index.html is Chinese.
document.title = `${tx('文明对垒', 'Clash of Civilizations')} · ideas`;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
