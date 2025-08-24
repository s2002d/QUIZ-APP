import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import useStateContext, {ContextProvider} from '../hooks/useStateContext'
import { Navigate } from 'react-router-dom';



export default function Authenticate() {

    const {context} = useStateContext()
    

  return (
    context.participantId == 0 ? <Navigate to="/" /> : <Outlet/>
  )
}
