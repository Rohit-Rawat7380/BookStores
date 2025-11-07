import {createContext, React, useContext, useState} from 'react'

export const AuthContext = createContext() ;

export default function AuthProvider({children}){
    const UserData = localStorage.getItem("User") ;
    const [authUser, setAuthUser] = useState(UserData ? JSON.parse(UserData) : undefined) ;
    console.log(UserData) ;
  return (
     <AuthContext.Provider value={[authUser,setAuthUser]}>
      {children}
     </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext) ;

