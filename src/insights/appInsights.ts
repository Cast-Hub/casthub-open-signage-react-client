// src/AppInsights.ts
import { ApplicationInsights } from '@microsoft/applicationinsights-web';

const instrumentationKey: string | undefined = (import.meta as any).env?.VITE_APPINSIGHTS_KEY || undefined;

const appInsights = new ApplicationInsights({
    config: {
        instrumentationKey,
        enableAutoRouteTracking: true,
    },
});

if (instrumentationKey) {
    appInsights.loadAppInsights();
}

export default appInsights;
