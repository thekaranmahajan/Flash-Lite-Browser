// Ensure FormData.prototype.keys exists to prevent formdata-polyfill from attempting to overwrite window.fetch
if (typeof window !== 'undefined' && typeof FormData !== 'undefined' && !FormData.prototype.keys) {
  // @ts-ignore
  FormData.prototype.keys = function* () {
    // @ts-ignore
    for (const key in this) {
      yield key;
    }
  };
}

import React from 'react';
import ReactDOM from 'react-dom/client';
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