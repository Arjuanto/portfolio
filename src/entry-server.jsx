// Prerender entry: renders each page to HTML at build time (see scripts/prerender.mjs).
// Effects and lazy effects don't run here; their plain fallbacks are what gets written.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import AppId from './id/App.jsx';

// built HTML file -> its rendered page
export const pages = {
  'index.html': () => renderToString(<App />),
  'id/index.html': () => renderToString(<AppId />),
};
