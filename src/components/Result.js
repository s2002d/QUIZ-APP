import React, { useState, useEffect } from 'react'
import { createAPIEndpoint, ENDPOINTS } from '../api'
import { Alert, Box, Button, Card, CardContent, CardMedia, containerClasses, Typography } from '@mui/material';
import { getFormatedTime } from './helper';
import useStateContext, {ContextProvider} from '../hooks/useStateContext';
import { useNavigate } from 'react-router-dom';
import { green } from '@mui/material/colors';
import Answer from './Answer';


export default function Result() {

  const {context, setContext} = useStateContext()
  const [score, setScore] = useState(0);
  const [qnAnswers,setQnAnswers] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const ids = context.selectedOptions.map(x => x.qnId)
    createAPIEndpoint(ENDPOINTS.getAnswers)
    .post(ids)
    .then(res => {
      const qna = context.selectedOptions
      .map(x => ( {
        ...x,
        ...(res.data.find(y => y.qnId == x.qnId) )
    }))
    setQnAnswers(qna)
  })
    .catch(err => console.log(err));
  }, [])

const calculateScore = qna => {
 let tempScore = qna.reduce((acc, curr)=>{
    return curr.answer == curr.selected ? acc + 1 : acc;
  }, 0)
  setScore(tempScore);
}

const restart = () => {
  setContext({
    timeTaken: 0,
    selectedOptions: []
  })
  navigate('/quiz');
}

const submitScore=()=>{
  createAPIEndpoint(ENDPOINTS.participant)
  .put(context.participantId, {
    participantId: context.participantId,
    timeTaken: context.timeTaken,
    score: score
  })
  .then(res => {
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
      navigate('/quiz');
    }, 4000);
  })
  .catch(err => console.log(err));
}


  return (
    <>
    <Card sx={{ width: '100%', mx: 'auto', mt: 5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={{ width: '100%', display: 'flex', flexGrow: 1, flexDirection: 'column' }}>
        <CardContent sx={{  display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography variant='h4'>Congratulations!</Typography>
          <Typography variant='h6' sx={{ mb: 2 }}>
            Your Score
          </Typography>
          <Typography variant='h5' sx={{fontWeight: '600'}}>
            <Typography variant='span' color={green[500]}>
              {score}
            </Typography>/5
          </Typography>
          <Typography variant='h6'>
            Took {getFormatedTime(context.timeTaken) + ' mins'} 
          </Typography>
          <Button variant='contained' sx={{ mx: 1 }} size='small' onClick={submitScore}>Submit</Button>
          <Button variant='contained' sx={{ mx: 1 }} size='small' onClick={restart}>Retry</Button>
          <Alert severity='success' variant='string' sx={{width:'60%',m:'auto', visibility: showAlert ? 'visible' : 'hidden'}}>Score Updated.</Alert>

        </CardContent>
      </Box>
      <CardMedia
      component='img'
      sx={{width: 220}}
      image='./result.png'/>
    </Card>
    <Answer qnAnswers={qnAnswers} />
  </>
  )
}
