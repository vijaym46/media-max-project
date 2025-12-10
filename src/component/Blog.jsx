import blog1 from '../assets/blog1.jpg'
import blog2 from '../assets/blog2.jpg'
import blog3 from '../assets/blog3.jpg'

const Blog = () => {
  return (
    <section className='w-full min-h-[calc(100vh+160px)] flex flex-col items-center justify-center gap-24 text-[#3E2F27] bg-white'>
      <div className='flex flex-col items-center justify-center'>
        <p className='font-playfair font-thin text-neutral-700 tracking-wide text-2xl italic'>read the latest</p>
        <h2 className='uppercase text-7xl font-brand'>the blog</h2>
      </div>
      <div className='w-full h-fit flex justify-center gap-12'>

        <div className='w-[350px] flex flex-col gap-5 overflow-hidden'>
          <div className=' h-[350px]'>
            <img src={blog1} alt="interior-work" className='w-full h-full object-cover'/>
          </div>
          <span className='uppercase tracking-widest font-thin text-[12px]'>design tips</span>
          <p className='font-mono text-2xl tracking-normal font-thin -mt-4'>How to Use Green in your Space</p>
        </div>
        <div className='w-[350px] flex flex-col gap-5 overflow-hidden'>
          <div className=' h-[350px]'>
            <img src={blog2} alt="interior-work" className='w-full h-full object-cover'/>
          </div>
          <span className='uppercase tracking-widest font-thin text-[12px]'>organization</span>
          <p className='font-mono text-2xl tracking-normal font-thin -mt-4'>10 Amazing Hacks for Keeping your Closet Tidy</p>
        </div>
        <div className='w-[350px] flex flex-col gap-5 overflow-hidden'>
          <div className=' h-[350px]'>
            <img src={blog3} alt="interior-work" className='w-full h-full object-cover'/>
          </div>
          <span className='uppercase tracking-widest font-thin text-[12px]'>design</span>
          <p className='font-mono text-2xl tracking-normal font-thin -mt-4'>Should you Add a Double Island to your Kitchen</p>
        </div>
        
      </div>
    </section>
  )
}

export default Blog