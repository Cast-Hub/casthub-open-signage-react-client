import { GlobalStyles as MuiGlobalStyles } from "@mui/material";
import React from "react";

export const GlobalStyles = () => (
    <MuiGlobalStyles
        styles={{
            ':root': {
                fontSynthesis: 'none',
                textRendering: 'optimizeLegibility',
                WebkitFontSmoothing: 'antialiased',
                backgroundColor: '#083639',
                color: '#f9f9f9;',
                textAlign: 'center'
            },
            html: {
                fontSize: '1.042vw',
                '::-webkit-scrollbar': {
                    display: 'none'
                },
            },
        }}
    />
);