import React from 'react'

const Testimonials = () => {
  return (
    <section className='w-full h-[calc(100vh-80px)] text-black bg-[#F0E8E1]'>
      <div className='size-full flex flex-col items-center justify-center'>
        <div className="w-1/2 h-full flex flex-col items-center justify-center gap-8">
          <span className='font-arimo font-light tracking-widest text-sm uppercase'>
            what our clients are saying
          </span> 
          <h2 className="text-center font-amiri font-light tracking-wider text-4xl">
            "We worked with Eleanor when we moved across the country. After a stressful move, we came home to a calm, cozy home we love."
          </h2>
          <div className='flex items-center justify-center gap-4 text-[10px]'>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 512 512"
              className="flex-none rotate-180"
              style={{ width: 48, height: 48, fill: "black" }}
              role="img"
              aria-hidden="true"
            >
              <polygon points="452 256 378.82 236.39 378.82 248.5 60 248.5 60 263.5 378.82 263.5 378.82 275.61 452 256"></polygon>
            </svg>
            <span className='font-arimo font-light tracking-widest uppercase'>
              previous
            </span>
            <span className="w-px h-8 mx-4 rounded-full bg-black"></span>
            <span className='font-arimo font-light tracking-widest uppercase'>
              next
            </span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 512 512"
              className="flex-none"
              style={{ width: 48, height: 48, fill: "black" }}
              role="img"
              aria-hidden="true"
            >
              <polygon points="452 256 378.82 236.39 378.82 248.5 60 248.5 60 263.5 378.82 263.5 378.82 275.61 452 256"></polygon>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials