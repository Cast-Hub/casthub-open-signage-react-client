import { AppBar, Box, Divider, Grid, Paper, Toolbar, Typography } from "@mui/material"
import { useEffect, useState } from "react";
import { gatewayApi, getDeviceCodeFromStorage, getUserCodeFromStorage, storeDeviceCode, storeRefreshToken, storeToken, storeUserCode } from "../api/api";
import React from "react";
import { AxiosResponse } from "axios";
import { useSystemData } from "../hooks/useSystemData";
import { QRCode } from "react-qrcode-logo";
import StepItem from "./StepItem";
import appInsights from "../insights/appInsights";
import { QRCodeText, SignupHost, Step1Title, Step2Title, Step3Text, Step3Title, TitleText, VerifyUrl } from "../configs";

type Props = {
    notifyAppStateChanged: () => void;
}

type AuthCodeDataType = {
    userCode: string;
    deviceCode: string;
}

type DeviceTokenResponseType = {
    deviceId: string;
    accessToken: string;
    expiresIn: Date;
    refreshToken: string;
}

export const Authenticator = ({ notifyAppStateChanged: setAuthenticated }: Props) => {

    const [code, setCode] = useState<string | null>(null);
    const [deviceCode, setDeviceCode] = useState<string | null>(null);
    const [codeRequsting, setCodeRequesting] = useState(false);
    const [tokenValue, setTokenValue] = useState('');
    var userData = useSystemData();

    let fetchCode = (): void => {
        console.log('fetching code...');
        setCodeRequesting(true);
        gatewayApi.post('/deviceAuth/authorization', userData)
            .then((response: AxiosResponse<AuthCodeDataType>) => {
                const codeData = response.data;

                if (codeData) {
                    storeUserCode(codeData.userCode);
                    storeDeviceCode(codeData.deviceCode);
                }
            })
            .catch(function (error) {
                console.log(error);
            })
            .finally(function () {
                setCodeRequesting(false);
            });
    }

    let fetchAuthToken = (deviceCode: string): void => {
        gatewayApi.post('/deviceAuth/token', { "deviceCode": deviceCode })
            .then((response: AxiosResponse<DeviceTokenResponseType>) => {
                const tokenData = response.data;
                if (tokenData) {
                    storeToken(tokenData.accessToken);
                    storeRefreshToken(tokenData.refreshToken);
                    setTokenValue(tokenData.accessToken);
                    setAuthenticated();
                }
            })
            .catch(function (error) {
                console.log(error);
                if (error?.response?.status == 404) {
                    storeDeviceCode('');
                    storeUserCode('');
                    fetchCode();
                }
            });
    }

    useEffect(() => {
        try {
            appInsights.addTelemetryInitializer((envelope) => {
                envelope.tags = envelope.tags || {};
                envelope.tags['ai.device.id'] = userData.DeviceUniqueId; // Add deviceId to the telemetry item
                envelope.tags['ai.device.model'] = userData.DeviceMetadata.DeviceModel;
                envelope.tags['ai.device.oemName'] = userData.DeviceMetadata.DeviceManufacturer;
                envelope.tags['ai.device.os'] = userData.DeviceMetadata.OperationSystem;
                envelope.tags['ai.device.type'] = 'WEB';
                envelope.tags['ai.application.ver'] = userData.DeviceMetadata.BuildVersion;
            });
        } catch {
            console.error('Cannot set envelop properties.');
        }

        try {
            appInsights.trackPageView({ name: 'CastHub:Init' });
        } catch {
            console.warn('Cannot init analytics.');
        }
    }, [])

    useEffect(() => {
        const userCode = getUserCodeFromStorage();

        if (!userCode && !codeRequsting) {
            fetchCode();
        } else {
            if (userCode != code) {
                const dCode = getDeviceCodeFromStorage();
                setCode(userCode);
                setDeviceCode(dCode);
            }
        }
    }, []);

    useEffect(() => {
        const timerId = setInterval(() => {
            const dCode = getDeviceCodeFromStorage();
            const userCode = getUserCodeFromStorage();
            if (userCode != code) {
                setCode(userCode);
                setDeviceCode(dCode);
            }
            if (!tokenValue && dCode) {
                fetchAuthToken(dCode);
            }
        }, 3000);

        return () => clearInterval(timerId);

    }, [tokenValue]);
    const qrCodeValue = code ? `${SignupHost}/signup?deviceCode=${deviceCode}` : `${SignupHost}/signup`;

    return (
        <Box sx={{ position: 'absolute', left: '0', right: '0', top: '0', bottom: '0' }}>
            <AppBar position='relative' color="transparent" elevation={0}>
                <Toolbar>
                    <Typography variant="h4" p={4} height={'5%'} sx={{ flexGrow: 1, textAlign: 'center' }}>
                        {TitleText}
                    </Typography>
                </Toolbar>
            </AppBar>
            <Box
                component="main"
                sx={{
                    display: 'flex',
                    height: '95%',
                    alignContent: 'center',
                    alignItems: { xs: 'start', md: 'center' },
                    mt: '-5%'
                }}
            >
                <Paper elevation={3} sx={{ ml: '5%', mr: '5%' }}>
                    <Grid container spacing={3} p={4}>
                        <Grid item xs={12} md={5.8}>
                            <Grid container rowGap={{ xs: 2, md: 8 }}>

                                <StepItem index={1} title={Step1Title} text={VerifyUrl} />
                                <StepItem index={2} title={Step2Title} text={code ?? ''} higlighted isLoading={!code} />
                                <StepItem index={3} title={Step3Title} text={Step3Text} />
                            </Grid>
                        </Grid>
                        <Grid item xs={12} md={0.4} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <Divider orientation="vertical" sx={{ height: '100%', bgcolor: 'white' }} />
                        </Grid>
                        <Grid item xs={12} md={5.8} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <Box>
                                <Box m={2}>
                                    <QRCode value={qrCodeValue} size={200} />
                                </Box>
                                <Typography variant="body1">{QRCodeText}</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>
            </Box>
        </Box >
    )
}
