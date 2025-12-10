import React from 'react'

const BrandDetail = () => {
  return (
    <section className='w-full h-screen text-[#3E2F27] bg-[#F0E8E1]'>
      <div className='size-full flex flex-col items-center justify-center'>
        <div className="w-1/2 h-full flex flex-col items-center justify-center gap-8">
          <p className='uppercase tracking-widest text-4xl font-cormorantUp px-5 py-10 rounded-full font-light' style={{ border: "5px double #3E2F27" }}>
            ej
          </p> 
          <h2 className="text-center font-amiri font-light tracking-wider text-6xl">
            Cozy homes designed to be lived in and loved.
          </h2>
          <p className='font-arimo w-3/4 text-sm tracking-wider font-light text-[#493930] text-center'>
            Taiyaki irony stumptown bespoke, normcore cold-pressed man bun portland tilde blackbird spyplane organic VHS jean shorts. Man braid bruh portland gentrify, try-hard jianbing pabst.
          </p>
          <button className='font-arimo hover:opacity-70 font-light tracking-widest text-sm uppercase underline underline-offset-8'>
            see the work
          </button>
        </div>
      </div>
    </section>
  )
}

export default BrandDetail