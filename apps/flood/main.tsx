import { tx } from '../../shared/i18n';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

// The page title in index.html is Chinese.
document.title = `${tx('洪水来了', 'Flood Is Coming')} · ideas`;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
