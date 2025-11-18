import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';

const globalStyles = (
  <GlobalStyles
    styles={{
      body: {
        margin: 0,
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, #1c2942 0%, #0b152a 45%, #050914 100%)',
        fontFamily: '"Roboto", "Segoe UI", sans-serif',
        color: '#e2e8f0',
      },
      '#root': {
        minHeight: '100vh',
      },
      '*::-webkit-scrollbar': {
        width: 8,
        height: 8,
      },
      '*::-webkit-scrollbar-thumb': {
        backgroundColor: 'rgba(148,163,184,0.25)',
        borderRadius: 4,
      },
      '.MuiPaper-root': {
        background: 'linear-gradient(160deg, rgba(15,23,42,0.85) 0%, rgba(10,14,26,0.92) 100%)',
        color: '#e2e8f0',
        border: '1px solid rgba(148,163,184,0.16)',
        borderRadius: 18,
        boxShadow: '0 25px 50px -20px rgba(15,23,42,0.7)',
      },
      '.MuiTableCell-root': {
        borderColor: 'rgba(148,163,184,0.12)',
      },
      '.MuiTypography-body1, .MuiTypography-body2': {
        color: 'rgba(226,232,240,0.85)',
      },
    }}
  />
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CssBaseline />
    {globalStyles}
    <App />
  </React.StrictMode>
);