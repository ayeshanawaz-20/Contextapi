
import React, { use } from 'react'
import { UserProvider } from '../context/UserContext';
import { useContext } from 'react';

const Myinfo = () => {
const data=useContext(UserProvider)

  return (
    <div>Hi, <h1> {data.myName}</h1>How are you? {data.myAge}</div>
    
  )
}

export default Myinfo;