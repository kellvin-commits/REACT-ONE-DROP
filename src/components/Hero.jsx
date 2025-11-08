import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const Navigate=useNavigate();
  return (
    <div className='mt-20 min-h-screen flex max-sm:w-full max-md:mt-10 sm:w-full  max-md:w-auto items-center justify-center bg-linear-to-tl from-purple-500 to-blue-800 w-full'>
        <div className='grid grid-cols-2 sm:grid-cols-1 lg:grid-cols-2 sm:gap-7 sm:w-full  max-md:grid-cols-1 max-sm:w-full  max-md:gap-18 gap-2.5 '>
            <div className=' py-2.5 px-2.5 flex  flex-col items-center text-center justify-center w-full gap-2 text-white'>
                <h1 className='text-4xl font-extrabold max-w-3xl'>Reliable Plumbing, One Drop at a Time</h1>
                <p className='mt-6 text-2xl'>Professional plumbing services you can trust, available 24/7</p>
                <div className='flex max-md:flex-col max-md:items-start gap-6 items-center space-x-5 mt-7'> 
                    <button onClick={()=>Navigate('/booking')} className='bg-amber-100 text-indigo-600 py-4 px-3 rounded-lg flex inline-flex cursor-pointer font-bold text-2xl hover:bg-amber-50 transition-all'>Book A Plumber</button>
                    <button onClick={()=>{Navigate('/services'),window.scrollTo(0,0)}} className='rounded-lg inline-flex cursor-pointer font-bold text-2xl bg-fuchsia-400 py-4 px-3'>View Our Services</button>
                </div>

            </div>
            <div>
                <img className='rounded-lg w-full object-cover' src={assets.profile} alt="" />

            </div>


        </div>
        
    </div>
  )
}

export default Hero