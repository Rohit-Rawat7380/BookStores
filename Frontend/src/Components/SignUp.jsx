import React from 'react'
import {Link, useNavigate} from 'react-router-dom' ;
import Login from './Login';
import { useForm } from "react-hook-form" ;
import axios from 'axios' ;
import { toast } from 'react-toastify';

function SignUp (){
  const navigate = useNavigate() ;
   const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()
  
    const onSubmit = async (data) => {
       const userInfo = {
         fullname : data.fullname,
         email : data.Email,
         password : data.Password 
       }
      // console.log("tour data is : ", userInfo) ;
      try {
       const response = await axios.post("http://localhost:4001/user/signUp",userInfo)
       .then((response) => {
         if(response.data.message == "User already exists." || response.data.message == "Internal Server Error"){
             toast.error(response.data.message) ;
         }
          else{ 
            toast.success('Successfull sign up');
           // localStorage.setItem("User",JSON.stringify(userInfo));
           navigate('/') ;
           setTimeout(()=>{
             document.getElementById('my_modal_3').showModal() ;
           },500) ;
           // <Login /> 
          }
         
       })
       .catch((error) => {
        toast.error(error.response.data.message) ;
        //   document.getElementById("my_modal_3").close() ;
       }) ;
      } catch (error) {
        toast.error(error.response.data.message) ;
        //   document.getElementById("my_modal_3").close() ;
      }
      


    }
  return (
      <div className='h-screen w-full bg-gray-300 flex justify-center items-center'>
      {/* You can open the modal using document.getElementById('ID').showModal() method */}
 <div className="bg-white h-auto w-auto border-4">  
       <form onSubmit={handleSubmit(onSubmit)}> 
      {/* if there is a button in form, it will close the modal */} 
       <div className='flex flex-row justify-between p-2'>
        <h3 className="font-bold text-2xl p-2 ml-5 mt-2">SignUp</h3>
        <Link to="/"><button className="p-3">✕</button></Link>
       </div>
  
   <div className='px-10 pb-10'>
    <div className="flex flex-col my-3">
      <label className="my-2">FullName</label>
      <input {...register("fullname", { required: true })} className="my-2 border-gray-600 rounded p-2 border-2 outline-none " placeholder="Enter your fullname..."></input>
      <br/>
      {errors.fullname && <span className="text-red-500 text-sm">This field is required</span>}
      <label className="my-2">Email</label>
      <input type="Email" {...register("Email", { required: true })} className="my-2 border-gray-600 rounded p-2 border-2 outline-none " placeholder="Enter your email..."></input>
    <br/>
     {errors.Email && <span className="text-red-500 text-sm">This field is required</span>}
    <label className="my-2">Password</label>
      <input type="Password" {...register("Password", { required: true })} className="my-2 border-gray-600 rounded p-2 border-2 outline-none " placeholder="Enter your password..."></input>
    <br/>
       {errors.Password && <span className="text-red-500 text-sm">This field is required</span>}
    </div>
    <div className="flex flex-row justify-between">
      <button className="text-white bg-pink-600 rounded px-2 py-1">SignUp</button>
      <div className='flex flex-row'>
        <p className='ml-20 text-sm p-1'>Already have account ? </p>
        <div>
          <a onClick={() =>{
            navigate('/') ;
            setTimeout(()=>{
              document.getElementById('my_modal_3').showModal();
            },500);
        }
          } className="hover:cursor-pointer text-blue-600 underline">Login</a>
          <Login />
        </div>
      </div>
    </div>
  </div>
  </form>
   </div>
</div>


  )
}

export default SignUp