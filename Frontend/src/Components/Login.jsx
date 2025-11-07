import React from "react";
import {Link, useNavigate} from 'react-router-dom' ;
import SignUp from "./SignUp";
import { useForm } from "react-hook-form"
import axios from 'axios' ;
import { toast } from 'react-toastify'; 

function Login() {
   const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

   const onSubmit = async (data) => {
       const userInfo = {
         email : data.Email,
         password : data.Password 
       }
      // console.log("tour data is : ", userInfo) ;
      try {
       await axios.post("http://localhost:4001/user/login",userInfo).then((response) => {
         if(response.data.message === "successfully logged in"){
           localStorage.setItem("User",JSON.stringify(userInfo));
           toast.success('User LoggedIn successfully');
           document.getElementById("my_modal_3").close() ; 
           setInterval(()=>{
             window.location.reload() ;
            },2000) ;
          }
       })
       .catch((error) => {
         toast.error(error.response.data.message) ;
            document.getElementById("my_modal_3").close() ;
       }) ;
      } catch (error) {
         toast.error(error.response.data.message) ;
            document.getElementById("my_modal_3").close() ;
      }
      
    }

  return (
    <div>
      {/* You can open the modal using document.getElementById('ID').showModal() method */}
<dialog id="my_modal_3" className="modal">
  <div className="modal-box">
    <form onSubmit={handleSubmit(onSubmit)} method="dialog">
      {/* if there is a button in form, it will close the modal */} 
    
        <a href="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" >✕</a>
  
    
    <h3 className="font-bold text-lg">Login</h3>
    <div className="flex flex-col my-3">
      <label className="my-2">Email</label>
      <input type="email" {...register("Email", { required: true })} className="my-2 border-gray-600 rounded p-2 border-2 outline-none " placeholder="Enter your email..." />
   <br />
   {errors.Email && <span className="text-red-500 text-sm">This field is required</span>}
      <label className="my-2">Password</label>
      <input type="password" {...register("Password", { required: true })} className="my-2 border-gray-600 rounded p-2 border-2 outline-none " placeholder="Enter your password..."></input>
  <br />
   {errors.Password && <span className="text-red-500 text-sm">This field is required</span>}
    </div>
    <div className="flex flex-row justify-between">
      <button className="text-white bg-pink-600 rounded px-3 py-2 cursor-pointer" >Login</button>
      <p>Don't have accout ? <a href="signup" className="hover:cursor-pointer text-blue-600 underline">SignUp</a></p>
    </div>
    </form>
  </div>

</dialog>
    </div>
  );
};

export default Login;
