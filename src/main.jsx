import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope/index.css';
import '@telegram-apps/telegram-ui/dist/styles.css';
import './styles.css';
import App from './App';

const container = document.getElementById('root');
createRoot(container).render(<App />);
