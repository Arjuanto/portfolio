import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// fonts are self-hosted (Fontsource, OFL): no third-party stylesheet blocking the first paint
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import 'lenis/dist/lenis.css';
import './styles.css';

// the HTML is prerendered at build time (scripts/prerender.mjs); hydrate attaches React to it
ReactDOM.hydrateRoot(
  document.getElementById('root'),
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
