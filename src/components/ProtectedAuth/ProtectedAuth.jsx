import React from 'react'
import "./ProtectedAuth.module.css"
import {Navigate} from 'react-router-dom'

export default function ProtectedAuth(props) {
  if(localStorage.getItem("usertoken")){
    return <Navigate to="/"></Navigate>
  }
  else{
    return props.children
  }
  return (
    <div>
      
    </div>
  )
}
