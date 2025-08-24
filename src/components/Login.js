import React, { use, useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import center from './center';
import Typography from '@mui/material/Typography';
import useForm from '../hooks/useForm';
import { createAPIEndpoint, ENDPOINTS } from '../api';
import useStateContext, {ContextProvider} from '../hooks/useStateContext';
import { useNavigate } from 'react-router-dom';
// import { SetContext } from '../hooks/useStateContext';
// import { resetContext } from '../hooks/useStateContext';
// import useStateContext, { ContextProvider } from '../hooks/useStateContext';


const getFreshModel = () => ({
    email: '',
    name: ''
});

export default function Login() {

    const [value, setValue] = useState({});
    const { resetContext, setContext } = useStateContext();
    const navigate = useNavigate();

    const {
        values,
        setValues,
        errors,
        setErrors,
        handleInputChange
    } = useForm(getFreshModel);

    useEffect(() => {
        resetContext()

    }, [])

    const login = e => {
        e.preventDefault();
        if (validate())
            createAPIEndpoint(ENDPOINTS.participant)
                .post(values)
                .then(res => {
                    setContext({ participantId: res.data.participantId });
                    navigate('/quiz');
                })
                .catch(err => console.log(err));

    }

    const validate = () => {
        let temp = {}
        temp.email = (/\S+@\S+\.\S+/).test(values.email) ? "" : "Email is not valid."
        temp.name = values.name != "" ? "" : "This field is required."
        setErrors(temp)
        return Object.values(temp).every(x => x == "");

    }


    return (

        <center>
            <Card sx={{ width: 400 }}>
                <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant='h3' sx={{ my: 3 }}>
                        Quiz App
                    </Typography>
                    <Box sx={{
                        '&  .MuiTextField-root': {
                            m: 1,
                            width: '90%'
                        }
                    }}>
                        <form noValidate autoComplete='off' onSubmit={login}>
                            <TextField
                                label="Email"
                                name='email'
                                value={values.email}
                                onChange={handleInputChange}
                                variant="outlined"
                                {...(errors.email && { error: true, helperText: errors.email })}
                            />

                            <TextField
                                label="Name"
                                name='name'
                                value={values.name}
                                onChange={handleInputChange}
                                variant="outlined"
                                {...(errors.name && { error: true, helperText: errors.name })}

                            />

                            <Button
                                type='submit'
                                variant="contained"
                                size='large'
                                sx={{ width: '90%' }}>Start</Button>

                        </form>

                    </Box>
                </CardContent>
            </Card>
        </center>



    )
}
