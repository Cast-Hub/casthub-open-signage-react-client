import { setBaseUrls, getTokenFromStorage, clearToken, getRefreshTokenFromStorage, clearRefreshToken } from './api/api';
import { Presenter } from './components/Presenter';
import { Authenticator } from './components/Authenticator';
import { useEffect, useState } from 'react';
import React from 'react';
import { NetworkStatusIndicator } from './components/NetworkStatusIndicator';
import { Box, CircularProgress } from '@mui/material';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const apiBase = (import.meta as any).env?.VITE_API_BASE_URL ?? 'https://api.cast-hub.com/api/v1';
    setBaseUrls(apiBase);

    clearToken();
    updateAppState();
    setIsLoaded(true);

    return () => clearToken();
  }, []);


  function updateAppState() {
    var token = getTokenFromStorage();
    var refreshToken = getRefreshTokenFromStorage();
    if (token || refreshToken) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }

  function notifyError() {
    clearToken();
    clearRefreshToken();
    updateAppState();
  }

  return (
    <>
      <NetworkStatusIndicator />
      {isAuthenticated ? isLoaded && <Presenter notifyError={notifyError} /> : isLoaded && <Authenticator notifyAppStateChanged={updateAppState} />}
      {!isLoaded && <Box display="flex"
        justifyContent="center"
        alignItems="center"
        margin={0}
        height="90vh">
        <CircularProgress color="info" />
      </Box>}
    </>
  )
}

export default App;

