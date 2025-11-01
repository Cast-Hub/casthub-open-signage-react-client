import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#083639',
        },
        secondary: {
            main: '#0e6166'
        },
        info: {
            main: '#fafafa'
        },
        text: {
            primary: '#fafafa',
            secondary: '#999999',
        },
        background: {
            paper: '#083639',
            default: '#fafafa',
        }
    },
    typography: {
        fontFamily: 'Roboto, Arial, sans-serif', // Default font family
        h4: {
            fontSize: '2.25rem',
            fontWeight: 500,
            lineHeight: 1.6,
            letterSpacing: '0.0075em',
        },
        h6: {
            fontSize: '1.75rem',
            fontWeight: 500,
            lineHeight: 1.6,
            letterSpacing: '0.0075em',
        },
        body1: {
            fontSize: '1.75rem',
            fontWeight: 500,
            lineHeight: 1.6,
            letterSpacing: '0.0075em',
            color: 'white'
        },
    },
});

export default theme;
