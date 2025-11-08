import React from 'react'
import { VideoData } from '../assets/assets'

const Video = () => {
  return (
    <div className='mt-26 max-md:mt-17 bg-gray-300 min-h-screen w-full' >
        <h3 className='text-3xl text-center font-semibold pt-3.5'>Watch Our Videos</h3>
        <div className='grid grid-cols-3 pt-10 max-sm:grid-cols-1 max-md:grid-cols-2 gap-2.5 max-w-4xl mx-auto'>
            {
                VideoData.map(vid=>
                    <div className='w-full bg-white p-5 rounded-lg' key={vid.id}>
                        <video className='w-full h-50 shadow-lg rounded-lg object-contain' controls={true} height   src={vid.video}></video>
                        <p className='mt-6 text-sm font-semibold'>{vid.desc}</p>

                    </div>
                )
            }

        </div>
    </div>
  )
}

export default Video