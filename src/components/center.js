import Grid from '@mui/material/Grid'
import React from 'react'

export default function center(props) {
    return (
        <Grid
            container
            direction='column'
            justifyContent='center'
            alignItems='center'
            sx={{ minHeight: '100vh' }}
            >
            <Grid
                item xs={1}>
                    {props.children}
            </Grid>
        </Grid>
    )
}
