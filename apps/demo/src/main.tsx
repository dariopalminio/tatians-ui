import React from 'react';
import ReactDOM from 'react-dom/client';

import '@tatians-react-ui-lib/ui/styles.css';
import { ThemeProvider } from '@tatians-react-ui-lib/ui';

import App from './App';
import './main.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="system">
      <App />
    </ThemeProvider>
  </React.StrictMode>
);

