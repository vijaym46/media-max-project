import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import Insta from '../assets/insta.png'
import Pint from '../assets/pinterest.png'

const Header = () => {
  return (
    // <header 
    //   className='z-5000 fixed h-16 px-7 top-0 left-0 w-full text-white flex items-center justify-between border-white/60 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]'
    //   style={{
    //     backdropFilter: "blur(16px) saturate(180%)",
    //     backgroundColor: "rgba(0, 0, 0, 0.2)",
    //   }}
    // >
    <header className='z-50 absolute h-16 px-7 top-3 left-0 w-full text-white flex items-center justify-between'>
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
  )
}

export default Header