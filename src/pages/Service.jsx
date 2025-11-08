import React from 'react'
import { serviceMainData } from '../assets/assets'

const Service = () => {
  return (
    <div className='mt-20 md:mt-35 min-h-screen w-[90%] max-md:w-[95%] max-sm:w-full mx-auto bg-gray-300 rounded-lg shadow-lg text-[#333]'>
      <h3 className='pt-3.5 text-center font-semibold text-4xl'>View Our Services</h3>
      <div className='grid grid-cols-3 max-sm:grid-cols-1 max-md:grid-cols-2 gap-3 pt-9 px-3'>
        {
          serviceMainData.map(data=>
            <div className='bg-white py-5 shadow-lg rounded-lg cursor-pointer transition hover:-translate-y-2.5 px-5' key={data.id}>
              <h2 className='mb-3 text-2xl max-md:text-xl text-center font-semibold'>{data.title}</h2>
              <p className='text-sm font-extralight'>{data.desc}</p>
            </div>
          )
        }
      </div>
    </div>
  )
}

export default Service