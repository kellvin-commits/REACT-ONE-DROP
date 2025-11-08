import React from 'react'
import { DummyDammyData } from '../assets/assets'


const MainGallery = () => {
  return (
    <div className='pt-30 max-md:pt-20 max-w-full mb-4 bg-linear-to-r from-blue-400 min-h-full to bg-purple-400'>
        <h3 className='text-center font-semibold text-3xl text-white mb-2'>Our Work Gallery</h3>
        <div className='grid mb-6 w-full grid-cols-3  max-sm:grid-cols-1 max-md:grid-cols-2 gap-2.5'>
            {
                DummyDammyData.map(damn=>
                    <div className='bg-blue-100 shadow-lg relative  rounded-lg pt-2.5 text-center  p-2.5' key={damn.id}>
                        <img className='object-cover cursor-pointer md:w-full md:h-full  transition-all hover:scale-105  w-auto h-50 rounded-lg' src={damn.image} alt={damn.name} />

                    </div>

                )
            }

            

        </div>

    </div>
  )
}

export default MainGallery