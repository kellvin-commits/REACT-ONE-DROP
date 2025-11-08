import React from 'react'
import { serviceMainData } from '../assets/assets'
import { PhoneCall } from 'lucide-react'
import { useNavigate } from 'react-router-dom'


const Service = () => {
    const Navigate=useNavigate();
    const cutServData=serviceMainData.slice(0,4);
  return (
    <div className='min-h-[50vh] pt-5 w-[80%] max-md:w-[90%] max-sm:w-full max-md:p-6 mt-4 shadow-lg rounded-lg mx-auto'>
        <h3 className='text-2xl text-center font-semibold'>Need Our Services?</h3>
        <div className='grid grid-cols-4 max-sm:grid-cols-1 gap-2 mt-4 max-md:gap-3.5 max-md:grid-cols-2'>
            {
                cutServData.map(main=>
                    <div className='bg-gray-300 py-4 transition cursor-pointer hover:-translate-y-2.5 px-6 text-[#333] shadow-lg rounded-lg ' key={main.id}>
                        <h3 className='text-xl mb-2.5 font-semibold text-center'>{main.title}</h3>
                        <p className='text-sm font-extralight'>{main.desc}</p>
                    </div>
                )
            }
         
        </div>
           <div className='mt-8  w-full flex gap-9.5 items-center justify-center text-center'>
                <a  className='flex gap-2.5 bg-green-500 py-3 px-2 text-white font-semibold rounded-lg cursor-pointer transition hover:bg-green-300 ' href="tel:+254114895068">Call Us Now <PhoneCall/> </a>
                <button onClick={()=>{{Navigate('/services'),window.scrollTo(0,0)}}} className='bg-indigo-500 text-white font-semibold py-3 px-2 rounded-lg cursor-pointer  transition hover:bg-indigo-400'>View More Services</button>
            </div>

    </div>
  )
}

export default Service