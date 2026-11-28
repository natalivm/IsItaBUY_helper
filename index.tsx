import React from 'react';
import ReactDOM from 'react-dom/client';
import './pwa';
// Self-hosted fonts (were Google Fonts: a render-blocking request to a third party, five
// families and fourteen weights). Only the weights the CSS uses; the variable fonts cover
// their range in one file. JetBrains Mono is gone -- the stock pages' two mono spots use
// IBM Plex Mono, which the ledger already loads.
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/archivo/wght.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import './index.css';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
