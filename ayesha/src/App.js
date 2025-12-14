
import React, { useContext } from 'react'
import { UserProvider } from './context/UserContext.jsx'
import UserContext from './context/UserContext'
import Myinfo from './components/Myinfo.jsx'

function App() {

  const data=useContext(UserProvider)
  console.log(data.myName)
  console.log(data);

  return (
    <div>
      <Myinfo/>
      "I am a home page" 
    </div>
  )
}

export default App ;