import React from 'react'
import house from '../assets/house.jpg'
import founderBg from '../assets/founder-bg.jpg'

const ViewProject = () => {
  return (
    <section className='w-full h-screen text-[#3E2F27] bg-[#F0E8E1]'>
      <div className='size-full flex items-center justify-center'>
        <div 
          className="flex items-center justify-center w-[32%] h-full bg-center bg-cover bg-no-repeat overflow-hidden" 
          style={{ backgroundImage: `url(${founderBg})` }}
        >
        </div>
        <div 
          className="text-white flex items-end justify-end w-[68%] h-full bg-center bg-cover bg-no-repeat overflow-hidden" 
          style={{ backgroundImage: `url(${house})` }}
        >
          <div className='pb-16 px-9 flex flex-col items-end'>
            <p className='flex'>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 512 512"
                className="flex-none rotate-180"
                style={{ width: 48, height: 48, fill: "white" }}
                role="img"
                aria-hidden="true"
              >
                <polygon points="452 256 378.82 236.39 378.82 248.5 60 248.5 60 263.5 378.82 263.5 378.82 275.61 452 256"></polygon>
              </svg>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 512 512"
                className="flex-none"
                style={{ width: 48, height: 48, fill: "white" }}
                role="img"
                aria-hidden="true"
              >
                <polygon points="452 256 378.82 236.39 378.82 248.5 60 248.5 60 263.5 378.82 263.5 378.82 275.61 452 256"></polygon>
              </svg>
            </p>
            <h1 className='text-2xl tracking-widest uppercase font-brand font-extralight'>main street house</h1>
            <p className='font-liPara text-sm font-light italic tracking-wider opacity-90'>view project</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ViewProject