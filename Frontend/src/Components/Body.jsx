import React from 'react'
import books from '../images/books.jpg'
const Body = () => {
  return (
    <div className='dark:bg-slate-600 dark:text-white flex flex-col md:flex-row md:justify-between shadow-sm md:flex p-2 my-10'>
    <div className='w-full md:w-1/2 p-6 mt-5 order-2 md:order-1'>
        <h2 className='my-8 text-5xl md:text-6xl font-bold'>Hello, welcomes here to learn something <span className='text-pink-600'>new everyday!!!</span></h2>
        <p className='my-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia iusto corporis harum dolores, laudantium labore voluptas doloremque dolorum minus. Corrupti, architecto amet. Assumenda, fugit ullam.</p>
        <div className='my-8'>
            <label className="input validator">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </g>
  </svg>
  <input type="email" placeholder="mail@site.com" required />
</label>
<div className="validator-hint hidden">Enter valid email address</div>
        </div>
        <button className="my-8 btn btn-secondary">Secondary</button>
    </div>
              <img className='w-full md:w-1/2 order-1 md:order-2' src={books} />
    
   </div>
  )
}

export default Body