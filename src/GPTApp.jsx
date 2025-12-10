import React from 'react'

const GPTApp = () => {
  return (
    <div className='relative'>
      {/* Header section */}
      <header className='fixed h-16 px-7 top-3 left-0 w-full text-white flex items-center justify-between'>
        <div className='flex items-center justify-center gap-4'>
          <FaFacebookF className='size-3.5'/>
          <FaTwitter className='size-3.5'/> 
          <img src={Insta} className='size-3.5' />
          <img src={Pint} className='size-3.5' /> 
        </div>
        <div className='flex flex-col items-center justify-center gap-0.5'>
          <h1 className='text-3xl tracking-widest uppercase font-brand font-extralight'>eleanor jean</h1>
          <p className='font-liPara text-sm font-light italic tracking-wider'>interior design</p>
        </div>
        <div className='flex items-center gap-5'>
          <span className='font-arimo text-[11px] tracking-widest'>INQUIRE</span>
          <div className='flex flex-col items-center gap-1.5 justify-center'>
            <span className='w-6 h-[1.3px] rounded-full bg-white'></span>
            <span className='w-6 h-[1.3px] rounded-full bg-white'></span>
          </div>
        </div>
      </header>
      {/* Hero section */}
      <main className='w-full h-screen bg-center bg-cover bg-no-repeat overflow-hidden' style={{ backgroundImage: `url(${heroImg})` }} >
        <div className='text-white size-full flex flex-col items-center justify-center gap-8'>
          <h2 className='w-3/5 text-center font-amiri font-light tracking-wider text-6xl'>We create spaces that feel cozy and comfortable.</h2>
          <span className='w-24 h-px rounded-full bg-white'></span>
          <p className='font-liPara text-sm font-light italic tracking-wider'>established 2015 • Aspen, CO</p>
        </div>
      </main>
    </div>
  )
}

export default GPTApp