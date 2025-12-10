import React from 'react'
import heroImg from '../assets/heroImage.jpg'

const Hero = () => {
  return (
    // <main className='w-full h-screen bg-center bg-cover bg-no-repeat overflow-hidden' style={{ backgroundImage: `url(${heroImg})` }} >
    //   <div className='text-white size-full flex flex-col items-center justify-center gap-8'>
    //     <h2 className='w-3/5 text-center font-amiri font-light tracking-wider text-6xl'>We create spaces that feel cozy and comfortable.</h2>
    //     <span className='w-24 h-px rounded-full bg-white'></span>
    //     <p className='font-liPara text-sm font-light italic tracking-wider'>established 2015 • Aspen, CO</p>
    //   </div>
    // </main>

    <main
      className="relative w-full h-screen bg-center bg-cover bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      {/* overlay above bg but below text */}
      <div className="absolute inset-0 bg-black/40" aria-hidden="true"></div>

      {/* content: make this positioned and above overlay */}
      <div className="mt-32 relative z-40 text-white w-full h-full flex flex-col items-center justify-center gap-9">
        <h2 className="w-3/4 text-center font-amiri font-thin tracking-wider text-7xl">
          We create spaces that feel <br/>cozy and comfortable.
        </h2>
        <span className="w-24 h-px rounded-full bg-white"></span>
        <p className="font-liPara text-sm font-light italic tracking-wider">
          established 2015 • Aspen, CO
        </p>
        {/* svg */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 512 512"
          className="flex-none rotate-90"
          style={{ width: 48, height: 48, fill: "white" }}
          role="img"
          aria-hidden="true"
        >
          <polygon points="452 256 378.82 236.39 378.82 248.5 60 248.5 60 263.5 378.82 263.5 378.82 275.61 452 256"></polygon>
        </svg>
      </div>
    </main>
  )
}

export default Hero