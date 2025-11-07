import React from 'react'

function Temp({ca}){

  return (
  <>
        <div className="dark:bg-slate-600 dark:text-white dark:border md:mb-10 card bg-base-100 w-96 shadow-sm">
          <figure className="w-full md:mt-5">
           <img src={ca.image} />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {ca.title}
              <div className="badge badge-secondary">NEW</div>
            </h2>
            <p>
              {ca.desc}
            </p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline">${ca.price}</div>
              <div className="badge badge-outline">{ca.category}</div>
            </div>
          </div>
        </div>
  </>
  )
}

export default Temp