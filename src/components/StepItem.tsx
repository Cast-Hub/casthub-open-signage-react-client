import { Box, CircularProgress, Grid, Typography } from "@mui/material"
import React from "react"

type Props = {
    index: number;
    title: string;
    text: string;
    higlighted?: boolean;
    isLoading?: boolean;
}

const StepItem = ({ index, title, text, higlighted, isLoading }: Props) => {
    return (
        <>
            <Grid item xs={12} md={3} sx={{ alignContent: 'center' }}>
                <Box sx={{ bgcolor: '#0e6166', mr: 2 }}>
                    <Typography variant="h6">STEP {index}</Typography>
                </Box>
            </Grid>
            <Grid item xs={12} md={9}>
                <Box sx={{ minHeight: '7.0rem' }}>
                    <Typography variant="body1">{title}</Typography>
                    {higlighted ? <Typography variant="h4" ><strong>{text}</strong></Typography>
                        : <Typography variant="body1" ><strong>{text}</strong></Typography>}
                    {isLoading && <CircularProgress color="info" />}
                </Box>
            </Grid>
        </>
    )
}

export default StepItem;