import { useState } from 'react'
import { createContext } from 'react';

export const UserProvider = createContext()

const UserContext = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null)
  const myName="Ayesha Nawaz"
  const myAge="Are you 18 Year's old?"
  return (
    <UserProvider.Provider value={{ userInfo, setUserInfo,myName,myAge }}>
      {children}
    </UserProvider.Provider>
  )
}

export default UserContext;