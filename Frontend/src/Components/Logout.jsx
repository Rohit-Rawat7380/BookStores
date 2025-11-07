import React from 'react'
import { useAuth } from '../Context/AuthProvider';
import { toast } from 'react-toastify';

const Logout = () => {

  const [authUser,setAuthUser] = useAuth() ;
  const handleLogOut = () => {
     try {
        setAuthUser(null) ;
        localStorage.removeItem("User") ;
        toast.success("Successfully LogOut") ;
       // window.location.reload() ;
     } catch (error) {
        toast.error("Error : " + error) ;
     }
  }

  return (
    <>
        <button className='px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer' onClick={handleLogOut} >LogOut</button>
    </>
  )
}

export default Logout