import React from 'react'
import founder from '../assets/founder.jpg'
import founderBg from '../assets/founder-bg.jpg'

const DesignFounder = () => {
  return (
    <section className='w-full h-screen text-[#3E2F27] bg-[#F0E8E1]'>
      <div className='size-full flex items-center justify-center'>
        <div 
          className="flex items-center justify-center w-full h-full bg-center bg-cover bg-no-repeat overflow-hidden" 
          style={{ backgroundImage: `url(${founderBg})` }}
        >
          <img src={founder} alt="founder" className='w-[473px] h-[560px] object-cover' />
        </div>
        <div 
          className="text-white flex items-center justify-center w-full h-full bg-center bg-cover bg-no-repeat overflow-hidden" 
          style={{ backgroundColor: '#3E2F27' }}
        >
          <div className='flex flex-col justify-center gap-6 px-20'>
            <p className='font-liPara text-sm font-light italic tracking-wider'>interior design</p>
            <h1 className='text-7xl tracking-widest uppercase font-brand font-extralight'>eleanor <br />jean</h1>
            <p className='font-arimo w-11/12 leading-relaxed text-sm tracking-widest font-light'>
              Mustache leggings mumblecore, food truck selfies bitters ramps fashion axe waistcoat four dollar toast. Heirloom sus viral freegan pickled brunch actually flannel. Venmo freegan taiyaki pug cliche mlkshk, hella slow-carb meh. Iceland chia drinking vinegar poutine kickstarter, taxidermy DSA. Poutine slow-carb banjo skateboard selfies ethical retro hoodie occupy salvia bodega boys.
            </p>
            <button className='font-arimo w-fit hover:opacity-70 font-light tracking-widest text-sm uppercase underline underline-offset-8'>
              read my story
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DesignFounder