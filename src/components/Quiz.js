import React, { useEffect, useState } from 'react'
import useStateContext from '../hooks/useStateContext'
import { createAPIEndpoint, ENDPOINTS } from '../api'
import { Card, CardContent, Typography, List, ListItemButton, CardHeader, Box, LinearProgress } from '@mui/material'
import { getFormatedTime } from './helper'
import { useNavigate } from 'react-router-dom'
import { SetContext } from '../hooks/useStateContext'
import { useContext } from 'react'
import { stateContext } from '../hooks/useStateContext'
import { StepContext } from '../hooks/useStateContext'


export default function Quiz() {

  const [qns, setQns] = useState([])
  const [qnIndex, setQnIndex] = useState(0)
  const [timeTaken, setTimeTaken] = useState(0)
  const { context, setContext } = useStateContext();
  const navigate = useNavigate();
  let timer;

  const startTimer = () => {
    timer = setInterval(() => {
      setTimeTaken(prev => prev + 1)
    }, 1000)
  }


  useEffect(() => {
    setContext({
      timeTaken: 0,
      selectedOptions: []
    })

    createAPIEndpoint(ENDPOINTS.question)
      .fetch()
      .then(res => {
        console.log('Questions loaded:', res.data)
        setQns(res.data)
        startTimer()
      })
      .catch(err => { console.log(err); })

    return () => { clearInterval(timer) }

  }, [])

  const updateAnswer = (qnId, optionIdx) => {
    const temp = [...context.selectedOptions]
    temp.push(
      {
        qnId,
        selected: optionIdx
      })

    const updatedContext = {
      ...context,
      selectedOptions: temp
    }

    // Update context first
    setContext(updatedContext)

    if (qnIndex < qns.length - 1) {
      setQnIndex(qnIndex + 1);
      // Ensure next question exists before transitioning
      // if (qnIndex + 1 < qns.length) {
      //   setQnIndex(qnIndex + 1)
      // } else {
      //   console.error('Question data incomplete:', {
      //     currentIndex: qnIndex,
      //     totalQuestions: qns.length,
      //     questions: qns
      //   })
      // }
    } else {
      // Final question - navigate to results
      setContext({
        ...updatedContext,
        timeTaken
      })
      navigate('/result')
    }
  }

  if (qns.length === 0) {
    return (
      <Card sx={{ maxWidth: 640, mx: 'auto', mt: 5 }}>
        <CardContent>
          <Typography>Loading questions...</Typography>
        </CardContent>
      </Card>
    )
  }

  if (!qns[qnIndex]) {
    return (
      <Card sx={{ maxWidth: 640, mx: 'auto', mt: 5 }}>
        <CardContent>
          <Typography>Error loading question {qnIndex + 1}</Typography>
        </CardContent>
      </Card>
    )
  }


  return (
    <Card sx={{ maxWidth: 640, mx: 'auto', mt: 5, '& .MuiCardHeader-action': { m: 0, alignSelf: 'center' } }}>
      <CardHeader
        title={`Question ${qnIndex + 1} of 5`}
        action={<Typography>{getFormatedTime(timeTaken)}</Typography>}
      />
      <Box>
        <LinearProgress variant="determinate" value={(qnIndex + 1) * 100 / 5} />
      </Box>
      <CardContent>
        <Typography variant="h6">
          {qns[qnIndex].qnInWords}
        </Typography>
        <List>
          {qns[qnIndex].options.map((item, idx) => (
            <ListItemButton
              key={idx}
              onClick={() => updateAnswer(qns[qnIndex].qnId, idx)}
            >
              <div>
                <b>{String.fromCharCode(65 + idx) + " . "}</b>{item}
              </div>
            </ListItemButton>
          ))}
        </List>
      </CardContent>
    </Card>
  )
}
