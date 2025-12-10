import React from 'react'
import subs from '../assets/subscribe.jpg'

const Subscribe = () => {
  return (
    <section className='w-full h-screen text-[#3E2F27] bg-[#F0E8E1]'>
      <div className='size-full flex items-center justify-center'>
        <div 
          className="relative flex items-center justify-end px-10 w-[45%] h-full bg-center bg-cover bg-no-repeat overflow-hidden" 
        >
          <div className='absolute rotate-90 z-40 top-20 -left-40'>
            <span className='text-[300px] opacity-5 uppercase'>free</span>
          </div>
          <img src={subs} alt="founder" className='z-50 w-[314px] h-[450px] object-cover' />
        </div>
        <div 
          className="flex items-center justify-center w-[55%] h-full bg-center bg-cover bg-no-repeat overflow-hidden" 
        >
          <div className='flex flex-col justify-center gap-5 px-5'>
            <span className='font-arimo font-light tracking-widest text-sm uppercase'>
              FREE DOWNLOAD
            </span> 
            <h1 className='text-6xl tracking-widest uppercase font-brand font-extralight'>PERFECT Paint <br />Color Guide</h1>
            <p className='font-arimo w-2/3 leading-relaxed text-sm tracking-widest font-light'>
              Struggling to pick paint colors for your home? Download our list of the best paint colors for your home. Soft, muted and pure perfection!
            </p>
            
            <div className='flex items-center justify-start gap-3'>
              <input type="text" placeholder='Email Address' className='px-4 py-3 bg-white'/>
              <button className='px-14 py-3 text-white uppercase tracking-widest bg-[#5C5342] hover:bg-[#A57341] duration-200 transition'>
                subscribe
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Subscribe