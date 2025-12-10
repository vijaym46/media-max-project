import React from 'react'
import work1 from '../assets/work1.jpg'
import work2 from '../assets/work2.jpg'
import work3 from '../assets/work3.jpg'

const Work = () => {
  return (
    <section className='w-full h-[calc(100vh+280px)] text-[#3E2F27] bg-[#F0E8E1]'>
      <div className='size-full flex items-center justify-center gap-16'>
        <div className='flex flex-col items-center gap-5 tracking-widest'>
          <div className='w-[350px] h-[500px]'>
            <img src={work1} alt="interior-work" className='w-full h-full object-cover'/>
          </div>
          <span className='font-thin'>.01</span>
          <span className='uppercase font-mono text-2xl -mt-4'>new builds</span>
        </div>
        <div className='flex flex-col items-center gap-5 mt-20'>
          <div className='w-[350px] h-[500px]'>
            <img src={work2} alt="interior-work" className='w-full h-full object-cover'/>
          </div>
          <span className='font-thin'>.02</span>
          <span className='uppercase font-mono text-2xl -mt-4'>renovations</span>
        </div>
        <div className='flex flex-col items-center gap-5'>
          <div className='w-[350px] h-[500px]'>
            <img src={work3} alt="interior-work" className='w-full h-full object-cover'/>
          </div>
          <span className='font-thin'>.03</span>
          <span className='uppercase font-mono text-2xl -mt-4'>design consults</span>
        </div>
      </div>
    </section>
  )
}

export default Work