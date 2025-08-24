import { Accordion, AccordionDetails, AccordionSummary, Box, List, ListItem, Typography } from '@mui/material'
import React from 'react'
import useStateContext from '../hooks/useStateContext';
import { BASE_URL } from '../api';
import {color} from '@mui/material';
import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import { green, red, grey } from '@mui/material/colors';

export default function Answer({qnAnswers}) {

    const [expanded, setExpanded] = React.useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    const markCorrectOrNot = (qna,idx) => {
        if([qna.answer, qna.selected].includes(idx)) {
            return {sx: {color: qna.answer == idx ? green[700] : red[700]}}
    }
} 

    return (
        <Box sx={{ width: '100%', mx: 'auto', mt: 5, maxWidth: 640 }}>
            {
                qnAnswers.map((item, j) => (<Accordion
                    disableGutters
                    key={j}
                    expanded={expanded ===  j}
                    onChange={handleChange(j)}>
                    <AccordionSummary expandIcon = {<ExpandCircleDownIcon  
                    sx={{color:item.answer == item.selected ? 'green' : 'red'}}
                    />}>
                        <Typography sx={{ width: '90%', flexShrink: 0 }}>
                            {item.qnInWords}

                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{backgroundColor: grey[100]}}>
                        <List>
                            {item.options.map((x, i) => <ListItem key={i}>
                                <Typography {...markCorrectOrNot(item, i)} 
                                sx={{color: item.answer == item.selected ? green[700] : red[700]}}>
                                    <b>
                                        {String.fromCharCode(65 + i) + "."}
                                    </b>
                                </Typography>
                            </ListItem>
                            )}
                        </List>
                    </AccordionDetails>
                </Accordion>))
            }

        </Box>
    )
}
