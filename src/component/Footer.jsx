import work3 from '../assets/work3.jpg'
import footer2 from '../assets/footer2.jpg'
import footer3 from '../assets/footer3.jpg'
import blog1 from '../assets/blog1.jpg'
import blog2 from '../assets/blog2.jpg'
import heroImg from '../assets/heroImage.jpg'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import Insta from '../assets/insta.png'
import Pint from '../assets/pinterest.png'

const Footer = () => {
  return (
    <section className='w-full min-h-screen text-white bg-[#585142]'>
      <span className='flex justify-end font-arimo mb-6 font-medium tracking-widest text-sm uppercase  px-8 pt-12'>@ighandle</span>
      <div className='w-full h-48 flex items-center justify-center overflow-hidden px-8'>
        <img src={work3} alt="design" className='w-auto h-auto object-cover' />
        <img src={footer2} alt="design" className='w-auto h-auto object-cover' />
        <img src={footer3} alt="design" className='w-auto h-auto object-cover' />
        <img src={blog1} alt="design" className='w-auto h-auto object-cover' />
        <img src={blog2} alt="design" className='w-auto h-auto object-cover' />
        <img src={heroImg} alt="design" className='w-auto h-auto object-cover' />
        {/* <img src={work3} alt="design" className='size-48' />
        <img src={footer2} alt="design" className='size-48' />
        <img src={footer3} alt="design" className='size-48' />
        <img src={blog1} alt="design" className='size-48' />
        <img src={blog2} alt="design" className='size-48' />
        <img src={heroImg} alt="design" className='size-48' /> */}
      </div>
      <div className='relative flex items-center justify-between px-8 py-12'>
        <div className='flex flex-col gap-3'>
          <p className='font-liPara text-sm font-light italic tracking-wider'>menu</p> 
          <span className='font-arimo font-medium tracking-widest text-sm uppercase'>services</span>
          <span className='font-arimo font-medium tracking-widest text-sm uppercase'>portfolio</span>
          <span className='font-arimo font-medium tracking-widest text-sm uppercase'>about</span>
          <span className='font-arimo font-medium tracking-widest text-sm uppercase'>contact</span>
          <span className='font-arimo font-medium tracking-widest text-sm uppercase'>blog</span>
          <span className='font-arimo font-medium tracking-widest text-sm uppercase'>inquire</span>
        </div>
        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4'>
          <p className='uppercase tracking-widest text-4xl font-cormorantUp px-5 py-10 rounded-full font-light' style={{ border: "5px double #fff" }}>
            ej
          </p>
          <h1 className='text-3xl tracking-widest uppercase font-brand font-extralight'>eleanor jean</h1>
          <p className='font-liPara text-sm font-thin italic tracking-wider'>interior design</p>
        </div>
        <div className='flex flex-col items-end gap-8'>
          <div className='flex items-center justify-center gap-8'>
            <FaFacebookF className='size-5'/>
            <FaTwitter className='size-5'/> 
            <img src={Insta} className='size-5' />
            <img src={Pint} className='size-5' /> 
          </div>
          <button className='px-14 py-3 text-white uppercase tracking-widest bg-transparent border border-white hover:opacity-75 duration-200 transition'>
            subscribe
          </button>
        </div>

      </div>
      <hr />
      <div className='py-2 px-8 flex items-center justify-between'>
        <p className='font-arimo font-medium tracking-widest text-[10px]'>COPYRIGHT 2024 eleanor jean. ALL RIGHTS RESERVED. MADE BY BLAIR STAKY</p>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 512 512"
          className="flex-none -rotate-90"
          style={{ width: 48, height: 48, fill: "white" }}
          role="img"
          aria-hidden="true"
        >
          <polygon points="452 256 378.82 236.39 378.82 248.5 60 248.5 60 263.5 378.82 263.5 378.82 275.61 452 256"></polygon>
        </svg>
      </div>
    </section>
  )
}

export default Footer