// React entry point — runs after index.html loads this file.
// Flow: index.html → main.jsx → App.jsx → child components

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App.jsx';

// Find the #root div from index.html and mount the React app inside it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
