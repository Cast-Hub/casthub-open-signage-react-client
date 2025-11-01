import { Box, CircularProgress } from "@mui/material"
import { useEffect, useState } from "react";
import React from "react";
import ReactPlayer from 'react-player'
import { AuthenticationError, gatewayApi } from "../api/api";
import { AxiosResponse } from "axios";
import appInsights from "../insights/appInsights";
import AutoRotateImage from "./AutorotateImage";

type PresentationConfigType = {
    title: string;

    startTime: Date;

    frameDelayInSeconds: number;

    started: boolean;

    currentPage: number;

    slides: any[];

    backgroundColor: string;

    backgroundUrl: string;

    totalDuration: number;
}

type Props = {
    notifyError: () => void;
}
export const Presenter = ({ notifyError }: Props) => {
    const [config, setConfig] = useState('');
    const [url, setUrl] = useState('');
    const [slideType, setSlideType] = useState('');
    const [backgroundColor, setBackgroundColor] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const onBuffering = () => setIsLoading(true);
    const onBufferingEnd = () => setIsLoading(false);

    let fetchPresentation = (): void => {
        gatewayApi.get('/device/current-presentation')
            .then((response: AxiosResponse<PresentationConfigType>) => {
                const presentationData = response?.data;

                if (presentationData) {

                    if (JSON.stringify(presentationData) != config) {
                        let cfg = presentationData;

                        if (cfg?.slides) {
                            let u = cfg.slides[cfg.currentPage];
                            setConfig(JSON.stringify(cfg));
                            setUrl(u.url);
                            setSlideType(u.type);
                            setBackgroundColor(cfg.backgroundColor)
                        }
                    }
                }
            })
            .catch(function (error) {

                if (error instanceof AuthenticationError) {
                    console.error("AuthenticationError...");

                    notifyError();
                } else {
                    console.warn('Connection issue.')
                    console.warn(error);
                }
            });
    }

    useEffect(() => {
        appInsights.trackPageView({ name: 'CastHub:Main' });
        const timerId = setInterval(() => {
            fetchPresentation();
        }, 1000);
        return () => clearInterval(timerId);
    }, []);

    const isLoaderRequired = slideType === "InternalVideo";

    return (<>
        <Box
            sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 0,
                bottom: 0,
                backgroundColor: backgroundColor,
            }}
        >
            <Box position="absolute" top={0} left={0} right={0}>
                {slideType === "InternalImage" && <AutoRotateImage src={url} />}
                {slideType === "WebContent" && (
                    <iframe
                        style={{
                            position: 'absolute',
                            overflow: 'hidden',
                            width: '100%',
                            height: '100vh',
                            top: 0,
                            bottom: 0,
                            left: 0,
                            right: 0,
                        }}
                        src={url}
                        title="iframe Example 1"
                    ></iframe>
                )}
                {(slideType === "InternalVideo" || slideType === "Video") && (
                    <Box
                        style={{
                            position: 'relative',
                            overflow: 'hidden',
                            height: '100vh',
                            width: '100%',
                            minHeight: '100vh',
                        }}
                    >
                        <ReactPlayer
                            onBuffer={onBuffering}
                            onBufferEnd={onBufferingEnd}
                            playing={true}
                            loop={true}
                            width="100%"
                            height="100%"
                            url={url}
                            config={{
                                youtube: {
                                    playerVars: {
                                        preload: true,
                                        vq: 'hd1080'
                                    },
                                },
                            }}
                        // onReady={(player) => {
                        //     const youtubePlayer = player.getInternalPlayer();
                        //     youtubePlayer.setPlaybackQuality('hd1080'); // Force 1080p
                        // }}
                        />
                    </Box>
                )}
            </Box>
            {(slideType === '' || (isLoading && isLoaderRequired)) && (
                <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    position="fixed"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    zIndex={1}
                >
                    <CircularProgress color="info" />
                </Box>
            )}
        </Box>

    </>)
}