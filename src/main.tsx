import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register the HIMDOC PWA worker. The worker caches only the app shell and
// fingerprinted build assets; API, login, video, PDF and download traffic stays network-only.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', {scope: '/'})
      .then((registration) => {
        registration.update().catch(() => undefined);
      })
      .catch((error) => {
        console.warn('HIMDOC service worker registration failed:', error);
      });
  });
}

createRoot(document.getElementById('root')!).render(<App />);
