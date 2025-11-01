import axios, { AxiosError, type AxiosResponse } from 'axios';

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';
const DEVICE_CODE_KEY = "deviceCode";
const USER_CODE_KEY = "userCode";
const TOKEN_REFRESHING = '...';
export class AuthenticationError extends RangeError { }

type DeviceTokenResponseType = {
    deviceId: string;
    accessToken: string;
    expiresIn: Date;
    refreshToken: string;
}

export const gatewayApi = axios.create({
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 2000,
    validateStatus: status => status < 400,
});

export const setBaseUrls = (apiGatewayUrl: string) => {
    gatewayApi.defaults.baseURL = apiGatewayUrl;
}

export const getTokenFromStorage = () => localStorage.getItem(TOKEN_KEY);
export const getRefreshTokenFromStorage = () => localStorage.getItem(REFRESH_TOKEN_KEY);
export const getDeviceCodeFromStorage = () => localStorage.getItem(DEVICE_CODE_KEY);
export const getUserCodeFromStorage = () => localStorage.getItem(USER_CODE_KEY);

export const storeToken = (token: string) => {
    localStorage.setItem(TOKEN_KEY, token);
}

export const storeRefreshToken = (token: string) => {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
}

export const storeDeviceCode = (deviceCode: string) => {
    localStorage.setItem(DEVICE_CODE_KEY, deviceCode);
}

export const storeUserCode = (userCode: string) => {
    localStorage.setItem(USER_CODE_KEY, userCode);
}

export const clearToken = () => {
    localStorage.removeItem(TOKEN_KEY);
}

export const clearRefreshToken = () => {
    localStorage.removeItem(REFRESH_TOKEN_KEY);
}

gatewayApi.interceptors.request.use(async requestConfig => {
    requestConfig.headers.Authorization = `Bearer ${getTokenFromStorage()}`;
    return requestConfig;
})

const refreshToken = async () => {
    let refreshToken = getRefreshTokenFromStorage();
    if (refreshToken) {
        var tokenData = { "RefreshToken": getRefreshTokenFromStorage() };
        await gatewayApi.post('/deviceAuth/refresh', tokenData)
            .then((response: AxiosResponse<DeviceTokenResponseType>) => {
                const tokenData = response?.data;
                if (tokenData) {
                    storeToken(tokenData.accessToken);
                    if (tokenData.refreshToken) {
                        storeRefreshToken(tokenData.refreshToken);
                    }
                } else {
                    clearToken();
                    throw response;
                }
            })
            .catch(function (error) {
                if (error instanceof AxiosError && (error.response?.status === 401 || error.response?.status === 404) && error.request?.responseURL.endsWith('/deviceAuth/refresh')) {
                    clearToken();
                    clearRefreshToken();

                    throw new AuthenticationError();
                }
                clearToken();
                console.error(error);
            });
    } else {
        console.info("Refresh token missed.")
        clearRefreshToken();
        clearToken();

        throw new AuthenticationError();
    }
}

export const isTokenRefreshing = () => {
    let token = getTokenFromStorage();
    return token == TOKEN_REFRESHING;
}

export const setTokenRefreshing = () => {
    localStorage.setItem(TOKEN_KEY, TOKEN_REFRESHING);
}

gatewayApi.interceptors.response.use((response) => response, async (error: unknown) => {
    if (error instanceof AxiosError && (error.response?.status === 401 || error.response?.status === 404) && error.request?.responseURL.includes('/device/')) {

        if (!isTokenRefreshing()) {
            setTokenRefreshing();
            await refreshToken();
        }
    }

    return Promise.reject(error);
})