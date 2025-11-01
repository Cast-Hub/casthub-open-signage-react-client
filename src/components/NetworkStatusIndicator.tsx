import * as React from 'react';
import { useNavigatorOnLine } from '../hooks/useNavigatorOnLine';
import { useDisplayMessage } from '../hooks/useDisplayMessage';
import { Typography } from '@mui/material';

export const NetworkStatusIndicator = () => {
    const { show, close, isVisible, message } = useDisplayMessage();
    const isOnline = useNavigatorOnLine();
    const firstUpdate = React.useRef(true);

    React.useLayoutEffect(() => {
        if (firstUpdate.current) {
            firstUpdate.current = false;
            return;
        }
        isOnline
            ? show('Online')
            : show('Offline');
    }, [close, show, isOnline]);

    return (
        <>
            {isVisible && <Typography variant='h6' position={'absolute'}>{message}</Typography>}
        </>
    );
};
