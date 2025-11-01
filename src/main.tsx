import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import "./serviceWorker";
import { unregister } from './serviceWorker';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme/theme';
import { GlobalStyles } from './theme/GlobalStyles';


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <App />
    </ThemeProvider>
  </React.StrictMode>
)
unregister();
