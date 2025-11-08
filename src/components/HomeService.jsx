import React from 'react'
import { ServiceData } from '../assets/assets'
import { Navigate, useNavigate } from 'react-router-dom';

const HomeService = () => {
    const Navigate=useNavigate();
    const MainDat=ServiceData.slice(0,6);
    console.log(MainDat)
  return (
    <div className='w-full bg-gray-200 mb-3.5 mt-10 pt-7 pb-7 min-h-[60vh]'>
        <div className='w-full '>
            <h3 className='text-center text-3xl font-semibold'>Available Products</h3>
            <div className='grid grid-cols-3 gap-4 max-md:grid-cols-2 mt-2.5 max-md:mt-12 max-w-4xl mb-3.5 mx-auto'>
                {
                    MainDat.map(service=>
                        <div className='bg-white p-5 pb-14 max-md:pb-19 rounded-lg shadow-lg relative cursor-pointer'  key={service.id}>
                            <img className='w-full h-full object-contain rounded-lg shadow-lg transition-all hover:scale-105' src={service.image} alt={service.name} />
                            <h3 className='mt-1.5 text-start text-sm font-semibold'>{service.name}</h3>
                        </div>
                    )
                }
            </div>
            <div className='flex items-center justify-center mt-4'>
                <button onClick={()=>{(Navigate('/products')),window.scrollTo(0,0)}} className='text-2xl rounded-full hover:bg-indigo-400 transition cursor-pointer text-white font-semibold bg-indigo-600 py-3 px-2.5'>Order Now</button>

            </div>
            
            
        </div>

    </div>
  )
}

export default HomeService