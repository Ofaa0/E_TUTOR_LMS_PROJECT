import React from 'react'
import MainButton from '../components/MainButton'

const HeroSection = () => {
  return (
    <div className='w-full h-fit flex-center overflow-x-hidden'>
      <div className="container flex-center">
        <div className='w-full  grid lg:grid-cols-2 grid-cols-1'>
          <div className='w-full flex items-start  lg:text-center text-left flex-col gap-9 pb-4 pl-2'>
            <h1 className=" text-gray-900  text-5xl lg:text-[70px] font-bold leading-20">Learn with expert<br className='hidden lg:block'  /> anytime anywhere</h1>
            <p className='text-gray-700 font-normal text-xl lg:text-2xl text-left w-fit'>Our mision is to help people to find the best course <br className='hidden lg:block' /> online and learn with expert anytime, anywhere.</p>
            <MainButton destination={"/signup"} btnLabel={"Create Account"} moreClasses={"text-xl! ml-0!"} />
          </div>
          <div className='w-full hidden md:block'>
            <img src="/imgs/heroImg.png" alt="hero img" className='w-full h-full' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection