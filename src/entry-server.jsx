// Prerender entry: renders the page to HTML at build time (see scripts/prerender.mjs).
// Effects and lazy effects don't run here; their plain fallbacks are what gets written.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export const render = () => renderToString(<App />);
