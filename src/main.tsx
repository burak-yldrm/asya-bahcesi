import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import './styles/conservatory.css';
import App from './App.tsx';
import { loadSeasonPreference, resolveActiveSeason } from './utils/seasonUtils';
import { loadThemePreference, resolveActiveTheme } from './utils/themeUtils';

// Apply initial theme & season synchronously before first paint (prevents light/dark flash)
const initialNow = new Date();
document.documentElement.dataset.theme = resolveActiveTheme(loadThemePreference(), initialNow);
document.documentElement.dataset.season = resolveActiveSeason(loadSeasonPreference(), initialNow);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Register lightweight PWA Service Worker in production builds
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Service worker registration failed gracefully
    });
  });
}
