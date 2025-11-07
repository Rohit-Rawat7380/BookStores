import React from 'react'
import Temp from './Temp'
import { Link, useSearchParams } from 'react-router'
import { use } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'

const CoursePage = () => { 

  const [book,setBook]=useState([])
  useEffect(()=>{
     const getBook = async()=>{
      try{
     const res = await axios.get("http://localhost:4001/book") ;
     console.log(res.data)
     setBook(res.data)
    } catch (error){
      console.log(error) ;
    }
     };
     getBook() ;
  },[])

  return (
    <>
    <div className='flex flex-col justify-center p-5'>
        <h1 className='my-6 mt-20 text-6xl font-bold text-center'>We're delighted to have you <span className='text-pink-600'>Here! :)</span></h1>
        <p className='my-6 align-center'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus rerum sed ducimus cupiditate esse error, impedit eaque reprehenderit quasi deserunt non modi nam corporis maiores repudiandae laudantium. Vel perferendis officiis incidunt nobis dolor, repellendus consequatur exercitationem, ut corrupti, id veritatis cum adipisci fuga repellat in sit accusamus cumque labore perspiciatis ex ea iusto dolore natus tenetur. Eaque rerum labore accusantium voluptatibus voluptas recusandae, sunt harum amet ullam fugiat consequatur aliquam voluptatem modi qui cumque unde quos veniam! Doloremque facilis ab vitae obcaecati aperiam iure officiis eaque, libero repellendus adipisci quos numquam ex fugit omnis sequi provident quas tempora dolore nam!</p>
        <div className='text-center'>
      <Link to="/">  <button className='my-10 mb-20 text-white font-semibold bg-pink-600 rounded px-5 py-2'>Back</button>  </Link>
         </div>
    </div>
    <div className='grid grid-cols-3 place-items-center gap-4'>
      {book.map((ca) => (
         <Temp ca={ca} key={ca.id} />
      ))}
    </div>
    </>
  )
}

export default CoursePage